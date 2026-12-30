// // import type { ReactNode } from "react";
// // import { Truck } from "lucide-react";

// // // Fonts, sizes and buttons come from the original .hero styles.
// // // These rules only handle the video, overlay, layout and text contrast.
// // const css = `
// // .hero.hero-video {
// //   position: relative;
// //   isolation: isolate;
// //   overflow: hidden;
// //   display: flex;
// //   align-items: center;
// //   width: 100%;
// //   min-height: 640px;
// //   min-height: 85svh;
// //   background: #0b1f33 url("/international-port.webp") center / cover no-repeat;
// // }
// // .hero-video-media {
// //   position: absolute;
// //   inset: 0;
// //   width: 100%;
// //   height: 100%;
// //   object-fit: cover;
// //   z-index: -2;
// // }
// // .hero-video-overlay {
// //   position: absolute;
// //   inset: 0;
// //   z-index: -1;
// //   background: linear-gradient(90deg, rgba(5, 15, 30, .75), rgba(5, 15, 30, .35));
// // }
// // .hero.hero-video .hero-inner { grid-template-columns: minmax(0, 1fr); }
// // .hero.hero-video .hero-copy { max-width: 760px; }
// // .hero.hero-video :is(h1, p, .hero-kicker) { color: #fff; }

// // @media (prefers-reduced-motion: reduce) {
// //   .hero-video-media { display: none; }
// // }
// // `;

// // export function HeroVideo({ children }: { children: ReactNode }) {
// //   return (
// //     <section className="hero hero-video" id="top" aria-labelledby="hero-heading">
// //       <style>{css}</style>
// //       <video
// //         className="hero-video-media"
// //         autoPlay
// //         muted
// //         loop
// //         playsInline
// //         preload="metadata"
// //         poster="/international-port.webp"
// //         aria-hidden="true"
// //       >
// //         <source src="/videos/hero-video.mp4" type="video/mp4" />
// //       </video>
// //       <div className="hero-video-overlay" aria-hidden="true" />
// //       <div className="wrap hero-inner">
// //         <div className="hero-copy">
// //           <span style={{backgroundColor:"black"}} className="hero-kicker">
// //             <Truck size={19} aria-hidden="true" /> Olympia Relocare · Since 2010
// //           </span>
// //           <h1 id="hero-heading">
// //             <span className="title-line">
// //               <span>From local to overseas. </span>
// //             </span>
// //             <span className="title-line accent">
// //               <span>We can move it.</span>
// //             </span>
// //           </h1>
// //           <p>
// //             Seamless relocation across borders. Tell us where you’re moving and
// //             we’ll help you plan the next step.
// //           </p>
// //           <div className="flex flex-wrap items-center gap-4">{children}</div>
// //         </div>
// //       </div>
// //     </section>
// //   );
// // }

// import type { ReactNode } from "react";
// import { Truck } from "lucide-react";

// // Fonts, sizes and buttons come from the original .hero styles.
// // These rules only handle the video, overlay, layout and text contrast.
// const css = `
// .hero.hero-video {
//   position: relative;
//   isolation: isolate;
//   overflow: hidden;
//   display: flex;
//   align-items: center;
//   width: 100%;
//   min-height: 640px;
//   min-height: 85svh;
//   background: #0b1f33 url("/international-port.webp") center / cover no-repeat;
// }
// .hero-video-media {
//   position: absolute;
//   inset: 0;
//   width: 100%;
//   height: 100%;
//   object-fit: cover;
//   z-index: -2;
// }
// .hero-video-overlay {
//   position: absolute;
//   inset: 0;
//   z-index: -1;
//   background: linear-gradient(90deg, rgba(5, 15, 30, .75), rgba(5, 15, 30, .35));
// }
// .hero.hero-video .hero-inner { grid-template-columns: minmax(0, 1fr); }
// .hero.hero-video .hero-copy { max-width: 760px; }
// .hero.hero-video :is(h1, p, .hero-kicker) { color: #fff; }
// .hero.hero-video .title-line.accent > span {
//   display: inline-block;
//   background: linear-gradient(90deg, #ff7a2f, #ffab45);
//   -webkit-background-clip: text;
//   background-clip: text;
//   color: transparent;
// }

// @media (prefers-reduced-motion: reduce) {
//   .hero-video-media { display: none; }
// }
// `;

// export function HeroVideo({ children }: { children: ReactNode }) {
//   return (
//     <section className="hero hero-video" id="top" aria-labelledby="hero-heading">
//       <style>{css}</style>
//       <video
//         className="hero-video-media"
//         autoPlay
//         muted
//         loop
//         playsInline
//         preload="metadata"
//         poster="/international-port.webp"
//         aria-hidden="true"
//       >
//         <source src="/videos/hero-video.mp4" type="video/mp4" />
//       </video>
//       <div className="hero-video-overlay" aria-hidden="true" />
//       <div className="wrap hero-inner">
//         <div className="hero-copy">
//           <span style={{}} className="hero-kicker">
//             <Truck size={19} aria-hidden="true" /> Olympia Relocare · Since 2010
//           </span>
//           <h1 id="hero-heading">
//             <span className="title-line">
//               <span>From local to overseas. </span>
//             </span>
//             <span className="title-line accent">
//               <span>We can move it.</span>
//             </span>
//           </h1>
//           <p>
//             Seamless relocation across borders. Tell us where you’re moving and
//             we’ll help you plan the next step.
//           </p>
//           <div className="flex flex-wrap items-center gap-4">{children}</div>
//         </div>
//       </div>
//     </section>
//   );
// }

import type { ReactNode } from "react";
import { Truck } from "lucide-react";

// Fonts, sizes and buttons come from the original .hero styles.
// These rules only handle the video, overlay, layout and text contrast.
const css = `
.hero.hero-video {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  display: flex;
  align-items: center;
  width: 100%;
  min-height: 640px;
  min-height: 85svh;
  background: #0b1f33 url("/international-port.webp") center / cover no-repeat;
}
.hero-video-media {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  z-index: -2;
}
.hero-video-overlay {
  position: absolute;
  inset: 0;
  z-index: -1;
  background: linear-gradient(90deg, rgba(5, 15, 30, .75), rgba(5, 15, 30, .35));
}
.hero.hero-video .hero-inner { grid-template-columns: minmax(0, 1fr); }
.hero.hero-video .hero-copy { max-width: 760px; }
.hero.hero-video :is(h1, p, .hero-kicker) { color: #fff; }
.hero.hero-video .title-line.accent > span {
  display: inline-block;
  background: linear-gradient(90deg, #ff7a2f, #ffab45);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}
.hero.hero-video .hero-kicker {
  background: none;
  border: 0;
  box-shadow: none;
  padding-inline: 0;
  color: #fff;
}
.hero.hero-video .hero-kicker svg { color: #fff; }

@media (prefers-reduced-motion: reduce) {
  .hero-video-media { display: none; }
}
`;

export function HeroVideo({ children }: { children: ReactNode }) {
  return (
    <section className="hero hero-video" id="top" aria-labelledby="hero-heading">
      <style>{css}</style>
      <video
        className="hero-video-media"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        poster="/international-port.webp"
        aria-hidden="true"
      >
        <source src="/videos/hero-video.mp4" type="video/mp4" />
      </video>
      <div className="hero-video-overlay" aria-hidden="true" />
      <div className="wrap hero-inner">
        <div className="hero-copy">
          <span className="hero-kicker">
            <Truck size={19} aria-hidden="true" /> Olympia Relocare · Since 2010
          </span>
          <h1 id="hero-heading">
            <span className="title-line">
              <span>From local to overseas. </span>
            </span>
            <span className="title-line accent">
              <span>We can move it.</span>
            </span>
          </h1>
          <p>
            Seamless relocation across borders. Tell us where you’re moving and
            we’ll help you plan the next step.
          </p>
          <div className="flex flex-wrap items-center gap-4">{children}</div>
        </div>
      </div>
    </section>
  );
}