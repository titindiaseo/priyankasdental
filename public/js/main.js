/* =========================================================
   CLINIC SETTINGS: put the real phone / WhatsApp number here
   (country code + number, digits only, e.g. "919876543210")
   ========================================================= */
const CLINIC_WHATSAPP = "910000000000";
const CLINIC_PHONE_DISPLAY = "+91 00000 00000";

// Apply the phone number everywhere it appears on the page
document.querySelectorAll('.js-phone').forEach(el => el.textContent = CLINIC_PHONE_DISPLAY);
document.querySelectorAll('a[href^="tel:"]').forEach(a => a.href = 'tel:+' + CLINIC_WHATSAPP);
const WA_LINK = 'https://wa.me/' + CLINIC_WHATSAPP + '?text=' + encodeURIComponent("Hello Dr. Priyanka, I have a dental query.");
document.querySelectorAll('#waFloat, .js-wa').forEach(a => { a.href = WA_LINK; a.target = '_blank'; a.rel = 'noopener'; });
document.getElementById('yr').textContent = new Date().getFullYear();

// Mobile menu
const burger = document.getElementById('burger'), menu = document.getElementById('menu');
burger.onclick = () => menu.classList.toggle('open');
menu.querySelectorAll('a').forEach(a => a.onclick = () => menu.classList.remove('open'));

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
