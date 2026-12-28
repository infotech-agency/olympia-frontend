# Olympia Relocare frontend

Next.js App Router website for the Olympia CMS. Use Node.js 20 or newer.

1. Run `npm ci`.
2. Copy `.env.local.example` to `.env.local` and set `NEXT_PUBLIC_OLYMPIA_API_BASE` to the CMS API base ending in `/api/v1`.
3. Set backend `CORS_ORIGINS` to allow the website origin. Keep the dashboard origin in the list.
4. Run `npm run dev` and open http://localhost:3000.
5. Run `npm run build` to generate the static website in `out/`.

The homepage shows up to six published services, three latest published articles and three published testimonials, with featured testimonials first. Existing Google Reviews and International Process sections are included. Quote forms create enquiries in the CMS. Track Order uses the booking contact and tracking ID.

See `INSTALL.md` for endpoint mapping, static hosting setup and the live smoke test.
