// Project root se chalayein: node download-client-logos.mjs
import { mkdir, writeFile } from "node:fs/promises";

const base = "https://cosmicrelocate.in/assets/img/";
const files = [
  ...[1, 2, 3, 4, 5, 6, 8, 9, 10, 11].map((n) => `partner/c${n}.jpg`),
  ...[14, 15, 16].map((n) => `partner/c${n}.png`),
  ...[17, 18, 19, 20, 21].map((n) => `partner/c${n}.jpg`),
  "cadila.jpg", "sun.png", "tata.webp", "wipro.png", "gen.png",
];

await mkdir("public/clients", { recursive: true });
for (const file of files) {
  const res = await fetch(base + file);
  if (!res.ok) {
    console.log("Failed:", file, res.status);
    continue;
  }
  const name = file.split("/").pop();
  await writeFile(`public/clients/${name}`, Buffer.from(await res.arrayBuffer()));
  console.log("Saved:", name);
}
