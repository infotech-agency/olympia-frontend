import { Box, ClipboardList, FileCheck, Globe2, Home, Ship } from 'lucide-react';
import { QuoteLink } from './Controls';

const steps = [
  { icon: ClipboardList, title: 'Pre-move survey', text: 'Share your inventory, origin, destination and preferred move date.' },
  { icon: Box, title: 'Packing plan', text: 'Discuss packing materials, fragile items and access at pickup.' },
  { icon: Ship, title: 'Shipment planning', text: 'Review transport and optional storage availability for your route.' },
  { icon: FileCheck, title: 'Customs paperwork', text: 'Discuss destination-specific documents and any clearance support your move may need.' },
  { icon: Home, title: 'Delivery planning', text: 'Confirm destination access and discuss unloading or unpacking requirements.' },
];

export default function GlobalMoves() {
  return <section className="section global-moves" aria-labelledby="global-moves-title">
    <div className="wrap">
      <Globe2 aria-hidden="true" />
      <h2 id="global-moves-title">Moving from India to a new country?</h2>
      <p>Tell us where you’re headed. We’ll discuss shipment options and what to prepare at either end.</p>
      <div className="global-map-grid">
        <article><picture>
          <source media="(prefers-reduced-motion: reduce)" srcSet="/india-map-still.png" />
          <img src="/india-map.gif" width={330} height={352} loading="lazy" alt="" />
        </picture><h3>Moving within India</h3></article>
        <article><img className="global-globe" src="/world-map.gif" width={550} height={300} loading="lazy" alt="" /><h3>Moving overseas</h3></article>
      </div>
      <h3 className="global-process-title">How to plan an international move</h3>
      <ol className="global-process">
        {steps.map(({icon: Icon,title,text}) => <li key={title}><span><Icon aria-hidden="true" /></span><h4>{title}</h4><p>{text}</p></li>)}
      </ol>
      <QuoteLink className="button primary">Get a Moving Quote</QuoteLink>
    </div>
  </section>;
}
