import Image from "next/image";

// Logos public/clients/ me hain (download-client-logos.mjs se).
// Jis company ka naam pata ho, "Client" ki jagah likh dein.
const clients: { name: string; logo: string }[] = [
  ...[1, 2, 3, 4, 5, 6, 8, 9, 10, 11].map((n) => `c${n}.jpg`),
  ...[14, 15, 16].map((n) => `c${n}.png`),
  ...[17, 18, 19, 20, 21].map((n) => `c${n}.jpg`),
  "cadila.jpg", "sun.png", "tata.webp", "wipro.png", "gen.png",
].map((file, i) => ({ name: `Client ${i + 1}`, logo: `/clients/${file}` }));

const css = `
.our-clients-track {
  overflow: hidden;
  margin-top: 24px;
}
.our-clients ul {
  display: flex;
  width: max-content;
  margin: 0;
  padding: 0;
  list-style: none;
  animation: clients-marquee 60s linear infinite;
}
.our-clients-track:hover ul { animation-play-state: paused; }
.our-clients li {
  display: flex;
  flex: 0 0 auto;
  align-items: center;
  justify-content: center;
  width: 240px;
  height: 140px;
  margin-right: 20px;
  padding: 14px;
  background: #fff;
  border: 1px solid #e5e7eb;
  border-radius: 12px;
}
.our-clients img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}
@keyframes clients-marquee {
  to { transform: translateX(-50%); }
}
@media (max-width: 767px) {
  .our-clients li { width: 180px; height: 108px; margin-right: 12px; }
}
@media (prefers-reduced-motion: reduce) {
  .our-clients-track { overflow-x: auto; }
  .our-clients ul { animation: none; }
  .our-clients li[aria-hidden="true"] { display: none; }
}
`;

export default function OurClients() {
  return (
    <section className="wrap section our-clients" aria-labelledby="clients-heading">
      <style>{css}</style>
      <h2 id="clients-heading">Trusted by our clients.</h2>
      <div className="our-clients-track">
        <ul>
          {/* List do baar, taaki loop bina jhatke ke chale */}
          {[...clients, ...clients].map((client, index) => (
            <li
              key={index}
              aria-hidden={index >= clients.length ? true : undefined}
            >
              <Image src={client.logo} alt={client.name} width={240} height={140} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}