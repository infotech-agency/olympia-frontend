import { Armchair, Box, ClipboardList, DoorOpen, Truck } from 'lucide-react';
import { QuoteLink } from './Controls';

const vehicles = [
  ['Mini pickup', 'For cartons and smaller loads where street or gate access is tight.', 'https://ic4.maxabout.us/autos/cars_india//M/2021/9/mahindra-supro-profit-truck-mini-front-3-quarter-v.jpg', 'Mini pickup vehicle for small loads'],
  ['Box truck', 'A rigid truck with an enclosed cargo body for a mix of cartons, appliances and furniture.', 'https://5.imimg.com/data5/SELLER/Default/2026/1/573319706/ZV/EW/FU/145462549/20-feet-container-transport-service-500x500.jpg', 'Box truck with enclosed cargo body'],
  ['Multi-axle moving truck', 'For bulkier loads. Share your inventory and building access so the team can discuss vehicle size.', 'https://5.imimg.com/data5/SELLER/Default/2024/12/474078070/FS/ME/TT/237264453/mahindra-blazo-x-49-bs6-multi-lift-pusher-axle-truck.png', 'Multi-axle moving truck for bulky loads'],
];
const checklist = [
  { icon: Box, title: 'Count your cartons', copy: 'Estimate how many boxes are going and flag glassware, electronics and other fragile items.' },
  { icon: Armchair, title: 'List the bulky items', copy: 'Include beds, sofas, wardrobes and appliances. Mention furniture that may need dismantling.' },
  { icon: DoorOpen, title: 'Check access at both ends', copy: 'Share floor numbers, lift dimensions, parking restrictions and the distance from the gate to your door.' },
];

export default function Fleet() {
  return <>
    <section className="fleet section" aria-labelledby="fleet-heading">
      <div className="wrap">
        <div className="fleet-intro"><Truck size={32} aria-hidden="true"/><h2 id="fleet-heading">A vehicle that fits the move.</h2><p>Vehicle size depends on what you’re moving and what can reach your door. Use these examples to describe your load when you ask for a quote.</p></div>
        <div className="fleet-grid">{vehicles.map(([name,copy,image,alt]) => <article className="fleet-card" key={name}><img className="vehicle-drawing" src={image} alt={alt} loading="lazy" width={360} height={180}/><h3>{name}</h3><p>{copy}</p></article>)}</div>
        <QuoteLink className="button primary">Discuss Your Move</QuoteLink>
      </div>
    </section>
    <section className="section wrap checklist" aria-labelledby="checklist-heading">
      <div><ClipboardList size={35} aria-hidden="true"/><h2 id="checklist-heading">Get ready for moving day.</h2><p>A few details up front help the team understand the load and plan pickup.</p></div>
      <div>{checklist.map(({icon:Icon,title,copy}) => <article className="check-row" key={title}><Icon size={26} aria-hidden="true"/><div><h3>{title}</h3><p>{copy}</p></div></article>)}</div>
    </section>
  </>;
}
