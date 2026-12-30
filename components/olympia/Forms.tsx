

"use client";

import { useRef, useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import {
  list,
  post,
  moveLabel,
  type MoveType,
  type Service,
  type Tracking,
} from "../../lib/olympia-cms";
import { LoadState, useCms } from "./data";
import { ContactInfo } from "./ContentPages";
import { Hero, Shell } from "./ui";
import Image from "next/image";

// Mobile only: the enquiry form collapses to the first field plus a toggle.
const collapsibleCss = `
.oc-form-toggle { display: none; }

@media (max-width: 767px) {
  .oc-form-toggle {
    display: block;
    width: 100%;
    min-height: 48px;
    grid-column: 1 / -1;
    border: 1px solid currentColor;
    border-radius: 8px;
    background: transparent;
    color: inherit;
    font: inherit;
    font-weight: 600;
    cursor: pointer;
  }

  .oc-form-grid.oc-collapsed > :not(:first-child):not(.oc-form-toggle) {
    display: none;
  }
}
`;

function values(form: HTMLFormElement) {
  return Object.fromEntries(
    Array.from(new FormData(form), ([key, value]) => [
      key,
      String(value).trim(),
    ]).filter(([, value]) => value),
  );
}

const formatStatus = (value: string) =>
  value.replaceAll("_", " ").replace(/^./, (letter) => letter.toUpperCase());
const timelineDate = new Intl.DateTimeFormat("en-IN", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "Asia/Kolkata",
});

export function EnquiryForm({
  id = "quote",
  initialSlug = "",
  initialType = "",
  compact = false,
}: {
  id?: string;
  initialSlug?: string;
  initialType?: string;
  compact?: boolean;
}) {
  const state = useCms(
    (signal) => list<Service>("services", signal),
    "enquiry-services",
  );
  const [selected, setSelected] = useState(initialSlug);
  const [moveType, setMoveType] = useState(initialType);
  const [open, setOpen] = useState(Boolean(initialSlug));
  const [status, setStatus] = useState({ busy: false, error: "", sent: false });
  const inFlight = useRef(false);
  const service = state.data?.find((item) => item.slug === selected);
  const allowed = service?.moveTypes ?? [];
  const effectiveType =
    allowed.length === 1
      ? allowed[0]
      : allowed.includes(moveType as MoveType)
        ? moveType
        : "";

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (inFlight.current || status.sent) return;
    const body = values(event.currentTarget);
    if (!body.email && !body.phone) {
      setStatus({
        busy: false,
        error: "Enter a phone number or an email address.",
        sent: false,
      });
      return;
    }
    if (!service || !effectiveType) return;
    inFlight.current = true;
    setStatus({ busy: true, error: "", sent: false });
    try {
      await post<{ id: string }>("enquiries", body);
      setStatus({ busy: false, error: "", sent: true });
    } catch (error) {
      setStatus({ busy: false, error: (error as Error).message, sent: false });
    } finally {
      inFlight.current = false;
    }
  }

  return (
    <section
      id={id}
      className={compact ? "wrap quote oc-home-quote" : "oc-panel"}
      aria-labelledby={id + "-heading"}
    >
      <style>{collapsibleCss}</style>
      <h2 id={id + "-heading"}>Request a moving quote</h2>
      <p>Tell us what you’re moving and how to reach you.</p>
      <LoadState {...state} />
      {state.data?.length === 0 && (
        <p>No services are available for online enquiries right now.</p>
      )}
      {!!state.data?.length && (
        <form onSubmit={submit}>
          <fieldset
            className={"oc-form-grid" + (open ? "" : " oc-collapsed")}
            disabled={status.busy || status.sent}
          >
            <label>
              Service
              <select
                name="serviceSlug"
                required
                value={service?.slug ?? ""}
                onChange={(event) => {
                  setSelected(event.target.value);
                  setMoveType("");
                  if (event.target.value) setOpen(true);
                }}
              >
                <option value="">Choose a service</option>
                {state.data.map((item) => (
                  <option key={item.id} value={item.slug}>
                    {item.name}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Move type
              <select
                name="moveType"
                required
                disabled={!allowed.length}
                value={effectiveType}
                onChange={(event) => setMoveType(event.target.value)}
              >
                <option value="">Choose a move type</option>
                {allowed.map((type) => (
                  <option key={type} value={type}>
                    {moveLabel[type]}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Full name
              <input
                id={id + "-name"}
                name="name"
                autoComplete="name"
                required
                maxLength={120}
              />
            </label>
            <label>
              Phone{" "}
              <small>Include country code for international numbers</small>
              <input
                name="phone"
                type="tel"
                autoComplete="tel"
                maxLength={30}
              />
            </label>
            <label>
              Email
              <input
                name="email"
                type="email"
                autoComplete="email"
                maxLength={254}
              />
            </label>
            {/* <label>
              Preferred move date
              <input name="preferredDate" type="date" />
            </label> */}
            <label>
              Moving from
              <input
                name="origin"
                required
                maxLength={180}
                placeholder="City and country"
              />
            </label>
            <label>
              Moving to
              <input
                name="destination"
                required
                maxLength={180}
                placeholder="City and country"
              />
            </label>
            {!compact && (
              <label className="oc-form-wide">
                Move details <small>Optional</small>
                <textarea name="message" maxLength={3000} rows={4} />
              </label>
            )}
            <div className="oc-form-wide">
              <button className="button primary" type="submit">
                {status.busy ? "Sending…" : "Send Enquiry"}
              </button>
            </div>
            <button
              type="button"
              className="oc-form-toggle"
              aria-expanded={open}
              onClick={() => setOpen(!open)}
            >
              {open ? "Show less ▲" : "Continue your quote ▼"}
            </button>
          </fieldset>
          {status.error && (
            <p role="alert" className="oc-notice">
              {status.error}
            </p>
          )}
          {status.sent && (
            <p role="status" className="oc-success">
              Enquiry received. Olympia will contact you about your move.
            </p>
          )}
        </form>
      )}
    </section>
  );
}

export function QuotePage({ contact = false }: { contact?: boolean }) {
  const query = useSearchParams();
  const slug = query.get("service") || "";
  const type = query.get("type") || "";
  return (
    <Shell>
      <Hero
        title={contact ? "Contact Olympia" : "Get a Moving Quote"}
        intro="Share your route and contact details with the Olympia team."
      />
      <div className="wrap oc-section oc-contact-grid">
        <EnquiryForm
          key={slug + ":" + type}
          initialSlug={slug}
          initialType={type}
        />
        <ContactInfo />
      </div>
    </Shell>
  );
}

// export function TrackPage() {
//   const [method, setMethod] = useState("email");
//   const [result, setResult] = useState<Tracking | null>(null);
//   const [busy, setBusy] = useState(false);
//   const [error, setError] = useState("");
//   const inFlight = useRef(false);

//   async function submit(event: FormEvent<HTMLFormElement>) {
//     event.preventDefault();
//     if (inFlight.current) return;
//     const body = values(event.currentTarget);
//     body.trackingId = body.trackingId.toUpperCase();
//     inFlight.current = true;
//     setBusy(true);
//     setResult(null);
//     setError("");
//     try {
//       setResult(await post<Tracking>("tracking", body));
//     } catch (failure) {
//       setError((failure as Error).message);
//     } finally {
//       inFlight.current = false;
//       setBusy(false);
//     }
//   }

//   return (
//     <Shell>
//       <Hero
//         title="Track Your Order"
//         intro="Enter your tracking ID and the email or phone number on the booking."
//       />
//       <div className="wrap oc-section oc-article">
//         <form
//           className="oc-panel"
//           onSubmit={submit}
//           onChange={() => {
//             setResult(null);
//             setError("");
//           }}
//         >
//           <fieldset className="oc-form-grid" disabled={busy}>
//             <label>
//               Tracking ID
//               <input
//                 name="trackingId"
//                 placeholder="OLY-…"
//                 required
//                 maxLength={28}
//                 autoCapitalize="characters"
//               />
//             </label>
//             <label>
//               Verify with
//               <select
//                 value={method}
//                 onChange={(event) => setMethod(event.target.value)}
//               >
//                 <option value="email">Booking email</option>
//                 <option value="phone">Booking phone</option>
//               </select>
//             </label>
//             <label className="oc-form-wide">
//               {method === "email" ? "Booking email" : "Booking phone"}
//               <input
//                 key={method}
//                 name={method}
//                 type={method === "email" ? "email" : "tel"}
//                 required
//                 maxLength={method === "email" ? 254 : 30}
//               />
//             </label>
//             <div className="oc-form-wide">
//               <button className="button primary" type="submit">
//                 {busy ? "Checking…" : "Track Shipment"}
//               </button>
//             </div>
//           </fieldset>
//           {error && (
//             <p role="alert" className="oc-notice">
//               {error}
//             </p>
//           )}
//         </form>
//         {result && (
//           <section className="oc-panel oc-block" aria-live="polite">
//             <h2>{formatStatus(result.shipmentStatus)}</h2>
//             <p>{result.trackingId}</p>
//             <p>
//               {result.serviceName} · {moveLabel[result.moveType]}
//             </p>
//             <ol className="oc-timeline">
//               {result.history.map((step, index) => (
//                 <li key={step.at + index}>
//                   <strong>{formatStatus(step.status)}</strong>{" "}
//                   <time dateTime={step.at}>
//                     {timelineDate.format(new Date(step.at))} IST
//                   </time>
//                   {step.location && <p>{step.location}</p>}
//                   {step.publicNote && <p>{step.publicNote}</p>}
//                 </li>
//               ))}
//             </ol>
//           </section>
//         )}
//       </div>
//     </Shell>
//   );
// }

// Forms.tsx me purane TrackPage ki jagah ise paste karein.
// File ke top par ye import add karein:
// import Image from "next/image";

export function TrackPage() {
  const [method, setMethod] = useState("email");
  const [result, setResult] = useState<Tracking | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const inFlight = useRef(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (inFlight.current) return;
    const body = values(event.currentTarget);
    body.trackingId = body.trackingId.toUpperCase();
    inFlight.current = true;
    setBusy(true);
    setResult(null);
    setError("");
    try {
      setResult(await post<Tracking>("tracking", body));
    } catch (failure) {
      setError((failure as Error).message);
    } finally {
      inFlight.current = false;
      setBusy(false);
    }
  }

  return (
    <Shell>
      <Hero
        title="Track Your Order"
        intro="Enter your tracking ID and the email or phone number on the booking."
      />
      <div className="wrap oc-section">
        <div className="grid gap-6 md:grid-cols-2 items-stretch">
          <form
            className="oc-panel"
            onSubmit={submit}
            onChange={() => {
              setResult(null);
              setError("");
            }}
          >
            <fieldset className="oc-form-grid" disabled={busy}>
              <label>
                Tracking ID
                <input
                  name="trackingId"
                  placeholder="OLY-…"
                  required
                  maxLength={28}
                  autoCapitalize="characters"
                />
              </label>
              <label>
                Verify with
                <select
                  value={method}
                  onChange={(event) => setMethod(event.target.value)}
                >
                  <option value="email">Booking email</option>
                  <option value="phone">Booking phone</option>
                </select>
              </label>
              <label className="oc-form-wide">
                {method === "email" ? "Booking email" : "Booking phone"}
                <input
                  key={method}
                  name={method}
                  type={method === "email" ? "email" : "tel"}
                  required
                  maxLength={method === "email" ? 254 : 30}
                />
              </label>
              <div className="oc-form-wide">
                <button className="button primary" type="submit">
                  {busy ? "Checking…" : "Track Shipment"}
                </button>
              </div>
            </fieldset>
            {error && (
              <p role="alert" className="oc-notice">
                {error}
              </p>
            )}
          </form>
          {/* <div className="relative min-h-[260px] overflow-hidden rounded-2xl">
            <Image
              src="/track-order.png"
              alt="Courier delivering a package at a front door"
              fill
              sizes="(max-width: 767px) 100vw, 50vw"
              className="object-cover"
            />
          </div> */}
          <div className="self-center">
  <Image
    src="/track-order.png"
    alt="Courier delivering a package at a front door"
    width={1260}
    height={840}
    sizes="(max-width: 767px) 100vw, 50vw"
    className="w-full h-auto rounded-2xl"
  />
</div>
        </div>
        {result && (
          <section className="oc-panel oc-block" aria-live="polite">
            <h2>{formatStatus(result.shipmentStatus)}</h2>
            <p>{result.trackingId}</p>
            <p>
              {result.serviceName} · {moveLabel[result.moveType]}
            </p>
            <ol className="oc-timeline">
              {result.history.map((step, index) => (
                <li key={step.at + index}>
                  <strong>{formatStatus(step.status)}</strong>{" "}
                  <time dateTime={step.at}>
                    {timelineDate.format(new Date(step.at))} IST
                  </time>
                  {step.location && <p>{step.location}</p>}
                  {step.publicNote && <p>{step.publicNote}</p>}
                </li>
              ))}
            </ol>
          </section>
        )}
      </div>
    </Shell>
  );
}