import {
  ClipboardList,
  FileCheck,
  PackageOpen,
  Truck,
  Warehouse,
} from 'lucide-react';
import { QuoteLink } from './Controls';
import styles from './InternationalProcess.module.css';

const steps = [
  {
    title: 'Pre-move survey',
    description: 'Share your inventory, pickup address, destination and preferred move date.',
    Icon: ClipboardList,
  },
  {
    title: 'Packing & transport',
    description: 'Plan packing for furniture, fragile items and cartons, then discuss transport options for your route.',
    Icon: Truck,
  },
  {
    title: 'Optional storage',
    description: 'If your move-in date is still open, ask about storage availability for the period you need.',
    Icon: Warehouse,
  },
  {
    title: 'Customs paperwork',
    description: 'For overseas moves, discuss the documents your destination may require and what support is available.',
    Icon: FileCheck,
  },
  {
    title: 'Delivery & unpacking',
    description: 'Plan delivery access at your new address and discuss any unloading or unpacking you need.',
    Icon: PackageOpen,
  },
];

export default function InternationalProcess() {
  return (
    <section
      id="international-process"
      className={`section ${styles.section}`}
      aria-labelledby="international-process-title"
    >
      <div className="wrap">
        <header className={styles.header}>
          <h2 id="international-process-title">Your international move, step by step.</h2>
          <p>Plan your move from the first inventory check to delivery at your new address.</p>
        </header>

        <ol className={styles.timeline}>
          {steps.map(({ title, description, Icon }) => (
            <li className={styles.step} key={title}>
              <span className={styles.icon} aria-hidden="true">
                <Icon size={30} strokeWidth={1.7} />
              </span>
              <div className={styles.copy}>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            </li>
          ))}
        </ol>

        <div className={styles.cta}>
          <QuoteLink className="button primary">Get a Moving Quote</QuoteLink>
        </div>
      </div>
    </section>
  );
}