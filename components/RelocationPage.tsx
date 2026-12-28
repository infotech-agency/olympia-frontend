// 'use client';

// import Image from 'next/image';
// import Link from 'next/link';
// import {
//   ArrowRight,
//   ClipboardList,
//   Globe2,
//   House,
//   PackageCheck,
//   Truck,
// } from 'lucide-react';
// // import { list,  } from '../../lib/olympia-cms';

// // import { LoadState, useCms, useContact } from '../';

// // import { Cards, Shell } from './ui';

// import { list, type MoveType, type Service } from '../lib/olympia-cms';
// import { Cards, Shell } from './olympia/ui';
// import { LoadState, useCms, useContact } from './olympia/data';

// const copy = {
//   domestic: {
//     title: 'Domestic Relocation',
//     banner: '/hero.webp',
//     introImage: '/arrive.webp',
//     intro:
//       'Moving within India? Share your pickup city, destination and preferred date. Tell us what needs packing and how the team can access both addresses so we can discuss a plan for your move.',
//     routeTitle: 'Plan around your pickup and delivery',
//     routeText:
//       'Mention stairs, lift timings, parking restrictions and any furniture that needs dismantling. These details help Olympia discuss what the move will require.',
//     prepareTitle: 'Pickup and transport',
//     prepareText:
//       'Share the pickup window, route and vehicle access at both addresses.',
//     deliveryTitle: 'Arrival and unloading',
//     deliveryText:
//       'Confirm who will receive the shipment and where each room’s cartons should go.',
//   },
//   international: {
//     title: 'International Relocation',
//     banner: '/international-port.webp',
//     introImage: '/hero.webp',
//     intro:
//       'Planning a move to or from India? Share your origin, destination country and what you’re taking. Olympia can discuss available services and what to prepare before booking.',
//     routeTitle: 'Prepare for a cross-border move',
//     routeText:
//       'Put together an inventory and flag items that may need documentation or approval. Ask what paperwork applies to your route before you finalise packing.',
//     prepareTitle: 'Route and documentation',
//     prepareText:
//       'Confirm the countries involved and discuss the paperwork and shipment options for that route.',
//     deliveryTitle: 'Destination handover',
//     deliveryText:
//       'Confirm your receiving address, point of contact and preferred delivery window.',
//   },
// };

// const heading =
//   'font-["Barlow_Condensed"] text-4xl font-bold tracking-tight sm:text-5xl';

// export default function RelocationPage({ type }: { type: MoveType }) {
//   const page = copy[type];
//   const contact = useContact();
//   const path = 'services?type=' + type;
//   const services = useCms(signal => list<Service>(path, signal), path);

//   const steps = [
//     {
//       title: 'Share your move details',
//       text: 'Send your addresses, dates and a rough inventory.',
//       icon: ClipboardList,
//     },
//     {
//       title: 'Discuss packing',
//       text: 'Flag fragile items and anything that needs special handling.',
//       icon: PackageCheck,
//     },
//     {
//       title: page.prepareTitle,
//       text: page.prepareText,
//       icon: type === 'domestic' ? Truck : Globe2,
//     },
//     {
//       title: page.deliveryTitle,
//       text: page.deliveryText,
//       icon: House,
//     },
//   ];

//   return (
//     <Shell>
//       <section className="relative isolate overflow-hidden bg-[#102440] text-white">
//         <Image
//           src={page.banner}
//           alt=""
//           fill
//           priority
//           sizes="100vw"
//           className="-z-20 object-cover object-[center_48%]"
//         />
//         <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#102440] via-[#102440]/90 to-[#102440]/30" />

//         <div className="wrap py-14 sm:py-20">
//           <nav
//             aria-label="Breadcrumb"
//             className="mb-5 flex flex-wrap items-center gap-2 text-sm text-white/90"
//           >
//             <Link href="/">Home</Link>
//             <span aria-hidden="true">/</span>
//             <Link href="/services">Services</Link>
//             <span aria-hidden="true">/</span>
//             <span aria-current="page">{page.title}</span>
//           </nav>

//           <h1 className='font-["Barlow_Condensed"] text-[clamp(3rem,8vw,6.5rem)] font-bold leading-none'>
//             {page.title}
//           </h1>

//           <a href="#available-services" className="button primary mt-6">
//             Browse Services <ArrowRight size={17} aria-hidden="true" />
//           </a>
//         </div>
//       </section>

//       <section
//         className="wrap py-12 sm:py-16"
//         aria-labelledby="relocation-intro"
//       >
//         <div className="grid items-center gap-7 md:grid-cols-[0.9fr_1.1fr] md:gap-12">
//           <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
//             <Image
//               src={page.introImage}
//               alt=""
//               fill
//               sizes="(max-width: 767px) 100vw, 45vw"
//               className="object-cover"
//             />
//           </div>

//           <div>
//             <h2 id="relocation-intro" className={heading}>
//               {page.title} Services
//             </h2>
//             <p className="mt-4 leading-relaxed text-[var(--slate)]">
//               {page.intro}
//             </p>
//             <Link href="/quote" className="button outline mt-6">
//               Request a Quote
//             </Link>
//           </div>
//         </div>

//         <div className="mx-auto mt-12 max-w-3xl border-t border-[var(--line)] pt-9 text-center">
//           <h2 className={heading}>{page.routeTitle}</h2>
//           <p className="mt-3 leading-relaxed text-[var(--slate)]">
//             {page.routeText}
//           </p>
//         </div>
//       </section>

//       <section
//         className="border-y border-[var(--line)] bg-[#edf5ff] py-12 sm:py-16"
//         aria-labelledby="move-process"
//       >
//         <div className="wrap">
//           <h2 id="move-process" className={heading}>
//             How to plan your move
//           </h2>

//           <ol className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
//             {steps.map(({ title, text, icon: Icon }) => (
//               <li
//                 key={title}
//                 className="rounded-xl border border-[var(--line)] bg-white p-6"
//               >
//                 <Icon
//                   size={24}
//                   className="text-[#1754d1]"
//                   aria-hidden="true"
//                 />
//                 <h3 className="mt-4 text-lg font-bold">{title}</h3>
//                 <p className="mt-2 text-sm leading-relaxed text-[var(--slate)]">
//                   {text}
//                 </p>
//               </li>
//             ))}
//           </ol>
//         </div>
//       </section>

//       <section
//         id="available-services"
//         className="wrap scroll-mt-24 py-12 sm:py-16"
//         aria-labelledby="available-services-heading"
//       >
//         <h2 id="available-services-heading" className={heading}>
//           Explore {page.title} Services
//         </h2>

//         <div className="mt-7">
//           <LoadState {...services} />
//           {services.data &&
//             (services.data.length ? (
//               <Cards
//                 items={services.data.map(service => ({
//                   ...service,
//                   title: service.name,
//                   description: service.shortDescription,
//                 }))}
//               />
//             ) : (
//               <p>No {type} services are published at the moment.</p>
//             ))}
//         </div>
//       </section>

//       <section
//         className="wrap pb-12 sm:pb-16"
//         aria-labelledby="relocation-quote"
//       >
//         <div className="flex flex-wrap items-center justify-between gap-6 rounded-2xl bg-[#102440] p-7 text-white sm:p-10">
//           <div>
//             <h2 id="relocation-quote" className={heading}>
//               Discuss your move with Olympia
//             </h2>
//             <p className="mt-3 text-white/90">
//               Share your route, preferred date and packing requirements.
//             </p>
//           </div>

//           <div className="flex flex-wrap gap-3">
//             <Link href="/quote" className="button primary">
//               Get a Quote <ArrowRight size={17} aria-hidden="true" />
//             </Link>
//             <a
//               href={contact.call}
//               className="button border border-white/70 text-white"
//             >
//               {contact.phone}
//             </a>
//           </div>
//         </div>
//       </section>
//     </Shell>
//   );
// }

'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  Globe2,
  House,
  PackageCheck,
  Truck,
} from 'lucide-react';
import {
  detailUrl,
  list,
  type MoveType,
  type Service,
} from '../lib/olympia-cms';
import { LoadState, useCms, useContact } from './olympia/data';
import { Picture, Shell } from './olympia/ui';

const copy = {
  domestic: {
    title: 'Domestic Relocation',
    banner: '/hero.webp',
    introImage: '/arrive.webp',
    intro:
      'Moving within India? Share your pickup city, destination and preferred date. Tell us what needs packing and how the team can access both addresses so we can discuss a plan for your move.',
    routeTitle: 'Plan around your pickup and delivery',
    routeText:
      'Mention stairs, lift timings, parking restrictions and any furniture that needs dismantling. These details help Olympia discuss what the move will require.',
    prepareTitle: 'Pickup and transport',
    prepareText:
      'Share the pickup window, route and vehicle access at both addresses.',
    deliveryTitle: 'Arrival and unloading',
    deliveryText:
      'Confirm who will receive the shipment and where each room’s cartons should go.',
  },
  international: {
    title: 'International Relocation',
    banner: '/international-port.webp',
    introImage: '/hero.webp',
    intro:
      'Planning a move to or from India? Share your origin, destination country and what you’re taking. Olympia can discuss available services and what to prepare before booking.',
    routeTitle: 'Prepare for a cross-border move',
    routeText:
      'Put together an inventory and flag items that may need documentation or approval. Ask what paperwork applies to your route before you finalise packing.',
    prepareTitle: 'Route and documentation',
    prepareText:
      'Confirm the countries involved and discuss the paperwork and shipment options for that route.',
    deliveryTitle: 'Destination handover',
    deliveryText:
      'Confirm your receiving address, point of contact and preferred delivery window.',
  },
};

const heading =
  'font-["Barlow_Condensed"] text-4xl font-bold tracking-tight sm:text-5xl';

export default function RelocationPage({ type }: { type: MoveType }) {
  const page = copy[type];
  const contact = useContact();
  const path = `services?type=${type}`;
  const services = useCms(signal => list<Service>(path, signal), path);

  const steps = [
    {
      title: 'Share your move details',
      text: 'Send your addresses, dates and a rough inventory.',
      icon: ClipboardList,
    },
    {
      title: 'Discuss packing',
      text: 'Flag fragile items and anything that needs special handling.',
      icon: PackageCheck,
    },
    {
      title: page.prepareTitle,
      text: page.prepareText,
      icon: type === 'domestic' ? Truck : Globe2,
    },
    {
      title: page.deliveryTitle,
      text: page.deliveryText,
      icon: House,
    },
  ];

  return (
    <Shell>
      <section className="relative isolate overflow-hidden bg-[#102440] text-white">
        <Image
          src={page.banner}
          alt=""
          fill
          priority
          sizes="100vw"
          className="-z-20 object-cover object-[center_48%]"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#102440] via-[#102440]/90 to-[#102440]/30" />

        <div className="wrap py-14 sm:py-20">
          <nav
            aria-label="Breadcrumb"
            className="mb-5 flex flex-wrap items-center gap-2 text-sm text-white/90"
          >
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <Link href="/services">Services</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{page.title}</span>
          </nav>

          <h1 className='font-["Barlow_Condensed"] text-[clamp(3rem,8vw,6.5rem)] font-bold leading-none'>
            {page.title}
          </h1>

          <a href="#available-services" className="button primary mt-6">
            Browse Services <ArrowRight size={17} aria-hidden="true" />
          </a>
        </div>
      </section>

      <section
        className="wrap py-12 sm:py-16"
        aria-labelledby="relocation-intro"
      >
        <div className="grid items-center gap-7 md:grid-cols-[0.9fr_1.1fr] md:gap-12">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
            <Image
              src={page.introImage}
              alt=""
              fill
              sizes="(max-width: 767px) 100vw, 45vw"
              className="object-cover"
            />
          </div>

          <div>
            <h2 id="relocation-intro" className={heading}>
              {page.title} Services
            </h2>
            <p className="mt-4 leading-relaxed text-[var(--slate)]">
              {page.intro}
            </p>
            <Link href="/quote" className="button outline mt-6">
              Request a Quote
            </Link>
          </div>
        </div>

        <div className="mx-auto mt-12 max-w-3xl border-t border-[var(--line)] pt-9 text-center">
          <h2 className={heading}>{page.routeTitle}</h2>
          <p className="mt-3 leading-relaxed text-[var(--slate)]">
            {page.routeText}
          </p>
        </div>
      </section>

      <section
        className="border-y border-[var(--line)] bg-[#edf5ff] py-12 sm:py-16"
        aria-labelledby="move-process"
      >
        <div className="wrap">
          <h2 id="move-process" className={heading}>
            How to plan your move
          </h2>

          <ol className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map(({ title, text, icon: Icon }) => (
              <li
                key={title}
                className="rounded-xl border border-[var(--line)] bg-white p-6"
              >
                <Icon
                  size={24}
                  className="text-[#1754d1]"
                  aria-hidden="true"
                />
                <h3 className="mt-4 text-lg font-bold">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--slate)]">
                  {text}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section
        id="available-services"
        className="wrap scroll-mt-24 py-12 sm:py-16"
        aria-labelledby="available-services-heading"
      >
        <h2 id="available-services-heading" className={heading}>
          Explore {page.title} Services
        </h2>

        <div className="mt-6">
          <LoadState {...services} />

          {services.data &&
            (services.data.length ? (
              <ServiceCarousel
                items={services.data}
                fallbackImage={page.introImage}
              />
            ) : (
              <p>No {type} services are published at the moment.</p>
            ))}
        </div>
      </section>

      <section
        className="wrap pb-12 sm:pb-16"
        aria-labelledby="relocation-quote"
      >
        <div className="flex flex-wrap items-center justify-between gap-6 rounded-2xl bg-[#102440] p-7 text-white sm:p-10">
          <div>
            <h2 id="relocation-quote" className={heading}>
              Discuss your move with Olympia
            </h2>
            <p className="mt-3 text-white/90">
              Share your route, preferred date and packing requirements.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link href="/quote" className="button primary">
              Get a Quote <ArrowRight size={17} aria-hidden="true" />
            </Link>
            <a
              href={contact.call}
              className="button border border-white/70 text-white"
            >
              {contact.phone}
            </a>
          </div>
        </div>
      </section>
    </Shell>
  );
}

function ServiceCarousel({
  items,
  fallbackImage,
}: {
  items: Service[];
  fallbackImage: string;
}) {
  const track = useRef<HTMLDivElement>(null);
  const [edges, setEdges] = useState({ start: true, end: true });

  function updateEdges() {
    const row = track.current;
    if (!row) return;

    setEdges({
      start: row.scrollLeft <= 2,
      end: row.scrollLeft + row.clientWidth >= row.scrollWidth - 2,
    });
  }

  useEffect(() => {
    const row = track.current;
    if (!row) return;

    updateEdges();
    const observer = new ResizeObserver(updateEdges);
    observer.observe(row);

    return () => observer.disconnect();
  }, [items.length]);

  function move(direction: -1 | 1) {
    const row = track.current;
    const firstCard = row?.querySelector<HTMLElement>('a');
    if (!row || !firstCard) return;

    const gap = Number.parseFloat(getComputedStyle(row).columnGap) || 0;

    row.scrollBy({
      left: direction * (firstCard.offsetWidth + gap),
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
        ? 'instant'
        : 'smooth',
    });
  }

  return (
    <div>
      {!(edges.start && edges.end) && (
        <div className="mb-3 flex justify-end gap-2">
          <button
            type="button"
            aria-label="Previous service"
            disabled={edges.start}
            onClick={() => move(-1)}
            className="grid size-10 place-items-center rounded-full border border-[var(--line)] bg-white disabled:opacity-35"
          >
            <ChevronLeft size={19} aria-hidden="true" />
          </button>

          <button
            type="button"
            aria-label="Next service"
            disabled={edges.end}
            onClick={() => move(1)}
            className="grid size-10 place-items-center rounded-full border border-[var(--line)] bg-white disabled:opacity-35"
          >
            <ChevronRight size={19} aria-hidden="true" />
          </button>
        </div>
      )}

      <div
        ref={track}
        onScroll={updateEdges}
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto px-1 pb-3 pt-1 [scrollbar-width:thin]"
      >
        {items.map(service => (
          <Link
            key={service.id}
            href={detailUrl('service', service.slug)}
            className="group relative isolate flex h-44 w-[min(78vw,260px)] shrink-0 snap-start items-end overflow-hidden rounded-2xl bg-[#102440] p-3 text-white sm:h-48 sm:w-[280px]"
          >
            <Picture
              image={
                service.image ||
                service.bannerImage || { url: fallbackImage }
              }
              className="absolute inset-0 -z-20 size-full object-cover transition-transform duration-300 motion-safe:group-hover:scale-105"
            />

            <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#102440]/75 to-transparent" />

            <span className="inline-flex max-w-full items-center gap-2 rounded-full bg-[#102440] py-2 pl-3 pr-2.5 text-sm font-bold leading-tight">
              <span className="min-w-0 break-words">{service.name}</span>
              <ArrowRight
                size={16}
                className="shrink-0"
                aria-hidden="true"
              />
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}