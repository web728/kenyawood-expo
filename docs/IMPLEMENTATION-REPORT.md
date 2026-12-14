# Kenya Wood International Expo — implementation report

Phase 15 report for the Next.js rebuild of kenyawoodexpo.com. Written 7 December 2026, updated 8 December 2026 after a second review pass.

Setup, environment variables, the form pipeline, Search Console steps and the deployment checklist are in [`README.md`](../README.md). This report covers what was found, what was decided, what was built, and exactly what was and was not tested.

---

## 1. Summary

- A new Next.js 16 (App Router) + TypeScript + Tailwind CSS 4 site has been built in `kenya-wood-expo/`. It has 16 pages plus 6 exhibitor-zone pages, 4 working enquiry forms backed by MongoDB, reCAPTCHA v2 Checkbox, and a retrying email/Sheets outbox.
- The site follows the company structure used by BangladeshWood and NepalWood but keeps KenyaWood's own logo, colours, photographs and copy.
- **The production build passes, and so do the typecheck, all route/SEO checks and all 16 API tests.** These were run on a local machine against a local database. Lighthouse, real devices, Google Sheets and live reCAPTCHA keys were **not** tested (section 9).
- **Two security problems in the source material need action before launch** (section 2.2).
- Seven facts still need organiser confirmation (section 10). They are flagged in `src/config/site.ts`, and the site's wording does not overstate them.

---

## 2. Source audit

### 2.1 Inputs received

| Input | What it contained | Use |
| --- | --- | --- |
| `kenyawoodexpo.com.zip` (1.44 GB) | Full WordPress install: themes, plugins, uploads, `.htaccess`, `robots.txt`, older brochure `3rd-KENYA-WOOD-BROCHURE.pdf` | Only media, robots and `.htaccess` were extracted, to `_source/kenya-uploads/`. No PHP from the archive was run. |
| `Bangladesh-Wood-Expo-2026.zip` (141 MB) | A Next.js project, not WordPress | Read-only reference for structure and the forms/data pattern, extracted to `_source/bangladesh/`. Not modified. |
| `4th KENYA WOOD BROCHURE 2027.pdf` | Official 2027 brochure | Primary source for dates, venue, organisers, zones, profiles and contacts. Photographs and logos were extracted from it. |
| NepalWood ZIP | **Not provided** | NepalWood was reviewed from its live site (nepalwood.com.np) only. |

The original ZIP files and the Bangladesh project were left untouched.

### 2.2 Security findings — action required

1. **The KenyaWood WordPress site is compromised.** The archive contains backdoor files, malicious plugins and injected spam posts on date-style URLs (`/YYYY/MM/DD/slug`).
   - The new site answers those URLs with **410 Gone** so Google drops them.
   - **Do not reuse the old server or its database.** Rotate every credential it held: hosting, FTP/SFTP, database, WordPress admin accounts and any API keys or SMTP passwords configured in WordPress.
2. **The BangladeshWood `.env.example` contains live secrets**: a MongoDB Atlas connection string with its password, and a base64-encoded Google service-account key.
   - An example file is normally committed and shared, so treat both as exposed.
   - **Rotate the MongoDB user's password and delete or replace the service-account key** in Google Cloud.
   - None of these values were copied into the Kenya project. A search of the project for them found nothing.

### 2.3 Content conflicts and how they were resolved

| Issue | Decision |
| --- | --- |
| **Edition number.** The logo and brochure cover say "4th"; the brochure body says "3rd"; directory listings disagree (2nd, 3rd or 4th). | "4th edition" is used, following the current logo and cover. It is flagged `editionConfirmed: false`. |
| **WordPress gallery photos** came from an Indian trade fair or stock libraries, and the live site showed BangladeshWood photos. | All non-Kenya images removed. **17 genuine KenyaWood photos were extracted from the brochures** and captioned. |
| Those extracted photos are **small (about 350 px wide)**. | Shown in framed panels at sizes they can carry, never as full-bleed backgrounds; the tree-ring brand artwork carries the dark backgrounds instead. Replace them with the original photographs when available; the image manifest picks them up on the next build. |
| The brochure makes a broad market-size claim with no source. | Excluded. The only market figures are World Bank figures, published with source and year and labelled "not expo statistics". No "largest"-type superlatives. |
| Visitor numbers, exhibitor numbers and floor area | None are published, because no verified figure exists. The brochure's "visitors from over 7 countries" appears only as an objective. |
| 2026 information on the old site | Shown only as "previous edition" context (11–13 June 2026, Sarit Expo Centre, free visitor entry), sourced to Citizen Digital, 3 June 2026. |
| Organiser logos exist only on black backgrounds in the brochure. | Converted to transparent "reverse" logos for dark backgrounds. The ETSIPL logo has no light version yet (section 10). |

---

## 3. Design system

**Carried over from the company pattern (NepalWood primary, BangladeshWood secondary):**
- Announcement ticker and a sticky header: grouped dropdown navigation (About / Exhibit / Visit / Media / Contact), a primary "Book a stand" button and a slide-in mobile menu.
- Hero with dates, venue, countdown and both main calls to action.
- Product-zone cards leading to zone pages; "Why exhibit" / "Why visit" benefit grids; exhibitor and visitor profiles.
- Categorised gallery with lightbox; organiser and partner band; FAQ; closing call-to-action band; floating WhatsApp button.
- Backend pattern matching BangladeshWood: MongoDB, reCAPTCHA v2, Google Sheets via service account, SMTP email. Delivery was re-implemented as a durable in-document outbox, so an enquiry can never be lost to an email or Sheets failure.

**KenyaWood-specific, so the sites do not look identical:**
- KenyaWood logo; a palette drawn from it (wood ochre and amber on charcoal and warm sand); tree-ring artwork as the recurring motif.
- Type pairing: Bricolage Grotesque headings, Inter body text, Instrument Serif italic accents.
- All copy written from the Kenya brochure and sources: the Kenya Buildcon co-location, KNCCI support, Sarit Expo Centre and Westlands directions, and Kenya eTA travel guidance.

**Motion:** Motion's LazyMotion with reusable reveal, stagger, image-reveal and hover components. Respects `prefers-reduced-motion` and animates only transform and opacity.

---

## 4. Content and URL mapping

| Old WordPress URL | New page |
| --- | --- |
| `/`, `/home` | `/` |
| `/about` | `/about-show` |
| `/organizers`, `/organisers` | `/about-organizers` |
| `/exhibitors-information` | `/why-exhibit` |
| `/visitors-information` | `/why-visit` |
| `/exhibitors-registration`, `/book-a-stand` | `/exhibitor-registration` |
| `/register` | `/visitor-registration` |
| `/download-brochure`, `/brochure`, `/downloads`, `/3rd-KENYA-WOOD-BROCHURE.pdf` | `/downloads/event-brochure` |
| `/contact-us` | `/contact` |
| `/sitemap_index.xml`, `/page-sitemap.xml` | `/sitemap.xml` |
| `/YYYY/MM/DD/slug` (spam) | 410 Gone |

**New pages** that existed only as brochure content before:
- `/exhibitor-profile` and six zone pages:
  - `/exhibitor-profile/woodworking-machinery`
  - `…/panels-plywood-laminates`
  - `…/timber-raw-materials`
  - `…/adhesives-finishing-coatings`
  - `…/hardware-fittings-tools`
  - `…/wood-products-interiors`
- `/visitor-profile`, `/venue`, `/gallery`, `/faq`, `/privacy-policy`, and `/calendar.ics` (add-to-calendar).

All event facts live in one file, `src/config/site.ts`; every page reads from it.

---

## 5. What was built

- **Pages:** each page has its own `_components/` folder. Shared UI lives in `src/components/{layout,navigation,footer,ui,forms,gallery,motion,seo,brand}`.
- **Images:** a build-time manifest generator scans `public/images`, removes duplicates, reads dimensions, makes blur placeholders and assigns gallery categories from folder names. The gallery has filters, Load more (12 at a time) and a keyboard-accessible lightbox.
- **Forms:** exhibitor (stand enquiry), visitor registration, brochure request and contact.
  - The same Zod schemas validate in the browser and on the server.
  - reCAPTCHA v2 Checkbox, verified on the server with a hostname allowlist; the secret is used on the server only.
  - Spam and abuse protection: honeypot, origin check, rate limit and body-size limit.
  - Duplicate-safe submission IDs; one visitor registration per email per edition.
  - **Success is returned only after the enquiry is stored in MongoDB.** Team alert, confirmation email and Sheets row then go through a retrying outbox (8 attempts, 1 minute up to 24 hours) plus a cron endpoint.
- **SEO:**
  - Per-page titles, descriptions, canonical URLs and Open Graph images.
  - JSON-LD: Organization, WebSite, ExhibitionEvent, BreadcrumbList, FAQPage, ItemList and Place, all matching visible content.
  - `sitemap.xml` (including gallery images), `robots.txt`, web manifest, permanent redirects, and 410 for spam URLs.
- **Answer engines and AI search (AEO/GEO):** answer-first openings on key pages, a 12-question FAQ, clear entity facts (organisers, venue, dates, co-located show), and cited external figures. `llms.txt` was not added, since Google does not use it.
- **Security headers:** HSTS, nosniff, frame-options, referrer-policy and permissions-policy; `X-Robots-Tag: noindex` on the API.

---

## 6. Keyword and intent map

Search volumes were **not** measured. No keyword-tool data was available, so confirm them in Google Keyword Planner or Search Console after launch.

| Page | Main intent / queries targeted |
| --- | --- |
| `/` | kenya wood expo, kenya wood international expo 2027, wood expo nairobi |
| `/about-show` | what the expo is, dates, venue, co-located Kenya Buildcon |
| `/why-exhibit`, `/exhibitor-registration` | exhibit at a wood or woodworking exhibition in Kenya, book a stand |
| `/exhibitor-profile` + zone pages | woodworking machinery exhibition Kenya; panels, plywood and laminates; timber; wood adhesives, finishes and coatings; furniture hardware and fittings; wood flooring, doors and interiors |
| `/why-visit`, `/visitor-profile`, `/visitor-registration` | visit or register for the wood expo in Nairobi 2027, who should attend |
| `/venue` | Sarit Expo Centre Nairobi, directions, travel and eTA |
| `/downloads/event-brochure` | kenya wood expo brochure PDF |
| `/faq` | direct questions (when, where, cost, how to book) for answer engines |
| `/about-organizers` | Futurex Trade Fair, ETSIPL, KNCCI support |

**Sitelinks:** Google picks sitelinks itself and they cannot be forced. The navigation, descriptive titles, breadcrumbs and internal links are set up so the likely candidates are clear: Exhibitor Profile, Event Brochure, About the Expo, Why Exhibit and Book a Stand.

**Competitor context:** Afriwood Kenya is a separate wood and furniture-production show in Nairobi; its 2026 edition was listed for July 2026 at KICC. KenyaWood's differentiators are expressed only through verifiable facts: June dates, Sarit Expo Centre, co-location with Kenya Buildcon, and the six-zone exhibitor profile. No comparative claims are made on the site.

---

## 7. Performance

Measured on the production build served locally, in a 375 px mobile viewport, in a Chromium-based browser. Figures are compressed transfer sizes.

| Page | JS | CSS | Fonts | HTML | Server response |
| --- | --- | --- | --- | --- | --- |
| `/` | 186 KB | 11 KB | 103 KB | 40 KB | 12 ms |
| `/gallery` | 188 KB | 11 KB | 103 KB | 18 KB | 20 ms |
| `/faq` | 186 KB | 11 KB | 103 KB | 16 KB | 13 ms |
| `/exhibitor-registration` | 238 KB | 11 KB | 103 KB | 14 KB | 18 ms |

- Every page (and `calendar.ics`) is statically pre-rendered; only the two API routes and the legacy-URL handler run on request.
- Pages are Server Components by default; only the menus, countdown, gallery and forms load JavaScript in the browser.
- Images go through `next/image` (AVIF/WebP), lazy-loaded with blur placeholders and fixed aspect ratios to prevent layout shift.
- reCAPTCHA loads only when the form scrolls near the viewport.
- Fonts use `next/font`, self-hosted.
- The three preloaded font files total about 103 KB (47 + 40 + 15 KB). The smallest is the single-style Instrument Serif accent; dropping it would save about 15 KB if needed.

**Form response time** (10 contact submissions on this build): median 127 ms, maximum 334 ms. About 90–200 ms of that is Google's reCAPTCHA check, which runs in parallel with the database connection. With a hosted MongoDB Atlas cluster, add the network round-trip to the database. The ~2 s target is very likely met, but production timing has not been measured. Each response carries a `Server-Timing` header for monitoring.

---

## 8. Fixes made during QA

- **Mobile header:** "Register to visit" pushed the menu button off-screen on phones. It is now hidden below `md`.
- **Overlays:** the mobile menu and gallery lightbox were clipped to the header's height, because the sticky header's backdrop blur becomes the containing block for fixed elements. Both now render at the end of `<body>`.
- **Error focus:** an invalid form submit sent focus to the consent box at the bottom of the form. It now focuses the first invalid field in page order and centres it below the sticky header.
- **Gallery labels:** each photo button was announced three times (alt text, caption, then "Open photo"). It now has a single clear label.
- **Brochure page:** the tilted cover caused 1 px of horizontal scroll on phones. The tilt now applies from tablet width up.
- **reCAPTCHA test key:** the local test site key was mistyped. It was corrected to Google's published v2 test key, in `.env.example` too.
- **Footer email addresses:** they now wrap cleanly.
- **Metadata length:** several page titles and meta descriptions were shortened to fit search result limits.

Second review pass (8 December 2026):

- **Partner logos:** all organiser and supporter logos now sit on one shared dark plate (`components/brand/LogoPlate.tsx`). ETSIPL only exists as a white-on-dark logo and previously appeared as a lone black block; KNCCI sits on a white chip inside the plate.
- **Closing call-to-action band:** the tree-ring artwork now fades out instead of ending in a hard edge against the footer.
- **Footer:** extra bottom space so the floating WhatsApp button never covers the Privacy policy and Contact links.
- **Data wording:** the home heading "Kenya leads East African furniture production" and a "Why exhibit" benefit stated 2013 World Bank data in the present tense. Both now say what the data is and when it is from.
- **About page:** the photo column is sticky on desktop and has two more previous-edition photos, so it no longer leaves a large empty area next to the text.
- **Zone pages:** the "Who sources from this zone" panel is sticky on desktop and has Book a stand / Brochure buttons. Booking pre-selects the zone.
- **Home countdown:** the header now reads "Opens in" with "Add to calendar" on one line at phone width.
- **reCAPTCHA prompt:** submitting without ticking the box now scrolls the widget into view as well as showing the message.
- **API hardening:** a JSON body that is not an object (`null`, an array or a number) now returns 400 instead of an unhandled server error, and oversized bodies are rejected from the `Content-Length` header before being read.
- **Install:** `mongodb-memory-server` no longer downloads a MongoDB binary on every `npm install`; it downloads only when `npm run db:local` is first used.

---

## 9. Testing — what was and was not done

### Tested and passing

- `npm run typecheck`: no errors. `npm run build`: succeeds, 30 static pages generated.
- **Routes (production build):**
  - All 16 pages and 6 zone pages return 200 with exactly one H1, a canonical URL and the expected JSON-LD.
  - `sitemap.xml`, `robots.txt`, the manifest, `calendar.ics`, the icons and the brochure PDF are all served.
  - Seven legacy URLs redirect to the right pages; a WordPress spam URL returns 410; unknown URLs return a styled 404.
- **API (16/16 passing, production build, local MongoDB):**
  - A valid submission is stored for each of the 4 forms; the brochure form returns its download link.
  - A double submit is stored once; a repeat visitor registration is recorded as "already registered".
  - Missing reCAPTCHA token → 400. Invalid fields → 422 with field errors. Tampered option value → 422.
  - Cross-origin request → 403. Unknown form → 404.
  - A honeypot hit is stored as spam and gets no emails.
  - Rate limit → 429 after 6 submissions per IP.
  - Median response 127 ms on the first build and 122 ms after the second review pass.
- **Malformed requests (6/6 passing):** `null`, array and number bodies, broken JSON → 400; a body without form values → 422; an oversized body → 413.
- **Durability:**
  - With the mail server down, the enquiry was still stored and the user saw success. The emails were queued for retry and delivered after the mail server came back and the cron endpoint ran.
  - The cron endpoint rejects calls without the secret. Records and indexes were checked directly in MongoDB.
  - Email was tested against a local test SMTP server only.
- **Browser** (Chromium viewport emulation at 375, 768 and 1280 px):
  - 18 routes × 3 widths checked for horizontal overflow; one 1 px case was found and fixed.
  - Mobile menu works.
  - Gallery: filters, Load more (12 → 17), lightbox open, next photo by arrow key, close with Escape, and focus returned to the photo.
  - The exhibitor form pre-selects the zone from `?zone=`, renders the reCAPTCHA widget (Google test key), shows field errors on an empty submit, and focuses the first invalid field.
  - Tablet layouts of the home and exhibitor-profile pages.

### Not tested

- **Ticking the reCAPTCHA checkbox and completing a submission in a browser.** CAPTCHAs are not completed by automation. The server side was tested by calling the API with Google's test secret, which accepts any token. **Someone should do one full submission by hand** on staging with the real keys.
- **Rejection of invalid or expired tokens by Google with real keys.** Not possible with the test secret; the error handling exists but has not been exercised against live responses.
- **Google Sheets delivery**: no service-account credentials were available.
- **A real SMTP provider** (deliverability, SPF/DKIM).
- **Lighthouse and Core Web Vitals.** Lighthouse was not installed, and paint metrics could not be measured in the hidden browser pane. Run Lighthouse or PageSpeed Insights on the deployed URL.
- **Real phones and tablets, Safari/iOS and Firefox.** Only Chromium viewport emulation was used.
- **Screen readers.** Only accessibility-tree checks were done.
- **Production hosting, MongoDB Atlas and scheduled cron.**
- **Search Console and indexing.** Nothing has been submitted; the site is **not** indexed yet.

---

## 10. Items to confirm with the organisers

All of these are marked in `src/config/site.ts` or noted on the page that uses them.

1. **Edition number**: 4th or 3rd (`editionConfirmed: false`).
2. **Show opening hours**: not published; the site says they will be announced.
3. **WhatsApp number** for the floating chat button (currently the Futurex line).
4. **2027 visitor entry terms**: the site says registration on the website is free, 2027 terms are to be confirmed, and entry was free in 2026.
5. **ETSIPL**: a logo version for light backgrounds, and its website URL (currently none).
6. **NepalWood sister-expo link** on the organisers page: assumed to be part of the same Futurex network; please confirm. BangladeshWood is confirmed from its own source.
7. **Privacy policy**: written to cover reCAPTCHA and Kenya's Data Protection Act 2019, but it needs legal review.

Also, ideally: the original high-resolution photographs from the previous edition, to replace the brochure extracts.

---

## 11. Before launch

1. Rotate the exposed credentials (section 2.2).
2. Register **reCAPTCHA v2 Checkbox** keys for `kenyawoodexpo.com` and `www.kenyawoodexpo.com`. Set `NEXT_PUBLIC_RECAPTCHA_SITE_KEY`, `RECAPTCHA_SECRET_KEY` (server only) and `RECAPTCHA_ALLOWED_HOSTNAMES`.
3. Set `MONGODB_URI` and `MONGODB_DB`, run `npm run db:indexes`, and optionally configure SMTP, Sheets and `CRON_SECRET`.
4. **Build without the local `.env.local`**, so canonical URLs use `https://kenyawoodexpo.com`; that is the default when `NEXT_PUBLIC_SITE_URL` is unset.
5. Deploy to a clean host and schedule `/api/cron/deliveries` every 5–10 minutes.
6. Make one real test submission per form, then check the database, team inbox, confirmation email and Sheet.
7. Follow the Search Console steps in the README: verify the domain, submit the sitemap, inspect the key URLs, and request removal of any remaining spam URLs.
8. Run PageSpeed Insights on the live site.
