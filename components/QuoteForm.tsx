'use client';

import { useEffect, useState, type FormEvent } from 'react';
import { localDate, normalizeMobile, quoteLink } from '../lib/whatsapp';
import { Phone } from 'lucide-react';
import { business } from '../lib/business';
import WhatsApp from './WhatsApp';

const moveTypes = ['Intercity', 'Domestic', 'International'] as const;

const fields = [
  {key: 'name', label: 'Full name', placeholder: 'Your name', autoComplete: 'name'},
  {key: 'mobile', label: 'Mobile number', placeholder: '+91', autoComplete: 'tel', type: 'tel'},
  {key: 'pickup', label: 'Moving from', placeholder: 'Locality or city'},
  {key: 'drop', label: 'Moving to', placeholder: 'Locality or city'},
  {key: 'date', label: 'Preferred date', type: 'date'},
];

export default function QuoteForm({ id = "quote" }: { id?: string }) {
  const [errors, setErrors] = useState<Record<string,string>>({});
  const [opened, setOpened] = useState(false);
  const [today, setToday] = useState<string>();
  useEffect(() => setToday(localDate()), []);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const values = Object.fromEntries(fields.map(({key}) => [key, String(data.get(key) ?? '').trim()]));
    const moveType = String(data.get('moveType') ?? '');
    values.moveType = moveTypes.find(type => type === moveType) ?? moveTypes[0];
    const issues: Record<string,string> = {};
    if (!values.name) issues.name = 'Enter your name.';
    values.mobile = normalizeMobile(values.mobile);
    if (!values.mobile) issues.mobile = 'Enter a valid Indian mobile number.';
    if (!values.pickup) issues.pickup = 'Enter your pickup locality or city.';
    if (!values.drop) issues.drop = 'Enter your destination locality or city.';
    if (values.date && values.date < localDate()) issues.date = 'Choose today or a later date.';
    setErrors(issues);
    setOpened(false);
    const first = Object.keys(issues)[0];
    if (first) {
      requestAnimationFrame(() => document.getElementById(id + '-' + first)?.focus());
      return;
    }
    window.open(quoteLink(values), '_blank', 'noopener,noreferrer');
    setOpened(true);
  }

  return <section className="quote wrap" id={id} aria-labelledby={id + "-title"}>
    <div className="quote-heading">
      <div className="quote-heading-copy">
        <h2 id={id + "-title"}>Get a Moving Quote</h2>
        <p>Add your move details to start a WhatsApp chat.</p>
      </div>
      <a className="quote-phone" href={business.call} aria-label={'Call Olympia Relocare at ' + business.phone}>
        <Phone size={17} aria-hidden="true" /> {business.phone}
      </a>
    </div>
    <form noValidate onSubmit={submit} className="quote-grid">
      <fieldset className="move-types">
        <legend>Where are you going to relocate</legend>
        <div>{moveTypes.map((type, index) => <label key={type}><input type="radio" name="moveType" value={type} defaultChecked={index === 0} /><span>{type}</span></label>)}</div>
      </fieldset>
      {fields.map(field => <div key={field.key} className={'field field-' + field.key}>
        <label htmlFor={id + '-' + field.key}>{field.label}{field.key === 'date' && <small> (optional)</small>}</label>
        <input id={id + '-' + field.key} name={field.key} type={field.type ?? 'text'} autoComplete={field.autoComplete}
          placeholder={field.key === 'pickup' || field.key === 'drop' ? 'City or country' : field.placeholder} min={field.key === 'date' ? today : undefined} required={field.key !== 'date'}
          aria-invalid={Boolean(errors[field.key])} aria-describedby={errors[field.key] ? id + '-error-' + field.key : undefined}
          onChange={() => { if (errors[field.key]) setErrors(previous => ({...previous, [field.key]: ''})); }} />
        {errors[field.key] && <span className="error" id={id + '-error-' + field.key}>{errors[field.key]}</span>}
      </div>)}
      <button type="submit" className="button whatsapp-button"><WhatsApp /> Continue on WhatsApp</button>
    </form>
    <span role="status">{opened && 'Send the message in WhatsApp to complete your enquiry.'}</span>
  </section>;
}
