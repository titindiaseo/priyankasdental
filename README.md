<<<<<<< HEAD
# Dentaleze Dental Clinic — Website + Admin Panel

Next.js 15 (App Router) · TypeScript · Tailwind CSS · Google Sheets (no database) · GA4 + Search Console

## 1. Run it locally

```bash
npm install
cp .env.example .env.local     # fill in at least ADMIN_EMAIL, ADMIN_PASSWORD, AUTH_SECRET
npm run dev                    # http://localhost:3000   ·   admin: http://localhost:3000/admin
```

Without the Google Sheets variables, development mode saves leads to `.data/leads.json` so you can try everything.

## 2. Fill in the clinic's real details (important for local SEO)

Open **`src/lib/site.ts`** and replace every line marked `// TODO` — address, phone, WhatsApp, email,
hours, Google Maps links, Dr. Priyanka's qualifications/experience and the domain.
These feed the header, footer, contact page, Schema.org markup, sitemap and `llms.txt`.
Keep name/address/phone **exactly** the same as the Google Business Profile.

Also review:
- `src/data/services.ts` — treatment pages (content, durations, 12 FAQs each)
- `src/data/faqs.ts` — 12 FAQs each for Home, About, Services, Book, Contact, Privacy
- About-page bio and the "languages spoken" FAQ on the contact page — have Dr. Priyanka confirm them
- Privacy policy — have it checked against India's DPDP Act 2023 before launch

Rule: every page has 12 FAQs (6 left / 6 right). The FAQ component throws an error at build time if a page has more or fewer. Never copy a question onto two pages.

## 3. Google Sheets lead storage (≈10 minutes)

1. Create a Google Sheet, rename the first tab to **`Leads`**. Copy the ID from its URL (`/d/<ID>/edit`) → `GOOGLE_SHEET_ID`.
2. In Google Cloud Console: create a project → enable **Google Sheets API**, **Google Analytics Data API** and **Google Search Console API**.
3. IAM → Service Accounts → create one → Keys → Add key → JSON. From the JSON copy
   `client_email` → `GOOGLE_SERVICE_ACCOUNT_EMAIL` and `private_key` → `GOOGLE_PRIVATE_KEY` (keep the `\n`s, wrap in quotes).
4. **Share the Sheet with the service-account email as Editor.**

The header row is created automatically on the first submission. Staff can also open the sheet directly.

## 4. Admin panel (`/admin`)

- Login with `ADMIN_EMAIL` / `ADMIN_PASSWORD`. Sessions last 8 hours. Generate `AUTH_SECRET` with `openssl rand -base64 32`.
- **Dashboard:** new/today/7-day/30-day leads, conversion rate, leads-over-time chart, pipeline, top treatments, lead sources, converting pages.
- **Leads:** search, filter by status/type, change status (New → Contacted → Booked → Completed → Lost), notes, call/WhatsApp/email buttons, CSV export.
- **Appointments:** requests grouped by preferred date.
- **Website Performance:** GA4 traffic + Search Console queries (needs step 5).

## 5. Analytics & Search Console

- `NEXT_PUBLIC_GA_ID` = GA4 Measurement ID (adds tracking + a `generate_lead` event on form submit).
- `GA4_PROPERTY_ID` = numeric property ID; add the service-account email in GA4 → Property access management (Viewer).
- `GSC_SITE_URL` = `sc-domain:yourdomain.com` (domain property) or `https://www.yourdomain.com/`; add the service-account email under Search Console → Users and permissions.
- Submit `https://yourdomain.com/sitemap.xml` in Search Console.

## 6. Email alerts

Set `SMTP_HOST/PORT/USER/PASS` (for Gmail use an App Password) and optionally `LEAD_NOTIFY_EMAIL`. Without SMTP, leads are still saved.

## 7. Deploy to Vercel

Push to GitHub → import in Vercel → add all variables from `.env.example` → deploy → add your domain.

## SEO / GEO / AEO built in

- One `<h1>` per page, unique titles/descriptions, canonical URLs, Open Graph/Twitter cards
- JSON-LD: `Dentist`/`MedicalClinic` (address, hours, geo), `Person` (Dr. Priyanka), `MedicalWebPage`, `MedicalProcedure`, `FAQPage`, `BreadcrumbList`, `WebSite`, `ItemList`
- Answer-first "What is…?" blocks on every treatment page; question-style headings
- `sitemap.xml`, `robots.txt` (admin + API blocked), `/llms.txt` for AI assistants
- Self-hosted fonts (no layout shift), optimised images, static generation, security headers
- Lead attribution: UTM tags, referrer and landing page are captured with every form

Add real patient reviews to your Google Business Profile; no review markup was added because the site has no genuine reviews yet.

## Project structure

```
src/
  app/(site)/          public pages (home, about, services, services/[slug], book-appointment, contact, privacy-policy)
  app/admin/           login + panel (dashboard, leads, appointments, analytics)
  app/api/             leads submit, admin login/logout/update/export
  app/sitemap.ts, robots.ts, llms.txt/
  components/          UI, forms, FAQ, CTA, admin components
  data/                services + FAQs (edit content here)
  lib/                 site config, schema, Sheets storage, auth, analytics, mailer
```
=======
# Priyanka's Dental Clinic – Website (Node.js)

Website for **Dr. Priyanka Parmar**, dentist in Thane (14+ years of experience).

## Run it
```
npm install
npm start
```
Open http://localhost:3000

## Where to edit
| What | File |
|------|------|
| Text, sections | `public/index.html` |
| Colours (blue `--primary: #3267FF`, navy `--navy: #000A2D`) | top of `public/css/style.css` |
| Phone / WhatsApp number | top of `public/js/main.js` (`CLINIC_WHATSAPP`) |
| Doctor photo | save as `public/images/dr-priyanka.jpg` |
| Local Node.js server | `server.js` |

## Deploy on Vercel
The site is static on Vercel: `vercel.json` serves the `public/` folder.

In Vercel: **Add New → Project → import this GitHub repo**, keep **Framework Preset = Other**,
and leave the Build Command and Output Directory empty (`vercel.json` sets them). Then deploy.
>>>>>>> 6eafdf33d5fbbe6691f6c6732299afa37c8da871
