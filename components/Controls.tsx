'use client';

import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import WhatsApp from './WhatsApp';
import { useContact } from './olympia/data';

const links = [['/about', 'About'], ['/blog', 'Blog'], ['/track-order', 'Track Order'], ['/contact', 'Contact']];
const services = [['/services', 'All Services'], ['/services/domestic', 'Domestic Relocation'], ['/services/international', 'International Relocation']];

function ServiceMenu({ onNavigate }: { onNavigate?: () => void }) {
  const menu = useRef<HTMLDetailsElement>(null);
  const trigger = useRef<HTMLElement>(null);
  useEffect(() => {
    function outside(event: PointerEvent) {
      if (menu.current?.open && !menu.current.contains(event.target as Node)) menu.current.open = false;
    }
    document.addEventListener('pointerdown', outside);
    return () => document.removeEventListener('pointerdown', outside);
  }, []);
  return <details className="oc-nav-services" ref={menu}
    onBlur={event => {
      if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) event.currentTarget.open = false;
    }}
    onKeyDown={event => {
      if (event.key === 'Escape' && menu.current?.open) {
        event.stopPropagation();
        menu.current.open = false;
        trigger.current?.focus();
      }
    }}>
    <summary ref={trigger}>Services</summary>
    <div className="oc-nav-panel">{services.map(([href, label]) => <Link key={href} href={href} onClick={() => {
      if (menu.current) menu.current.open = false;
      onNavigate?.();
    }}>{label}</Link>)}</div>
  </details>;
}

export function QuoteLink({ children, className }: { children: ReactNode; className?: string }) {
  function focusQuote(event: MouseEvent<HTMLAnchorElement>) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const target = document.getElementById('quote');
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    document.getElementById('quote-name')?.focus({ preventScroll: true });
  }
  return <Link href="/quote" className={className} onClick={focusQuote}>{children}</Link>;
}

export function Brand() {
  return <Link href="/" className="brand" aria-label="Olympia Relocare home">
    <Image src="/logo.png" width={2160} height={720} alt="" className="brand-logo" sizes="(max-width: 380px) 138px, (max-width: 720px) 174px, 240px" />
  </Link>;
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const contact = useContact();
  const toggle = useRef<HTMLButtonElement>(null);
  const first = useRef<HTMLAnchorElement>(null);
  useEffect(() => { if (open) first.current?.focus(); }, [open]);

  const navigation = (mobile: boolean) => <>
    <Link href="/" ref={mobile ? first : undefined} onClick={() => setOpen(false)}>Home</Link>
    <ServiceMenu onNavigate={() => setOpen(false)} />
    {links.map(([href, label]) => <Link href={href} key={href} onClick={() => setOpen(false)}>{label}</Link>)}
  </>;
  return <header className="header solid" onKeyDown={event => {
    if (event.key === 'Escape' && open) { setOpen(false); toggle.current?.focus(); }
  }}><div className="wrap header-inner"><Brand />
    <nav className="desktop-nav" aria-label="Main navigation">{navigation(false)}</nav>
    <div className="header-actions">
      <a className="header-phone" href={contact.call}><Phone size={17} aria-hidden="true" />{contact.phone}</a>
      <QuoteLink className="button compact">Get a Quote</QuoteLink>
      <button ref={toggle} className="menu-toggle" type="button" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open}
        aria-controls="mobile-navigation" onClick={() => setOpen(value => !value)}>{open ? <X /> : <Menu />}</button>
    </div>
    <nav hidden={!open} id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation">{open && navigation(true)}</nav>
  </div></header>;
}

export function FloatingContacts() {
  const contact = useContact();
  return <aside className="float-actions" aria-label="Contact Olympia">
    <a href={contact.call} aria-label="Call Olympia Relocare"><Phone size={21} /><span>Call Now</span></a>
    <a className="float-whatsapp" href={contact.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="Chat with Olympia Relocare on WhatsApp"><WhatsApp /><span>WhatsApp</span></a>
  </aside>;
}
