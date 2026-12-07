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
