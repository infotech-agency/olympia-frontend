import {
  Package,
  PackageCheck as ParcelCheck,
  MapPin as RoutePin,
} from "lucide-react";
import Image from "next/image";
import { Box, DoorOpen, Truck } from "lucide-react";
import { business, stages } from "../lib/business";
import {
  FloatingContacts,
  QuoteLink,
  SiteHeader,
} from "../components/Controls";
import Motion from "../components/Motion";

import Fleet from "../components/Fleet";
import GlobalMoves from "../components/GlobalMoves";
import LoadingScene from "../components/LoadingScene";
import GoogleReviews from "../components/GoogleReviews";
import InternationalProcess from "../components/InternationalProcess";
import { CmsServiceCards, LatestBlogs, GeneralFaq, HomeCall, HomeLocation, RecentMoves, Reviews } from "../components/olympia/ContentPages";
import { EnquiryForm } from "../components/olympia/Forms";
import { CmsFooter } from "../components/olympia/ui";
import MovingCallBanner from "../components/MovingCallBanner";

export default function Home() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: business.name,
    alternateName: business.listing,
    telephone: business.phone,
    description: business.description,
    hasMap: business.maps,
  };
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">
        <section className="hero" id="top" aria-labelledby="hero-heading">
          <svg
            className="global-routes"
            viewBox="0 0 800 360"
            aria-hidden="true"
          >
            <g fill="currentColor" opacity=".20">
              <path d="M35 82l48-39 80-16 85 31 10 23-54 20-29 39-40 9-20 48-25-20-20-47-40-24zM152 188l51 8 36 47-23 64-39 33-13-57-31-48zM271 30l43-13 36 21-29 39-45-10zM358 102l31-45 47-11 28 21 55-32 108 11 111 43 26 42-51 29-34-19-25 42-34-8-22 44-25-13-30-57-36 5-26-24-42 8-27-33zM371 143l72-5 41 34-8 43-46 63-27-25-17-53-27-19zM667 242l55-26 54 25 6 41-66 16-37-19z" />
            </g>
            <g
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeDasharray="5 7"
            >
              <path d="M555 159Q347 8 177 105M555 159Q454 58 399 94M555 159Q665 145 727 263M555 159Q600 91 684 111" />
            </g>
            <g fill="currentColor">
              <circle cx="555" cy="159" r="7" />
              <circle cx="177" cy="105" r="4" />
              <circle cx="399" cy="94" r="4" />
              <circle cx="727" cy="263" r="4" />
              <circle cx="684" cy="111" r="4" />
            </g>
          </svg>
          <div className="wrap hero-inner">
            <div className="hero-copy">
              <span className="hero-kicker">
                <Truck size={19} aria-hidden="true" /> Olympia Relocare · Since
                2010
              </span>
              {/* <h1 id="hero-heading">
                <span className="title-line">
                  <span>Moving lives.</span>
                </span>
                <span className="title-line accent">
                  <span>Connecting worlds.</span>
                </span>
              </h1> */}
              <h1 id="hero-heading">
  <span className="title-line">
    <span>From local to overseas. </span>
  </span>
  <span className="title-line accent">
    <span>We can move it.</span>
  </span>
</h1>
              <p>
                Seamless relocation across borders. Tell us where you’re moving
                and we’ll help you plan the next step.
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <QuoteLink className="button primary">
                  Get a Moving Quote
                </QuoteLink>
                <HomeCall />
              </div>
            </div>
            <div className="hero-visual">
              <div className="hero-photo">
                <Image
                  src="/international-port.webp"
                  alt="Illustration of a container ship and logistics truck at an Indian port"
                  fill
                  priority
                  sizes="(max-width: 720px) 100vw, 60vw"
                />
              </div>
              <div className="hero-ornaments" aria-hidden="true">
                <span className="hero-tile hero-tile-parcel">
                  <Package />
                </span>
                <span className="hero-tile hero-tile-truck">
                  <Truck />
                </span>
                <span className="hero-tile hero-tile-check">
                  <ParcelCheck />
                </span>
                <span className="hero-tile hero-tile-pin">
                  <RoutePin />
                </span>
              </div>
            </div>
          </div>
          <svg
            className="hero-route"
            viewBox="0 0 330 150"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M2 145H82Q102 145 102 125V78Q102 58 122 58H248Q268 58 268 38V19Q268 4 286 4H324"
              stroke="currentColor"
              strokeWidth="2"
              strokeDasharray="400"
            />
            <circle cx="324" cy="4" r="4" fill="currentColor" />
          </svg>
        </section>
        <EnquiryForm compact />
        <p className="wrap move-audience">
          Relocation enquiries welcome from bank employees, government officers
          and personnel of the Indian Air Force, BSF, CISF and ITBP.
        </p>
        <section
          className="wrap section services oc-home-services"
          id="services"
          tabIndex={-1}
          aria-labelledby="service-heading"
        >
          <h2 id="service-heading">What we help with.</h2>
          <CmsServiceCards />
        </section>
        <section
          className="journey section"
          id="journey"
          tabIndex={-1}
          aria-labelledby="journey-heading"
        >
          <div className="wrap">
            <h2 id="journey-heading">From doorstep to doorstep.</h2>
            <ol className="move-timeline">
              {stages.map((stage, index) => {
                const Icon = [Box, Truck, DoorOpen][index];
                return (
                  <li key={stage.title}>
                    <span className="timeline-track" aria-hidden="true" />
                    <span className="timeline-icon">
                      <Icon size={27} aria-hidden="true" />
                    </span>
                    <h3>{stage.title}</h3>
                    <p>{stage.text}</p>
                  </li>
                );
              })}
            </ol>
          </div>
        </section>
        <GlobalMoves />
        <Fleet />
        <LoadingScene />
        <MovingCallBanner/>
        <InternationalProcess />
        <section
          className="move-guide section"
          aria-labelledby="move-guide-title"
        >
          <div className="wrap">
            <h2 id="move-guide-title">Plan your move with Olympia.</h2>
            <p className="move-guide-intro">
              Every move has different packing, loading and access requirements.
              Share these details so we can discuss what your move needs.
            </p>
            <div className="move-guide-grid">
              <article>
                <Box aria-hidden="true" />
                <h3>Packing & protection</h3>
                <p>
                  Tell us about glassware, electronics and furniture that needs
                  wrapping. Share what’s already packed and what still needs
                  cartons.
                </p>
              </article>
              <article>
                <Truck aria-hidden="true" />
                <h3>Vehicle & loading access</h3>
                <p>
                  Send a rough inventory and mention narrow lanes, basement
                  clearances or stairs. These details help plan vehicle size and
                  handling equipment.
                </p>
              </article>
              <article>
                <DoorOpen aria-hidden="true" />
                <h3>Delivery & unloading</h3>
                <p>
                  Share the destination floor, service lift timing and where the
                  truck can stop. Label room-wise cartons so you can direct
                  boxes as they come in.
                </p>
              </article>
            </div>
            <QuoteLink className="button primary">Discuss Your Move</QuoteLink>
          </div>
        </section>
        <section
          className="wrap section location"
          id="location"
          tabIndex={-1}
          aria-labelledby="location-heading"
        >
          <HomeLocation />
        </section>

        <GoogleReviews />

        <section className="wrap section faq" aria-labelledby="faq-heading">
          <h2 id="faq-heading">Before you move.</h2>
          <GeneralFaq home />
        </section>
        <LatestBlogs />
        <RecentMoves featured />
        <Reviews featured />
        <div className="closing-quote" id="contact">
          <EnquiryForm id="final-quote" compact />
        </div>
      </main>
      <CmsFooter />
      <FloatingContacts />
      <Motion />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
        }}
      />
    </>
  );
}
