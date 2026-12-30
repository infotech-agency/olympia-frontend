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
import { HeroVideo } from "../components/HeroVideo";
import { TransparentHeader } from "../components/TransparentHeader";
import OurClients from "../components/OurClients";
import WelcomeSound from "../components/WelcomeSound";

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
<WelcomeSound/>
      <main id="main">
       <HeroVideo>
  <QuoteLink className="button primary">Get a Moving Quote</QuoteLink>
  <HomeCall />
</HeroVideo>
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
        <OurClients/>
        <GlobalMoves />
        {/* <Fleet /> */}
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
