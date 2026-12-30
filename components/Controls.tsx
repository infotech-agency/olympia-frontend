"use client";
import {
  useEffect,
  useRef,
  useState,
  type MouseEvent,
  type ReactNode,
} from "react";
import { Menu, Phone, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import WhatsApp from "./WhatsApp";
import { useContact } from "./olympia/data";
import { usePathname } from "next/navigation";

const links = [
  ["/about", "About"],
  ["/blog", "Blog"],
  ["/track-order", "Track Order"],
  ["/contact", "Contact"],
];
const services = [
  ["/services", "All Services"],
  ["/services/domestic", "Domestic Relocation"],
  ["/services/international", "International Relocation"],
];

function ServiceMenu({ onNavigate }: { onNavigate?: () => void }) {
  const menu = useRef<HTMLDetailsElement>(null);
  const trigger = useRef<HTMLElement>(null);
  useEffect(() => {
    function outside(event: PointerEvent) {
      if (menu.current?.open && !menu.current.contains(event.target as Node))
        menu.current.open = false;
    }
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, []);
  return (
    <details
      className="oc-nav-services"
      ref={menu}
      onBlur={(event) => {
        if (
          event.relatedTarget &&
          !event.currentTarget.contains(event.relatedTarget)
        )
          event.currentTarget.open = false;
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape" && menu.current?.open) {
          event.stopPropagation();
          menu.current.open = false;
          trigger.current?.focus();
        }
      }}
    >
      <summary ref={trigger}>Services</summary>
      <div className="oc-nav-panel">
        {services.map(([href, label]) => (
          <Link
            key={href}
            href={href}
            onClick={() => {
              if (menu.current) menu.current.open = false;
              onNavigate?.();
            }}
          >
            {label}
          </Link>
        ))}
      </div>
    </details>
  );
}

export function QuoteLink({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  function focusQuote(event: MouseEvent<HTMLAnchorElement>) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
      return;
    const target = document.getElementById("quote");
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    });
    document.getElementById("quote-name")?.focus({ preventScroll: true });
  }
  return (
    <Link href="/quote" className={className} onClick={focusQuote}>
      {children}
    </Link>
  );
}

export function Brand() {
  return (
    <Link href="/" className="brand" aria-label="Olympia Relocare home">
      <Image
        src="/logo.png"
        width={2160}
        height={720}
        alt=""
        className="brand-logo"
        sizes="(max-width: 380px) 138px, (max-width: 720px) 174px, 240px"
      />
    </Link>
  );
}

// export function SiteHeader() {
//   const [open, setOpen] = useState(false);
//   const contact = useContact();
//   const toggle = useRef<HTMLButtonElement>(null);
//   const first = useRef<HTMLAnchorElement>(null);
//   useEffect(() => {
//     if (open) first.current?.focus();
//   }, [open]);

//   const navigation = (mobile: boolean) => (
//     <>
//       <Link
//         href="/"
//         ref={mobile ? first : undefined}
//         onClick={() => setOpen(false)}
//       >
//         Home
//       </Link>
//       <ServiceMenu onNavigate={() => setOpen(false)} />
//       {links.map(([href, label]) => (
//         <Link href={href} key={href} onClick={() => setOpen(false)}>
//           {label}
//         </Link>
//       ))}
//     </>
//   );
//   return (
//     <header
//       className="header solid"
//       onKeyDown={(event) => {
//         if (event.key === "Escape" && open) {
//           setOpen(false);
//           toggle.current?.focus();
//         }
//       }}
//     >
//       <div className="wrap header-inner">
//         <Brand />
//         <nav className="desktop-nav" aria-label="Main navigation">
//           {navigation(false)}
//         </nav>
//         <div className="header-actions">
//           <a className="header-phone" href={contact.call}>
//             <Phone size={17} aria-hidden="true" />
//             {contact.phone}
//           </a>
//           <QuoteLink className="button compact">Get a Quote</QuoteLink>
//           <button
//             ref={toggle}
//             className="menu-toggle"
//             type="button"
//             aria-label={open ? "Close menu" : "Open menu"}
//             aria-expanded={open}
//             aria-controls="mobile-navigation"
//             onClick={() => setOpen((value) => !value)}
//           >
//             {open ? <X /> : <Menu />}
//           </button>
//         </div>
//         <nav
//           hidden={!open}
//           id="mobile-navigation"
//           className="mobile-nav"
//           aria-label="Mobile navigation"
//         >
//           {open && navigation(true)}
//         </nav>
//       </div>
//     </header>
//   );
// }

// Ise Controls file ke purane SiteHeader ki jagah paste karein.
// File ke top par ye import add karein:
// import { usePathname } from "next/navigation";

const headerCss = `
.header.solid,
.header.over-video {
  transition: background-color .3s, box-shadow .3s, color .3s;
}
.header.solid.is-home,
.header.over-video {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
}
.header.solid.is-home { background: #fff; }
.header.over-video {
  background: linear-gradient(rgba(5, 15, 30, .6), transparent);
  border-color: transparent;
  box-shadow: none;
}
/* Sirf top-level links white; dropdown ke andar ka color original rahega. */
.header.over-video .desktop-nav > a,
.header.over-video .desktop-nav > * > :is(a, button, summary),
.header.over-video .desktop-nav > * > :is(a, button, summary) svg,
.header.over-video :is(.header-phone, .menu-toggle) {
  color: #fff;
}
/* Header ki horizontal line hatao */
header.header,
header.header .header-inner { border: 0 !important; }
header.header::before,
header.header::after { display: none !important; }

/* Bada logo, taaki tagline padhi ja sake */
header.header .header-inner { height: auto; min-height: 88px; }
header.header .header-inner > :first-child { flex-shrink: 0; max-width: none; }
header.header .header-inner > :first-child :is(img, svg) {
  width: auto;
  height: 72px;
  max-width: none;
  max-height: none;
  object-fit: contain;
}
/* Video ke upar logo ke peeche tirchi white shape */
header.header.over-video .header-inner > :first-child {
  position: relative;
  z-index: 0;
}
header.header.over-video .header-inner > :first-child::before {
  content: "";
  position: absolute;
  z-index: -1;
  top: -20px;
  bottom: -14px;
  left: -100vw;
  right: -108px;
  background: #fff;
  clip-path: polygon(0 0, calc(100% - 70px) 0, 100% 100%, 0 100%);
}
@media (max-width: 767px) {
  header.header .header-inner { min-height: 72px; }
  header.header .header-inner > :first-child :is(img, svg) { height: 52px; }
  header.header.over-video .header-inner > :first-child::before {
    right: -40px;
    clip-path: polygon(0 0, calc(100% - 30px) 0, 100% 100%, 0 100%);
  }
}
`;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const isHome = usePathname() === "/";
  const overVideo = isHome && !scrolled && !open && !hovered && !focused;
  const contact = useContact();
  const toggle = useRef<HTMLButtonElement>(null);
  const first = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (open) first.current?.focus();
  }, [open]);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 40);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  const navigation = (mobile: boolean) => (
    <>
      <Link
        href="/"
        ref={mobile ? first : undefined}
        onClick={() => setOpen(false)}
      >
        Home
      </Link>
      <ServiceMenu onNavigate={() => setOpen(false)} />
      {links.map(([href, label]) => (
        <Link href={href} key={href} onClick={() => setOpen(false)}>
          {label}
        </Link>
      ))}
    </>
  );

  return (
    <header
      className={
        "header " +
        (overVideo ? "over-video" : "solid") +
        (isHome ? " is-home" : "")
      }
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
    >
      <style>{headerCss}</style>
      <div className="wrap header-inner">
        <Brand />
        <nav
          className="desktop-nav"
          aria-label="Main navigation"
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          onFocus={() => setFocused(true)}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) {
              setFocused(false);
            }
          }}
        >
          {navigation(false)}
        </nav>
        <div className="header-actions">
          <a className="header-phone" href={contact.call}>
            <Phone size={17} aria-hidden="true" />
            {contact.phone}
          </a>
          <QuoteLink className="button compact">Get a Quote</QuoteLink>
          <button
            ref={toggle}
            className="menu-toggle"
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
        <nav
          hidden={!open}
          id="mobile-navigation"
          className="mobile-nav"
          aria-label="Mobile navigation"
        >
          {open && navigation(true)}
        </nav>
      </div>
    </header>
  );
}

export function FloatingContacts() {
  const contact = useContact();
  return (
    <aside className="float-actions" aria-label="Contact Olympia">
      <a href={contact.call} aria-label="Call Olympia Relocare">
        <Phone size={21} />
        <span>Call Now</span>
      </a>
      <a
        className="float-whatsapp"
        href={contact.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Olympia Relocare on WhatsApp"
      >
        <WhatsApp />
        <span>WhatsApp</span>
      </a>
    </aside>
  );
}
