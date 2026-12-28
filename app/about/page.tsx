// import type { Metadata } from "next";
// import Link from "next/link";
// import { Hero, Shell } from "../../components/olympia/ui";
// import { stages } from "../../lib/business";

// export const metadata: Metadata = { title: "About Olympia | Olympia Relocare" };

// export default function Page() {
//   return (
//     <Shell>
//       <Hero
//         title="About Olympia Relocare"
//         intro="Packing, transport and relocation support for moves within India and enquiries across borders."
//       />
//       <section className="wrap oc-section">
//         <h2>How a move comes together</h2>
//         <div className="oc-grid">
//           {stages.map((stage) => (
//             <article className="oc-panel" key={stage.title}>
//               <h3>{stage.title}</h3>
//               <p>{stage.text}</p>
//             </article>
//           ))}
//         </div>
//         <div className="oc-actions">
//           <Link className="button primary" href="/quote">
//             Discuss Your Move
//           </Link>
//           <Link className="button outline" href="/services">
//             Explore Services
//           </Link>
//         </div>
//       </section>
//     </Shell>
//   );
// }

import type { Metadata } from "next";
import Link from "next/link";
import { Hero, Shell } from "../../components/olympia/ui";
import { business, stages } from "../../lib/business";

export const metadata: Metadata = { title: "About Olympia | Olympia Relocare" };

const icons = {
  home: "M3 11l9-8 9 8M5 10v11h14V10M10 21v-6h4v6",
  office: "M4 21V3h11v18M15 9h5v12M2 21h20M8 7h3M8 11h3M8 15h3",
  globe: "M12 3a9 9 0 100 18 9 9 0 000-18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18",
  car: "M3 17v-5l3-6h12l3 6v5zM3 12h18M7 17v3M17 17v3",
  storage: "M3 9l9-6 9 6v12H3zM7 21v-9h10v9M7 16h10",
  box: "M12 3l9 5v9l-9 5-9-5V8zM3 8l9 5 9-5M12 13v9",
  truck: "M2 6h12v11H2zM14 10h4l4 4v3h-8M6 20a2 2 0 100-4 2 2 0 000 4zM18 20a2 2 0 100-4 2 2 0 000 4z",
  phone: "M5 3h4l2 5-3 2a12 12 0 006 6l2-3 5 2v4a2 2 0 01-2 2A17 17 0 013 5a2 2 0 012-2z",
  pin: "M12 22s7-6.5 7-12a7 7 0 10-14 0c0 5.500 7 12 7 12zM12 12a2 2 0 100-4 2 2 0 000 4z",
} as const;

type IconName = keyof typeof icons;

function Icon({ name, className = "size-6" }: { name: IconName; className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d={icons[name]} />
    </svg>
  );
}

const services: { icon: IconName; title: string; text: string }[] = [
  { icon: "home", title: "Home shifting", text: "Household packing and transport, planned around your rooms and bulky items." },
  { icon: "office", title: "Office shifting", text: "Desks, equipment and files moved with office hours in mind." },
  { icon: "globe", title: "International relocation", text: "Discuss options for a move between India and another country." },
  { icon: "car", title: "Car transport", text: "Ask about availability for your vehicle and route." },
  { icon: "storage", title: "Storage", text: "Tell us what to store and for how long, and we’ll confirm the options." },
  { icon: "box", title: "Packing", text: "From everyday cartons to furniture and fragile items." },
];

const stageIcons: IconName[] = ["box", "truck", "home"];

// Scroll animation sirf supported browsers me; baaki me content seedha dikhega
const css = `
@keyframes about-rise { from { opacity: 0; transform: translateY(32px); } to { opacity: 1; transform: none; } }
@keyframes about-drive { from { left: -3rem; } to { left: 100%; } }
@media (prefers-reduced-motion: no-preference) {
  .about-truck { animation: about-drive 9s linear infinite; }
  @supports (animation-timeline: view()) {
    .about-rise { animation: about-rise both ease-out; animation-timeline: view(); animation-range: entry 0% entry 60%; }
  }
}
`;

const heading = 'font-["Barlow_Condensed"] text-4xl font-bold leading-tight text-[#102440] sm:text-5xl';

export default function Page() {
  return (
    <Shell>
      <style>{css}</style>
      <Hero
        title="About Olympia Relocare"
        intro="Moving homes and offices since 2010, from local shifts to overseas relocation."
      />

      <div aria-hidden="true" className="relative h-14 overflow-hidden bg-[#102440] text-[#ffc18c]">
        <div className="absolute inset-x-0 bottom-3 border-t-2 border-dashed border-white/30" />
        <div className="about-truck absolute bottom-3 left-8">
          <Icon name="truck" className="size-10" />
        </div>
      </div>

      <section className="wrap oc-section grid items-center gap-8 lg:grid-cols-[1.3fr_1fr]">
        <div className="about-rise">
          <h2 className={heading}>From local to overseas, we can move it</h2>
          <p className="mt-4 max-w-xl leading-relaxed text-[var(--slate)]">
            Olympia Relocare, listed on Google Maps as Olympia Movers and Packers, helps with
            packing, transport and relocation. Tell us where you’re going and we’ll help you plan
            the next step.
          </p>
          <p className="mt-3 max-w-xl leading-relaxed text-[var(--slate)]">
            We welcome relocation enquiries from bank employees, government officers and personnel
            of the Indian Air Force, BSF, CISF and ITBP.
          </p>
        </div>
        <div className="about-rise rounded-3xl bg-[#102440] p-8 text-white">
          <p className='font-["Barlow_Condensed"] text-7xl font-bold leading-none text-[#ffc18c]'>2010</p>
          <p className="mt-2 text-lg">The year our journey started</p>
          <a href="tel:+919810774462" className="mt-6 flex min-h-11 items-center gap-3 font-bold">
            <Icon name="phone" /> +91 98107 74462
          </a>
          <a href={business.maps} target="_blank" rel="noopener noreferrer" className="flex min-h-11 items-center gap-3 font-bold">
            <Icon name="pin" /> View us on Google Maps
          </a>
        </div>
      </section>

      <section className="bg-[#edf5ff]">
        <div className="wrap py-12 sm:py-16">
          <h2 className={heading}>What we help with</h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <article key={service.title} className="about-rise group rounded-2xl bg-white p-6 shadow-sm">
                <span className="grid size-14 place-items-center rounded-xl bg-[#edf5ff] text-[#1754d1] transition-colors group-hover:bg-[#1754d1] group-hover:text-white">
                  <Icon name={service.icon} className="size-7" />
                </span>
                <h3 className="mt-4 text-lg font-bold text-[#102440]">{service.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--slate)]">{service.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap oc-section">
        <h2 className={heading}>How a move comes together</h2>
        <ol className="mt-8 grid gap-6 md:grid-cols-3">
          {stages.map((stage, index) => (
            <li key={stage.title} className="about-rise border-t-4 border-[#1754d1] pt-5">
              <span className="text-[#1754d1]">
                <Icon name={stageIcons[index % stageIcons.length]} className="size-10" />
              </span>
              <h3 className="mt-3 text-xl font-bold text-[#102440]">{stage.title}</h3>
              <p className="mt-2 leading-relaxed text-[var(--slate)]">{stage.text}</p>
            </li>
          ))}
        </ol>

        <div className="about-rise mt-12 rounded-3xl bg-[#102440] p-8 text-center text-white sm:p-12">
          <h2 className='font-["Barlow_Condensed"] text-4xl font-bold'>Planning a move?</h2>
          <p className="mt-3 text-white/90">Share your pickup, destination and preferred date for a quote.</p>
          <div className="oc-actions justify-center">
            <Link className="button primary" href="/quote">
              Discuss Your Move
            </Link>
            <Link className="button text-black outline bg-white" href="/services">
              Explore Services
            </Link>
          </div>
        </div>
      </section>
    </Shell>
  );
}