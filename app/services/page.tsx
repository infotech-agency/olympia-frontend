// import type { Metadata } from 'next';
// import { ServicesIndex } from '../../components/olympia/ContentPages';

// export const metadata: Metadata = { title: 'Relocation Services | Olympia Relocare' };

// export default function Page() {
//   return <ServicesIndex />;
// }

import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ClipboardList, House, PackageCheck, Truck } from 'lucide-react';
import { Reviews } from '../../components/olympia/ContentPages';
import { Shell } from '../../components/olympia/ui';

export const metadata: Metadata = {
  title: 'Relocation Services | Olympia Relocare',
  description:
    'Explore domestic and international relocation services and request a quote from Olympia Relocare.',
};

const heading = 'font-["Barlow_Condensed"] font-bold leading-[0.95] tracking-tight';

const choices = [
  {
    name: 'Domestic Relocation',
    description:
      'Moving within India? Explore services for packing, transport and getting settled at your new address.',
    href: '/services/domestic',
    image: '/hero.webp',
  },
  {
    name: 'International Relocation',
    description:
      'Moving across borders? Explore services for an international move and discuss your route with Olympia.',
    href: '/services/international',
    image: '/international-port.webp',
  },
];

const steps = [
  {
    title: 'Plan the move',
    text: 'Share your route, dates and the items you’re taking.',
    icon: ClipboardList,
  },
  {
    title: 'Prepare for packing',
    text: 'Flag fragile items, bulky furniture and anything that needs extra handling.',
    icon: PackageCheck,
  },
  {
    title: 'Arrange transport',
    text: 'Confirm collection and delivery details. For an overseas move, discuss documents before pickup.',
    icon: Truck,
  },
  {
    title: 'Prepare for delivery',
    text: 'Confirm access, parking and where cartons should go at your new address.',
    icon: House,
  },
];

export default function ServicesPage() {
  return (
    <Shell>
      <section
        className="relative isolate grid min-h-[410px] items-end overflow-hidden bg-[#142c50] text-white sm:min-h-[490px] lg:min-h-[565px]"
        aria-labelledby="relocation-heading"
      >
        <Image
          src="/international-port.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="-z-20 object-cover object-center sm:object-[center_54%]"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#102440] via-[#102440]/85 to-[#102440]/20" />

        <div className="wrap py-12 sm:py-16 lg:py-20">
          <h1
            id="relocation-heading"
            className={`${heading} max-w-[13ch] text-[clamp(3.8rem,8vw,7.3rem)]`}
          >
            Moving within India or abroad?
          </h1>
          <p className="mt-5 max-w-[44ch] text-base leading-relaxed text-white/90 sm:text-lg">
            Explore Olympia’s relocation services and get a quote for your route,
            dates and packing needs.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/quote" className="button primary">
              Get a Moving Quote <ArrowRight size={18} aria-hidden="true" />
            </Link>
            <a
              href="#move-types"
              className="button border border-white/70 bg-[#102440] text-white hover:bg-white hover:text-[#102440]"
            >
              Explore Services
            </a>
          </div>
        </div>
      </section>

      <section
        id="move-types"
        className="wrap py-14 sm:py-20"
        aria-labelledby="move-types-heading"
      >
        <div className="mb-8 max-w-2xl">
          <h2 id="move-types-heading" className={`${heading} text-5xl sm:text-6xl`}>
            Where are you moving?
          </h2>
          <p className="mt-3 text-[var(--slate)]">
            Choose a category to see the services available for your move.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {choices.map((choice) => (
            <article
              key={choice.href}
              className="relative isolate flex min-h-80 items-end overflow-hidden rounded-2xl bg-[#102440] text-white sm:min-h-96"
            >
              <Image
                src={choice.image}
                alt=""
                fill
                sizes="(max-width: 767px) 100vw, 50vw"
                className="-z-20 object-cover"
              />
              <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#101f35] via-[#101f35]/85 to-transparent" />

              <div className="w-full p-6 sm:p-8">
                <h3 className={`${heading} text-4xl sm:text-5xl`}>{choice.name}</h3>
                <p className="mt-3 max-w-[43ch] text-sm leading-relaxed text-white/90 sm:text-base">
                  {choice.description}
                </p>
                <Link
                  href={choice.href}
                  className="mt-5 inline-flex min-h-11 items-center gap-2 font-bold text-[#ffbf88] underline-offset-4 hover:underline"
                  aria-label={`Explore ${choice.name}`}
                >
                  View Services <ArrowRight size={17} aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section
        className="border-y border-[var(--line)] bg-[#edf5ff] py-14 sm:py-20"
        aria-labelledby="move-process-heading"
      >
        <div className="wrap">
          <h2 id="move-process-heading" className={`${heading} text-5xl sm:text-6xl`}>
            How your move works
          </h2>
          <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map(({ title, text, icon: Icon }) => (
              <li
                key={title}
                className="rounded-xl border border-[var(--line)] bg-white p-5 sm:p-6"
              >
                <span className="inline-flex rounded-full bg-[#e1eeff] p-3 text-[#1754d1]">
                  <Icon size={23} aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-lg font-bold">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--slate)]">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Reviews featured />

      <section className="wrap py-12 sm:py-16" aria-labelledby="service-quote-heading">
        <div className="relative isolate overflow-hidden rounded-2xl bg-[#122f59] px-6 py-9 text-white sm:px-12 sm:py-14">
          <Image
            src="/arrive.webp"
            alt=""
            fill
            sizes="100vw"
            className="-z-20 object-cover object-[center_46%]"
          />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#102440] via-[#102440]/90 to-[#102440]/50" />

          <h2
            id="service-quote-heading"
            className={`${heading} max-w-2xl text-4xl sm:text-6xl`}
          >
            Ready to plan your move?
          </h2>
          <p className="mt-3 max-w-lg text-white/90">
            Tell us what you’re moving and where you’re headed.
          </p>
          <Link href="/quote" className="button primary mt-6">
            Request a Quote <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </Shell>
  );
}