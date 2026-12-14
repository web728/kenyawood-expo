# Kenya Wood International Expo — website

Next.js (App Router) + TypeScript + Tailwind CSS rebuild of kenyawoodexpo.com, on the company design system shared with NepalWood and BangladeshWood.

## Quick start

```bash
npm install
cp .env.example .env.local      # then fill in values (see below)
npm run db:local                # optional: throwaway MongoDB on 127.0.0.1:27027 (downloads MongoDB on first run)
npm run dev                     # http://localhost:3000
```

`npm run build && npm start` for a production build. `npm run typecheck` runs TypeScript.

## Where things live

| Path | What |
| --- | --- |
| `src/config/site.ts` | **Single source of truth** for dates, venue, edition, organisers, contacts, WhatsApp number, navigation. Change facts here only. |
| `src/data/` | Zones (exhibitor profile), benefits, visitor profile, FAQs, industry figures (with sources), gallery captions. |
| `src/app/<route>/page.tsx` + `_components/` | Each page and its private sections. |
| `src/components/` | Shared UI: `layout/`, `navigation/`, `footer/`, `ui/`, `forms/`, `gallery/`, `motion/`, `seo/`, `brand/`. |
| `src/lib/validation/schemas.ts` | Zod schemas shared by forms (browser) and the API (server). |
| `src/lib/database/` | MongoDB client, enquiry storage, delivery outbox. |
| `src/lib/security/` | reCAPTCHA verification, rate limiting, origin check. |
| `src/lib/email/`, `src/lib/integrations/sheets.ts` | Optional SMTP and Google Sheets deliveries. |
| `src/lib/seo/` | Per-page metadata helper and JSON-LD builders. |
| `public/images/gallery/<category>/` | Event photos. Drop new photos here and add captions to `src/data/gallery-captions.json`. |

## Images

`scripts/generate-image-manifest.mjs` runs automatically before `dev` and `build` (or `npm run images`). It scans `public/images` recursively (JPG, JPEG, PNG, WebP, AVIF), skips logos/icons/brand folders and tiny files, removes duplicates by content hash, reads dimensions, creates blur placeholders and writes `src/data/image-manifest.json`. Gallery categories come from the folder name; settings are in `src/config/gallery.config.json`.

The current photos were extracted from the official brochures and are small (about 350 px wide). Replace them with the original high-resolution photographs from the previous edition when available: keep the same file names (or add captions for new names) and the site picks them up on the next build.

## Forms and enquiries

Four forms post to `POST /api/enquiries/{exhibitor|visitor|brochure|contact}`:

1. Origin check, 16 KB body limit, per-IP rate limit (6 per 10 minutes per form).
2. Zod validation (same schema as the browser).
3. reCAPTCHA v2 token verified with Google **and** the MongoDB connection prepared in parallel. Hostname is checked against `RECAPTCHA_ALLOWED_HOSTNAMES`.
4. The enquiry is inserted into the `enquiries` collection. **Success is returned only after this insert.**
5. Email (team alert + confirmation) and the Google Sheets row are delivered after the response from an outbox stored on the same document, with retries and backoff (1 min → 24 h, 8 attempts).

Duplicate protection: each form attempt has a client-generated `submissionId` (unique index), so double clicks and network retries are stored once. Visitors are unique per email per edition; repeat registrations are appended to the existing record, not lost. Honeypot hits are stored with `spam: true` and receive no emails.

The API logs a JSON line per enquiry and returns a `Server-Timing` header (`captcha`, `db`, `total`) so response times can be monitored.

### Retry job

Schedule a call every 5–10 minutes (Vercel Cron, GitHub Actions, or `cron` + `curl`):

```bash
curl -H "Authorization: Bearer $CRON_SECRET" https://kenyawoodexpo.com/api/cron/deliveries
```

### Environment variables

See `.env.example`. Required for forms: `MONGODB_URI`, `NEXT_PUBLIC_RECAPTCHA_SITE_KEY`, `RECAPTCHA_SECRET_KEY`, `RECAPTCHA_ALLOWED_HOSTNAMES`. Optional: SMTP (`SMTP_*`, `MAIL_FROM`, `LEADS_NOTIFY_TO`), Google Sheets (`GOOGLE_SERVICE_ACCOUNT_BASE64`, `GOOGLE_SHEET_ID`), `CRON_SECRET`.

The reCAPTCHA secret is only read on the server and must never be given a `NEXT_PUBLIC_` prefix. Google's public test keys (in `.env.example`, commented) are for local development only.

Run `npm run db:indexes` once against production to create indexes up front (the app also creates them lazily).

### Google Sheets setup

1. Create a service account in Google Cloud, enable the Google Sheets API, create a JSON key.
2. Share the spreadsheet with the service account's `client_email` as Editor.
3. Create tabs named `Exhibitors`, `Visitors`, `Brochure`, `Contact`.
4. `GOOGLE_SERVICE_ACCOUNT_BASE64` = base64 of the whole JSON key file; `GOOGLE_SHEET_ID` = the ID from the sheet URL.

## SEO

- Per-page titles, descriptions, canonical URLs, Open Graph and Twitter cards via `pageMetadata()`.
- JSON-LD: Organization, WebSite and ExhibitionEvent (home), BreadcrumbList (all inner pages), FAQPage (`/faq`), ItemList (exhibitor profile), Place (venue). All values mirror visible content.
- `sitemap.xml`, `robots.txt` and `manifest.webmanifest` are generated from `src/app/sitemap.ts`, `robots.ts`, `manifest.ts`.
- Old WordPress URLs are permanently redirected (HTTP 308, which Google treats like 301) in `next.config.ts`. Spam URLs left by the compromised WordPress site (`/YYYY/MM/DD/slug`) answer **410 Gone**.

### Google Search Console after launch

1. Add a **Domain** property for `kenyawoodexpo.com` and verify it with the DNS TXT record (or set `GOOGLE_SITE_VERIFICATION` for the HTML-tag method on a URL-prefix property).
2. Submit `https://kenyawoodexpo.com/sitemap.xml` under *Sitemaps*.
3. Use *URL Inspection* on the homepage, `/why-exhibit`, `/exhibitor-profile`, `/downloads/event-brochure` and `/about-show`, then *Request indexing*.
4. Use *Removals* (temporary) for any spam URLs that still show in results; the 410 responses will remove them permanently.
5. Watch *Pages* (indexing errors), *Core Web Vitals*, *Enhancements* (Breadcrumbs, FAQ) and *Performance* (queries such as "kenya wood expo", "wood expo nairobi", "woodworking machinery exhibition kenya").

Sitelinks are chosen by Google automatically; a clear navigation, descriptive page titles and internal links (all in place) make them more likely but cannot force them.

## Deployment checklist

- [ ] Set production environment variables (real reCAPTCHA v2 Checkbox keys registered for the production domains).
- [ ] `npm run db:indexes` against the production database.
- [ ] Schedule `/api/cron/deliveries`.
- [ ] Confirm the open items in `src/config/site.ts` (edition number, show hours, WhatsApp number, 2027 entry terms).
- [ ] Deploy to a **new, clean host**. The old WordPress server was compromised; do not reuse it, and rotate any credentials it held.
- [ ] Submit the sitemap in Search Console.
