// ===== NAV SCROLL =====
const header = document.getElementById('site-header');
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });

// ===== HAMBURGER =====
const hamburger = document.querySelector('.hamburger');
const navLinks  = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
  const open = hamburger.classList.toggle('open');
  navLinks.classList.toggle('open', open);
  hamburger.setAttribute('aria-expanded', open);
  document.body.style.overflow = open ? 'hidden' : '';
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
    hamburger.setAttribute('aria-expanded', false);
    document.body.style.overflow = '';
  });
});

// ===== REVEAL ON SCROLL =====
const revealEls = document.querySelectorAll('.reveal');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

revealEls.forEach(el => observer.observe(el));

// ===== COUNT-UP ANIMATION =====
const countEls = document.querySelectorAll('.count');

const countObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const el     = entry.target;
    const target = parseInt(el.dataset.target, 10);
    const dur    = 1600;
    const step   = 16;
    const steps  = dur / step;
    let current  = 0;

    const timer = setInterval(() => {
      current += target / steps;
      el.textContent = Math.min(Math.round(current), target);
      if (Math.round(current) >= target) clearInterval(timer);
    }, step);

    countObserver.unobserve(el);
  });
}, { threshold: 0.5 });

countEls.forEach(el => countObserver.observe(el));

// ===== CONTACT FORM =====
const form       = document.getElementById('contact-form');
const formStatus = document.getElementById('form-status');

form.addEventListener('submit', (e) => {
  e.preventDefault();

  const name    = form.name.value.trim();
  const email   = form.email.value.trim();
  const message = form.message.value.trim();

  if (!name || !email || !message) {
    formStatus.textContent = 'Please fill in all required fields.';
    formStatus.className   = 'form-status error';
    return;
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    formStatus.textContent = 'Please enter a valid email address.';
    formStatus.className   = 'form-status error';
    return;
  }

  // Simulate send (replace with real endpoint when ready)
  const btn = form.querySelector('button[type="submit"]');
  btn.disabled    = true;
  btn.textContent = 'Sending…';

  setTimeout(() => {
    formStatus.textContent = 'Thank you! Your message has been sent. We\'ll be in touch shortly.';
    formStatus.className   = 'form-status success';
    form.reset();
    btn.disabled    = false;
    btn.textContent = 'Send Message';
  }, 1200);
});

// ===== FOOTER YEAR =====
document.getElementById('year').textContent = new Date().getFullYear();
