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
