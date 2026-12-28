'use client';

import Link from 'next/link';
import type { ReactNode } from 'react';
import { Brand, FloatingContacts, SiteHeader } from '../Controls';
import { business } from '../../lib/business';
import { detailUrl, type Faq, type Media } from '../../lib/olympia-cms';
import { useContact } from './data';

export function Shell({ children }: { children: ReactNode }) {
  return <><a className="skip" href="#main">Skip to content</a><SiteHeader />
    <main id="main" className="oc-main">{children}</main><CmsFooter /><FloatingContacts /></>;
}

export function CmsFooter() {
  const contact = useContact();
  return <footer className="site-footer"><div className="wrap"><div className="footer-columns">
    <div><Brand /><p>{business.description}</p></div>
    <div><h2>Contact Olympia</h2>
      <a href={contact.call}>{contact.phone}</a><a href={contact.whatsapp}>Chat on WhatsApp</a>
      {contact.email && <a href={'mailto:' + contact.email}>{contact.email}</a>}
      {contact.address && <p>{contact.address}</p>}
      <a href={contact.maps}>Open in Google Maps</a>
    </div>
    <div><h2>Planning a move?</h2><Link href="/quote">Get a Moving Quote</Link><Link href="/track-order">Track Your Order</Link><Link href="/service-areas">Service Areas</Link></div>
    <div><h2>Explore Olympia</h2><Link href="/faq">FAQs</Link><Link href="/recent-moves">Recent Moves</Link><Link href="/testimonials">Testimonials</Link></div>
  </div><div className="footer-legal">© {new Date().getUTCFullYear()} Olympia Relocare</div></div></footer>;
}

export function Picture({ image, className, eager = false }: { image?: Media; className?: string; eager?: boolean }) {
  if (!image || !/^https?:\/\//i.test(image.url) && !/^\/(?!\/)/.test(image.url)) return null;
  return <img className={className} src={image.url} alt={image.alt || ''} width={image.width} height={image.height} loading={eager ? 'eager' : 'lazy'} decoding="async" />;
}

export function Hero({ title, intro, image, back, children }: {
  title: string; intro?: string; image?: Media; back?: { href: string; label: string }; children?: ReactNode;
}) {
  return <header className="oc-hero"><div className={'wrap oc-hero-inner' + (image ? ' oc-hero-split' : '')}>
    <div>{back && <Link className="oc-back" href={back.href}>← {back.label}</Link>}
      <h1>{title}</h1>{intro && <p>{intro}</p>}{children}
    </div>
    <Picture className="oc-hero-image" image={image} eager />
  </div></header>;
}

export function Cards({ items, kind = 'service' }: {
  items: { id: string; slug: string; title: string; description: string; image?: Media }[];
  kind?: 'service' | 'article';
}) {
  return <div className="oc-grid">{items.map(item => <article className="oc-card" key={item.id}>
    <Picture image={item.image} /><div className="oc-card-copy"><h3><Link href={detailUrl(kind, item.slug)}>{item.title}</Link></h3>
      <p>{item.description}</p><Link className="oc-text-link" href={detailUrl(kind, item.slug)} aria-label={'Read about ' + item.title}>View details →</Link>
    </div></article>)}</div>;
}

export function FaqList({ items }: { items: Faq[] }) {
  return <div className="oc-faq">{items.map(item => <details key={item.id}>
    <summary>{item.question}</summary><p>{item.answer}</p>
  </details>)}</div>;
}

export function ArticleBody({ html, text }: { html?: string; text?: string }) {
  // Olympia's published API sanitizes rich text on save and publish.
  return html ? <div className="oc-prose" dangerouslySetInnerHTML={{ __html: html }} /> : <div className="oc-prose oc-plain">{text}</div>;
}
