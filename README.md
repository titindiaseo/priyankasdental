# Priyanka's Dental Clinic – Website (Node.js)

Website for **Dr. Priyanka Parmar**, dentist in Thane (14+ years of experience).

## Run it
```
npm install
npm start
```
Open http://localhost:3000

## View appointment requests
Start the server with an admin key, then open `/admin/appointments?key=YOUR_KEY`.

PowerShell:
```
$env:ADMIN_KEY="choose-a-secret"; npm start
```
Bookings are saved in `data/appointments.json`.

## Where to edit
| What | File |
|------|------|
| Text, sections | `public/index.html` |
| Colours (blue `--primary: #3267FF`, navy `--navy: #000A2D`) | top of `public/css/style.css` |
| Phone / WhatsApp number | top of `public/js/main.js` (`CLINIC_WHATSAPP`) |
| Doctor photo | save as `public/images/dr-priyanka.jpg` |
| Server, booking API | `server.js` |

## Deploy on Vercel
The repo is ready for Vercel (`vercel.json` + `api/index.js`):
- The website in `public/` is served as static files.
- `/api/*` and `/admin/*` run `server.js` as a serverless function.

In Vercel: **Add New → Project → import this GitHub repo**, keep **Framework Preset = Other**,
leave the build command empty, then add the environment variable `ADMIN_KEY`.

> **Note:** Vercel has no permanent disk. Bookings are kept in `/tmp`, which is temporary,
> so they can disappear. Every booking also offers WhatsApp, and for permanent storage
> connect a database (for example Vercel Postgres / Neon or Supabase).
