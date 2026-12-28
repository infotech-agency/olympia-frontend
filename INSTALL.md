# Olympia frontend integration

This project already includes the frontend integration for `Olympia_CMS_Service_Assignment.zip`.

1. Extract the ZIP and run `npm ci` in the `olympia` folder.
2. Copy `.env.local.example` to `.env.local`. Set `NEXT_PUBLIC_OLYMPIA_API_BASE` to your backend URL ending in `/api/v1`. For production, use the HTTPS API URL and set this before running the frontend build. Do not put database, SMTP or admin credentials in the frontend.
3. Set the backend's `CORS_ORIGINS` to include the frontend origin and keep your dashboard origin in the list. For example, `CORS_ORIGINS=http://localhost:3000,http://localhost:5173,https://your-website-domain.example`. Use the actual domains and omit path segments.
4. Start the CMS backend and run `npm run dev` in the frontend. Publish at least one service in the CMS before testing an enquiry. For a production static deployment, run `npm run build` and deploy `out/`. Configure your static host to resolve extensionless paths to their matching HTML files, for example `/services/domestic` to `/services/domestic.html`. If the host instead expects directory indexes, set `trailingSlash: true` in the existing Next config before building.
5. Test the full flow. Publish one Domestic and one International service, open both listings, open a service detail, submit an enquiry, confirm it in the dashboard, and look up the tracking ID using the same email or phone. Test mail separately through the backend's delivery status.

## Routes and API mapping

All endpoints below are relative to `NEXT_PUBLIC_OLYMPIA_API_BASE`. The public website uses the public API. The admin website keeps its existing API integration.

| Website route | CMS request |
| --- | --- |
| `/` | Services, latest blogs, general FAQs, testimonials (featured first), featured recent moves, site settings and enquiry submission |
| `/services` | Category links to Domestic and International |
| `/services/domestic` | `GET /public/services?type=domestic` |
| `/services/international` | `GET /public/services?type=international` |
| `/service?slug=household-relocation` | `GET /public/services/{slug}` and `GET /public/faqs?serviceSlug={slug}` |
| `/blog` | `GET /public/blogs` |
| `/article?slug=your-post` | `GET /public/blogs/{slug}` |
| `/faq` | `GET /public/faqs` |
| `/service-areas` | `GET /public/service-areas?type=domestic` and `?type=international` |
| `/recent-moves` | `GET /public/recent-moves` |
| `/testimonials` | `GET /public/testimonials` |
| `/about` | Static Olympia introduction and CMS contact links |
| `/quote`, `/contact` | Published service choices and `POST /public/enquiries` |
| `/track-order` | `POST /public/tracking` using tracking ID and either booking email or booking phone |
| Shared header, footer, contact links | `GET /public/site-settings` with original contact values as fallbacks |

Service detail uses the CMS headline, banner or card image fallback, formatted page content, ordered gallery, enquiry button, allowed move types and related FAQs. The quote link preselects the service and a move type where available. Blog detail renders CMS rich text or the existing plain-text body.

## Static hosting and SEO

Service and blog detail use fixed, exported pages with a slug query parameter. Published content is fetched in the visitor's browser. New CMS entries and edits appear on reload without a website rebuild. Title and description from the CMS update after load. Each exported detail page has generic initial HTML and metadata. Unique crawlable slug paths, initial per-slug metadata and social sharing previews would require server rendering or a CMS-triggered build strategy.

Built against the original project with its blue, white and orange theme, existing fonts, logos, images and homepage sections.
