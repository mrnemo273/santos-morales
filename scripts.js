/* ============================================================
   SANTOS-MORALES® SHARED SCRIPTS
   scripts.js — Nav, mobile hamburger, scroll entrance animations
   ============================================================ */

// ─── NAV SCROLL BEHAVIOUR ───────────────────────────────────
const nav = document.getElementById('nav');

function updateNav() {
  nav.classList.toggle('is-scrolled', window.scrollY > 20);
}

window.addEventListener('scroll', () => {
  updateNav();
  if (nav.classList.contains('nav-open')) {
    nav.classList.remove('nav-open');
    const ham = document.getElementById('nav-hamburger');
    if (ham) {
      ham.setAttribute('aria-expanded', 'false');
      ham.querySelector('i').className = 'fa-solid fa-bars';
    }
  }
}, { passive: true });

updateNav();

// ─── MOBILE HAMBURGER ────────────────────────────────────────
const hamburger = document.getElementById('nav-hamburger');

if (hamburger) {
  hamburger.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('nav-open');
    hamburger.setAttribute('aria-expanded', isOpen);
    hamburger.querySelector('i').className = isOpen ? 'fa-solid fa-xmark' : 'fa-solid fa-bars';
  });

  document.querySelectorAll('.nav-mobile-link').forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('nav-open');
      hamburger.setAttribute('aria-expanded', 'false');
      hamburger.querySelector('i').className = 'fa-solid fa-bars';
    });
  });
}

// ─── SCROLL ENTRANCE ANIMATIONS ─────────────────────────────
const fadeEls = document.querySelectorAll('.fade-up');

const fadeObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      fadeObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.08,
  rootMargin: '0px 0px -40px 0px'
});

fadeEls.forEach(el => fadeObserver.observe(el));
