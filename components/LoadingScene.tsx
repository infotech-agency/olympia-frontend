// import Image from 'next/image';
// import { Box, MapPin, Truck } from 'lucide-react';

// const steps = [
//   {
//     title: 'Seal and label the boxes',
//     text: 'Group items by room and mark cartons that need to stay upright. Keep keys, documents and medicines with you.',
//     Icon: Box,
//   },
//   {
//     title: 'Clear the loading route',
//     text: 'Check where the truck can stop and book the service lift if your building requires it. Keep the path to the vehicle clear.',
//     Icon: Truck,
//   },
//   {
//     title: 'Plan for arrival',
//     text: 'Share the destination gate, floor and a contact number. Use the room labels to direct cartons as they come in.',
//     Icon: MapPin,
//   },
// ];

// export default function LoadingScene() {
//   return (
//     <section
//       className="bg-[#f4f8fd] py-14 sm:py-20"
//       aria-labelledby="loading-title"
//     >
//       <div className="wrap">
//         <div className="grid overflow-hidden rounded-2xl border border-[var(--line)] bg-white lg:grid-cols-[1.2fr_1fr]">
//           <div className="relative aspect-[16/11] overflow-hidden bg-[#102440] lg:aspect-auto lg:min-h-[470px]">
//             <Image
//               src="/hero.webp"
//               alt="Mover carrying a carton beside a moving truck"
//               fill
//               sizes="(max-width: 1023px) 100vw, 55vw"
//               className="object-cover object-[center_55%]"
//             />
//           </div>

//           <div className="px-5 py-7 sm:p-9 lg:p-11">
//             <h2
//               id="loading-title"
//               className='max-w-[14ch] font-["Barlow_Condensed"] text-[clamp(2.5rem,5vw,4rem)] font-bold leading-[0.98] tracking-tight text-[#102440]'
//             >
//               Packed. Loaded. On the road.
//             </h2>

//             <ol className="mt-6 divide-y divide-[var(--line)]">
//               {steps.map(({ title, text, Icon }) => (
//                 <li
//                   key={title}
//                   className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-3 py-4 last:pb-0"
//                 >
//                   <span className="grid size-10 place-items-center rounded-lg bg-[#fff0e5] text-[#963e1c]">
//                     <Icon size={20} aria-hidden="true" />
//                   </span>
//                   <div>
//                     <h3 className="font-bold text-[#102440]">{title}</h3>
//                     <p className="mt-1 text-sm leading-relaxed text-[var(--slate)]">
//                       {text}
//                     </p>
//                   </div>
//                 </li>
//               ))}
//             </ol>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }

'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { Box, MapPin, Truck } from 'lucide-react';

const steps = [
  {
    title: 'Seal and label the boxes',
    text: 'Group items by room and mark cartons that need to stay upright. Keep keys, documents and medicines with you.',
    Icon: Box,
  },
  {
    title: 'Clear the loading route',
    text: 'Check where the truck can stop and book the service lift if your building requires it. Keep the path to the vehicle clear.',
    Icon: Truck,
  },
  {
    title: 'Plan for arrival',
    text: 'Share the destination gate, floor and a contact number. Use the room labels to direct cartons as they come in.',
    Icon: MapPin,
  },
];

export default function LoadingScene() {
  const sceneRef = useRef<HTMLDivElement>(null);
  const [play, setPlay] = useState(false);
  const id = useId();
  const paint = (name: string) => `url(#${id}-${name})`;

  useEffect(() => {
    const scene = sceneRef.current;
    if (!scene || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setPlay(true);
        observer.disconnect();
      },
      { threshold: 0.35 },
    );

    observer.observe(scene);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      className="bg-[#f4f8fd] py-14 sm:py-20"
      aria-labelledby={`${id}-heading`}
    >
      <div className="wrap">
        <div className="grid overflow-hidden rounded-2xl border border-[var(--line)] bg-white lg:grid-cols-[1.2fr_1fr]">
          <div
            ref={sceneRef}
            data-play={play ? 'true' : undefined}
            className="olympia-loading-visual grid min-w-0 place-items-center overflow-hidden bg-[#dce7ef] lg:min-h-[470px]"
          >
            <style>{`
              .olympia-loading-visual .scene-ramp {
                transform-box: view-box;
                transform-origin: 331px 281px;
              }

              @media (prefers-reduced-motion: no-preference) {
                .olympia-loading-visual[data-play="true"] .scene-cart {
                  animation: olympia-cart-load 4.8s linear both;
                }
                .olympia-loading-visual[data-play="true"] .scene-ramp {
                  animation: olympia-ramp-close 4.8s ease-in-out both;
                }
                .olympia-loading-visual[data-play="true"] .scene-truck {
                  animation: olympia-truck-exit 4.8s ease-in both;
                }
              }

              @keyframes olympia-cart-load {
                0%, 10% { transform: translate(0, 0); opacity: 1; }
                32% { transform: translate(59px, 0); opacity: 1; }
                55% { transform: translate(120px, -45px); opacity: 1; }
                60% { transform: translate(150px, -45px); opacity: 0; }
                100% { transform: translate(150px, -45px); opacity: 0; }
              }

              @keyframes olympia-ramp-close {
                0%, 61% { transform: rotate(0); opacity: 1; }
                73% { transform: rotate(95deg); opacity: 0; }
                100% { transform: rotate(95deg); opacity: 0; }
              }

              @keyframes olympia-truck-exit {
                0%, 75% { transform: translateX(0); }
                100% { transform: translateX(540px); }
              }
            `}</style>

            <svg
              viewBox="0 0 740 480"
              role="img"
              aria-labelledby={`${id}-scene-title`}
              className="block h-auto w-full"
            >
              <title id={`${id}-scene-title`}>
                Carton loaded into a moving truck outside a warehouse
              </title>

              <defs>
                <linearGradient id={`${id}-sky`} x2="0" y2="1">
                  <stop stopColor="#c2d9eb" />
                  <stop offset="1" stopColor="#f4f7f8" />
                </linearGradient>
                <linearGradient id={`${id}-wall`} x2="1" y2="1">
                  <stop stopColor="#e6edf2" />
                  <stop offset="1" stopColor="#9eafbb" />
                </linearGradient>
                <linearGradient id={`${id}-road`} x2="0" y2="1">
                  <stop stopColor="#6a7d8c" />
                  <stop offset="1" stopColor="#354556" />
                </linearGradient>
                <linearGradient id={`${id}-body`} x2="0" y2="1">
                  <stop stopColor="#fff" />
                  <stop offset="0.63" stopColor="#edf3f7" />
                  <stop offset="1" stopColor="#a9bccb" />
                </linearGradient>
                <linearGradient id={`${id}-cab`} x2="0.4" y2="1">
                  <stop stopColor="#ffb17a" />
                  <stop offset="0.55" stopColor="#ee7941" />
                  <stop offset="1" stopColor="#ac431e" />
                </linearGradient>
                <linearGradient id={`${id}-glass`} x2="1" y2="1">
                  <stop stopColor="#b3d8ed" />
                  <stop offset="1" stopColor="#304f68" />
                </linearGradient>
                <linearGradient id={`${id}-box`} x2="1" y2="1">
                  <stop stopColor="#e6b783" />
                  <stop offset="1" stopColor="#ae7545" />
                </linearGradient>
              </defs>

              {/* Warehouse and yard */}
              <rect width="740" height="480" fill={paint('sky')} />
              <path d="M0 329V121L208 78l111 52v199Z" fill={paint('wall')} />
              <path d="m0 121 208-43 111 52-106-31Z" fill="#718798" />
              <path d="M208 98v231h111V130Z" fill="#849aa9" opacity=".65" />
              <path d="M37 159h133v170H37z" fill="#607688" />
              <path d="M47 170h113v159H47z" fill="#293d50" />
              <path d="M49 171h109v50H49z" fill="#8093a3" />
              <path d="M49 181h109m-109 11h109m-109 11h109m-109 11h109" stroke="#64798a" strokeWidth="2" />
              <path d="M22 328h160v10H22z" fill="#758897" />
              <path d="M64 328v-36h37v36m7 0v-27h29v27" fill={paint('box')} stroke="#855637" strokeWidth="2" />
              <path d="M0 343h740v137H0z" fill={paint('road')} />
              <path d="M0 343h740" stroke="#b6c6d0" strokeWidth="3" />
              <path d="M0 421h740" stroke="#e6edf0" strokeWidth="3" strokeDasharray="44 31" opacity=".75" />

              {/* Truck, chassis and wheels */}
              <g className="scene-truck">
                <ellipse cx="504" cy="343" rx="184" ry="15" fill="#14283d" opacity=".27" />

                <g className="scene-ramp">
                  <path d="M331 281h20l-66 45h-23Z" fill="#879ba9" stroke="#354b5e" strokeWidth="2.5" />
                  <path d="m278 316 14 0m2-10h13m2-10h13m2-10h13" stroke="#e0e8ed" strokeWidth="2" />
                </g>

                <path d="M327 156h227v134H327Z" rx="4" fill={paint('body')} stroke="#40576a" strokeWidth="3" />
                <path d="M329 164h223" stroke="#fff" strokeWidth="4" opacity=".85" />
                <path d="M343 174h45v104h-45Z" fill="#2b4053" />
                <path d="M350 182v87h30" fill="none" stroke="#6e8494" strokeWidth="2" />
                <path d="M395 236h158v8H395z" fill="#e77944" />
                <path d="M395 250h158" stroke="#a1b4c1" strokeWidth="1.5" />

                <path
                  d="M554 290v-95h46l35 35 35 12v53H554Z"
                  fill={paint('cab')}
                  stroke="#40576a"
                  strokeWidth="3"
                  strokeLinejoin="round"
                />
                <path d="M569 206h26l27 27h-53z" fill={paint('glass')} stroke="#2b4053" strokeWidth="2" />
                <path d="m572 209 24 0-16 21h-8z" fill="#e1f4ff" opacity=".4" />
                <path d="M568 240v44m6-37h12" stroke="#8e391e" strokeWidth="2" />
                <path d="M651 250h16v10h-16z" fill="#fff1c0" />
                <path d="M327 289h343v18H327z" fill="#293c4d" />
                <path d="M327 292h343" stroke="#61798b" strokeWidth="2" />

                <g fill="#182634" stroke="#718797" strokeWidth="3">
                  <circle cx="399" cy="319" r="23" />
                  <circle cx="621" cy="319" r="23" />
                </g>
                <g fill="#aebec9" stroke="#435b6d" strokeWidth="3">
                  <circle cx="399" cy="319" r="10" />
                  <circle cx="621" cy="319" r="10" />
                </g>
              </g>

              {/* Carton and trolley */}
              <g className="scene-cart">
                <path d="M192 310v-42h-9" fill="none" stroke="#263e52" strokeWidth="4" strokeLinecap="round" />
                <path d="M193 308h43v10h-43z" fill="#405d73" />
                <circle cx="201" cy="323" r="5" fill="#223344" />
                <circle cx="226" cy="323" r="5" fill="#223344" />

                <path d="m199 277 7-8h33l-7 8z" fill="#eac49c" stroke="#875b3c" strokeWidth="1.5" strokeLinejoin="round" />
                <path d="m232 277 7-8v30l-7 8z" fill="#a97146" stroke="#875b3c" strokeWidth="1.5" strokeLinejoin="round" />
                <path d="M199 277h33v30h-33z" fill={paint('box')} stroke="#875b3c" strokeWidth="1.5" />
                <path d="M212 277h8v13h-8z" fill="#f7dbb1" />
                <path d="M204 300h10" stroke="#875b3c" strokeWidth="1.5" />
              </g>
            </svg>
          </div>

          <div className="px-5 py-7 sm:p-9 lg:p-11">
            <h2
              id={`${id}-heading`}
              className='max-w-[14ch] font-["Barlow_Condensed"] text-[clamp(2.5rem,5vw,4rem)] font-bold leading-[0.98] tracking-tight text-[#102440]'
            >
              Packed. Loaded. On the road.
            </h2>

            <ol className="mt-6 divide-y divide-[var(--line)]">
              {steps.map(({ title, text, Icon }) => (
                <li
                  key={title}
                  className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-3 py-4 last:pb-0"
                >
                  <span className="grid size-10 place-items-center rounded-lg bg-[#fff0e5] text-[#963e1c]">
                    <Icon size={20} aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-bold text-[#102440]">{title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-[var(--slate)]">
                      {text}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}