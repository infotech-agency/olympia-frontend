'use client';

import Image from 'next/image';
import { ArrowUpRight, Phone } from 'lucide-react';
import { useContact } from './olympia/data';


export default function MovingCallBanner() {
  const { phone, call } = useContact();

  return (
    <section className="wrap my-12 lg:my-16" aria-labelledby="moving-call-title">
      <div className="relative isolate overflow-hidden rounded-3xl bg-[#102440] text-white">
        <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-52 overflow-hidden lg:inset-y-0 lg:left-auto lg:right-0 lg:h-full lg:w-[47%] lg:[clip-path:polygon(19%_0,100%_0,100%_100%,0_100%)]">
          <Image
            src="/pack.webp"
            alt=""
            fill
            sizes="(max-width: 1023px) 100vw, 47vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-[#102440]/25" />
        </div>

        <div className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-b from-[#102440] via-[#102440] to-transparent lg:bg-linear-to-r lg:from-[#102440] lg:via-transparent lg:to-transparent" />
        <div
          className="pointer-events-none absolute inset-3 rounded-2xl border border-white/25"
          aria-hidden="true"
        />

        <div className="grid gap-8 px-7 py-10 sm:px-12 lg:min-h-[275px] lg:grid-cols-[3fr_2fr] lg:items-center lg:px-14">
          <div className="max-w-xl">
            <h2
              id="moving-call-title"
              className='font-["Barlow_Condensed"] text-[clamp(2.5rem,5vw,4.25rem)] font-bold leading-[0.95] tracking-tight'
            >
              Ready for your next move?
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-white/90 sm:text-base">
              Tell us where you’re moving and when. We’ll talk through packing,
              pickup and delivery for your move.
            </p>
          </div>

          <a
            href={call}
            aria-label={`Call Olympia Relocare at ${phone}`}
            className="inline-flex min-h-14 w-fit max-w-full items-center gap-3 rounded-xl bg-white py-2 pl-2 pr-4 font-bold text-[#102440] shadow-lg hover:bg-[#fff1e7] sm:gap-4 lg:justify-self-center"
          >
            <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-[#ffab76]">
              <Phone size={18} aria-hidden="true" />
            </span>
            <span className="min-w-0 break-words">{phone}</span>
            <ArrowUpRight size={17} className="shrink-0" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}