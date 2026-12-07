/* =========================================================
   CLINIC SETTINGS: put the real phone / WhatsApp number here
   (country code + number, digits only, e.g. "919876543210")
   ========================================================= */
const CLINIC_WHATSAPP = "910000000000";
const CLINIC_PHONE_DISPLAY = "+91 00000 00000";

// Apply the phone number everywhere it appears on the page
document.querySelectorAll('.js-phone').forEach(el => el.textContent = CLINIC_PHONE_DISPLAY);
document.querySelectorAll('a[href^="tel:"]').forEach(a => a.href = 'tel:+' + CLINIC_WHATSAPP);
document.getElementById('waFloat').href = 'https://wa.me/' + CLINIC_WHATSAPP + '?text=' + encodeURIComponent("Hello Dr. Priyanka, I'd like to book an appointment.");
document.getElementById('yr').textContent = new Date().getFullYear();

// Mobile menu
const burger = document.getElementById('burger'), menu = document.getElementById('menu');
burger.onclick = () => menu.classList.toggle('open');
menu.querySelectorAll('a').forEach(a => a.onclick = () => menu.classList.remove('open'));

// Date picker: no past dates
const dateInput = document.getElementById('date');
dateInput.min = new Date().toISOString().split('T')[0];

// Appointment form: saves the request on the Node.js server,
// then offers a WhatsApp link with the same details
const form = document.getElementById('apptForm');
const formMsg = document.getElementById('formMsg');
form.addEventListener('submit', async e => {
  e.preventDefault();
  const data = {
    name: document.getElementById('name').value.trim(),
    phone: document.getElementById('phone').value.trim(),
    service: document.getElementById('service').value,
    date: dateInput.value
  };
  const wa = 'https://wa.me/' + CLINIC_WHATSAPP + '?text=' + encodeURIComponent(
    `Hello Dr. Priyanka, I'd like to book an appointment.\n\nName: ${data.name}\nPhone: ${data.phone}\nService: ${data.service}\nPreferred date: ${data.date}`);
  const btn = form.querySelector('button[type="submit"]');
  btn.disabled = true; btn.textContent = 'Sending...';
  try {
    const res = await fetch('/api/appointments', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    const out = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(out.error || 'Something went wrong');
    formMsg.className = 'form-msg ok';
    formMsg.innerHTML = `Thank you, ${data.name.replace(/[<>&"]/g, '')}! Your request has been received. We will call you shortly to confirm. ` +
      `<a href="${wa}" target="_blank" rel="noopener">Confirm faster on WhatsApp</a>`;
    form.reset();
  } catch (err) {
    formMsg.className = 'form-msg err';
    formMsg.textContent = err.message + '. ';
    const link = document.createElement('a');
    link.href = wa; link.target = '_blank'; link.rel = 'noopener';
    link.textContent = 'Send your booking on WhatsApp instead';
    formMsg.appendChild(link);
  } finally {
    btn.disabled = false; btn.textContent = 'Make Appointment';
  }
});

// Scroll reveal, counters, progress bars
const io = new IntersectionObserver(entries => {
  entries.forEach(en => {
    if (!en.isIntersecting) return;
    const el = en.target;
    el.classList.add('show');
    if (el.dataset.count) {
      const target = +el.dataset.count, dur = 1600, t0 = performance.now();
      const step = t => {
        const p = Math.min((t - t0) / dur, 1);
        el.textContent = Math.floor(p * target).toLocaleString('en-IN') + (p === 1 ? (el.dataset.suffix || '+') : '');
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }
    if (el.dataset.w) el.style.width = el.dataset.w + '%';
    io.unobserve(el);
  });
}, { threshold: .15 });
document.querySelectorAll('.reveal,[data-count],[data-w]').forEach(el => io.observe(el));

// Highlight the menu link for the section on screen
const links = [...menu.querySelectorAll('a')];
window.addEventListener('scroll', () => {
  document.getElementById('header').classList.toggle('scrolled', scrollY > 10);
  let cur = 'home';
  document.querySelectorAll('section[id],footer[id]').forEach(s => { if (scrollY >= s.offsetTop - 140) cur = s.id; });
  links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + cur));
});
