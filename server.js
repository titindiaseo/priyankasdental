// Priyanka's Dental Clinic – Node.js (Express) server
// Serves the website from the /public folder.

const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname, 'public')));

// Unknown pages go back to the home page
app.use((req, res) => res.status(404).sendFile(path.join(__dirname, 'public', 'index.html')));

// Run as a normal server locally (npm start). On Vercel the public/ folder
// is served directly as a static site (see vercel.json).
if (require.main === module) {
  app.listen(PORT, () => console.log(`Priyanka's Dental website running at http://localhost:${PORT}`));
}

module.exports = app;
