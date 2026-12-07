// Priyanka's Dental Clinic – Node.js (Express) server
// Serves the website from /public and saves appointment requests to data/appointments.json

const express = require('express');
const path = require('path');
const fs = require('fs/promises');

const app = express();
const PORT = process.env.PORT || 3000;
// Set ADMIN_KEY to view bookings at /admin/appointments?key=YOUR_KEY
const ADMIN_KEY = process.env.ADMIN_KEY || '';
// On Vercel the project folder is read-only, so only /tmp can be written.
// /tmp is temporary there: connect a database for permanent storage.
const DATA_FILE = process.env.VERCEL
  ? path.join('/tmp', 'appointments.json')
  : path.join(__dirname, 'data', 'appointments.json');

const SERVICES = [
  'Dental Check-up & Cleaning', 'Root Canal Treatment', 'Dental Implants',
  'Braces & Aligners', 'Teeth Whitening', 'Crowns & Bridges',
  'Kids Dentistry', 'Smile Makeover'
];

app.use(express.json({ limit: '10kb' }));
app.use(express.static(path.join(__dirname, 'public')));

async function readAppointments() {
  try {
    return JSON.parse(await fs.readFile(DATA_FILE, 'utf8'));
  } catch {
    return [];
  }
}

// Writes are queued so two bookings at the same moment don't overwrite each other
let writeQueue = Promise.resolve();
function saveAppointment(entry) {
  writeQueue = writeQueue.then(async () => {
    const list = await readAppointments();
    list.push(entry);
    await fs.mkdir(path.dirname(DATA_FILE), { recursive: true });
    await fs.writeFile(DATA_FILE, JSON.stringify(list, null, 2));
  });
  return writeQueue;
}

// ---------- API: book an appointment ----------
app.post('/api/appointments', async (req, res) => {
  const { name, phone, service, date } = req.body || {};
  const clean = v => (typeof v === 'string' ? v.trim() : '');

  const entry = {
    id: Date.now().toString(36),
    name: clean(name).slice(0, 80),
    phone: clean(phone).replace(/[^\d+ ]/g, '').slice(0, 16),
    service: clean(service),
    date: clean(date),
    createdAt: new Date().toISOString(),
    status: 'new'
  };

  if (entry.name.length < 2) return res.status(400).json({ error: 'Please enter your name' });
  if (entry.phone.replace(/\D/g, '').length < 10) return res.status(400).json({ error: 'Please enter a valid mobile number' });
  if (!SERVICES.includes(entry.service)) return res.status(400).json({ error: 'Please select a service' });
  if (!/^\d{4}-\d{2}-\d{2}$/.test(entry.date)) return res.status(400).json({ error: 'Please choose a date' });

  try {
    await saveAppointment(entry);
    console.log(`New appointment: ${entry.name} – ${entry.service} on ${entry.date}`);
    res.status(201).json({ ok: true, id: entry.id });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Could not save your request' });
  }
});

// ---------- Admin: list bookings ----------
app.get('/admin/appointments', async (req, res) => {
  if (!ADMIN_KEY || req.query.key !== ADMIN_KEY) return res.status(401).send('Unauthorized');
  const list = (await readAppointments()).reverse();
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const rows = list.map(a => `<tr><td>${esc(new Date(a.createdAt).toLocaleString('en-IN'))}</td><td>${esc(a.name)}</td>
    <td><a href="tel:${esc(a.phone)}">${esc(a.phone)}</a></td><td>${esc(a.service)}</td><td>${esc(a.date)}</td></tr>`).join('');
  res.send(`<!DOCTYPE html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
  <title>Appointments – Priyanka's Dental</title><style>
  body{font-family:system-ui,sans-serif;margin:30px;color:#101010}h1{color:#01D3BE}
  table{border-collapse:collapse;width:100%}th,td{padding:12px;border-bottom:1px solid #eee;text-align:left}
  th{background:#01D3BE;color:#fff}tr:hover td{background:#E6FBF8}</style></head><body>
  <h1>Appointment Requests (${list.length})</h1>
  <table><tr><th>Received</th><th>Name</th><th>Phone</th><th>Service</th><th>Preferred Date</th></tr>
  ${rows || '<tr><td colspan="5">No appointments yet</td></tr>'}</table></body></html>`);
});

// Unknown pages go back to the home page
app.use((req, res) => res.status(404).sendFile(path.join(__dirname, 'public', 'index.html')));

// Run as a normal server locally (npm start); on Vercel the app is exported
// and run as a serverless function (see api/index.js and vercel.json)
if (require.main === module) {
  app.listen(PORT, () => console.log(`Priyanka's Dental website running at http://localhost:${PORT}`));
}

module.exports = app;
