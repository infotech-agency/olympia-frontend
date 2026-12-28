import Script from 'next/script';

export default function GoogleReviews() {
  return (
    <section
      id="reviews"
      className="wrap section"
      aria-labelledby="reviews-heading"
    >
      <h2 id="reviews-heading">Customer Reviews</h2>

      <div id="shapo-widget-c7c1a3b097ed04e79981" />

      <a
        className="button outline"
        href="https://maps.app.goo.gl/b9CmuFAa6EXn72Lw9"
        target="_blank"
        rel="noopener noreferrer"
      >
        Read all reviews on Google Maps
      </a>

      <Script
        id="shapo-embed-js"
        src="https://cdn.shapo.io/js/embed.js"
        strategy="afterInteractive"
      />
    </section>
  );
}