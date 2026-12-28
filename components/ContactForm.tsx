'use client';

import type { FormEvent } from 'react';
import { business } from '../lib/business';
import WhatsApp from './WhatsApp';

export default function ContactForm() {
  function openChat(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get('name')).trim();
    const message = String(data.get('message')).trim();
    const field = form.elements.namedItem(name ? 'message' : 'name') as HTMLInputElement | HTMLTextAreaElement;
    if (!name || !message) {
      field.setCustomValidity('Please enter a value.');
      field.reportValidity();
      return;
    }
    const text = ['Hi Olympia Relocare,', 'Name: ' + name, 'Phone: ' + data.get('phone'), 'Message: ' + message].join('\n');
    window.open(business.whatsapp + '?text=' + encodeURIComponent(text), '_blank', 'noopener,noreferrer');
  }

  return <section id="contact" tabIndex={-1} className="wrap section" aria-labelledby="contact-title">
    <div className="quote contact-panel">
      <div className="quote-heading">
        <div><h2 id="contact-title">Contact Olympia</h2><p>Ask about your move, availability or a service.</p></div>
        <a className="quote-phone" href={business.call}>{business.phone}</a>
      </div>
      <form className="contact-grid" onSubmit={openChat} onInput={event => {
        const input = event.target;
        if (input instanceof HTMLInputElement || input instanceof HTMLTextAreaElement) input.setCustomValidity('');
      }}>
        <label className="field">Full name<input name="name" autoComplete="name" required /></label>
        <label className="field">Mobile number<input name="phone" type="tel" autoComplete="tel" pattern="[+0-9 \x28\x29\x2d]{10,16}" required /></label>
        <label className="field contact-message">Message<textarea name="message" rows={4} required /></label>
        <button className="button whatsapp-button" type="submit"><WhatsApp /> Continue on WhatsApp</button>
      </form>
    </div>
  </section>;
}
