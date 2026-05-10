/**
 * script.js — Portfolio de Taha El Mouhaddeb
 * Fonctions : nav mobile, scroll reveal, barres de skills, formulaire
 */

/* ── 1. Menu mobile hamburger ───────────────────────────────── */
function initNav() {
  const hamburger = document.querySelector('.hamburger');
  const navLinks  = document.querySelector('.nav-links');

  if (!hamburger) return;

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navLinks.classList.toggle('open');
  });

  // Fermer le menu au clic sur un lien
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      navLinks.classList.remove('open');
    });
  });
}

/* ── 2. Surligner le lien actif selon la page courante ──────── */
function setActiveLink() {
  const page = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(a => {
    const href = a.getAttribute('href');
    if (href === page || (page === '' && href === 'index.html')) {
      a.classList.add('active');
    }
  });
}

/* ── 3. Scroll reveal (IntersectionObserver) ────────────────── */
function initScrollReveal() {
  const elements = document.querySelectorAll('.reveal');
  if (!elements.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  elements.forEach(el => observer.observe(el));
}

/* ── 4. Animation des barres de compétences ─────────────────── */
function initSkillBars() {
  const bars = document.querySelectorAll('.skill-fill');
  if (!bars.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const bar = entry.target;
          bar.style.width = bar.dataset.width || '0%';
          observer.unobserve(bar);
        }
      });
    },
    { threshold: 0.3 }
  );

  bars.forEach(bar => observer.observe(bar));
}

/* ── 5. Bouton scroll-to-top ────────────────────────────────── */
function initScrollTop() {
  const btn = document.getElementById('scrollTop');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 400);
  });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ── 6. Validation du formulaire de contact ─────────────────── */
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  function validateField(input) {
    const group = input.closest('.form-group');
    const errorEl = group.querySelector('.field-error');
    let valid = true;
    let message = '';

    if (input.required && !input.value.trim()) {
      valid = false;
      message = 'Ce champ est obligatoire.';
    } else if (input.type === 'email') {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(input.value.trim())) {
        valid = false;
        message = 'Adresse email invalide.';
      }
    } else if (input.name === 'message' && input.value.trim().length < 10) {
      valid = false;
      message = 'Le message doit contenir au moins 10 caractères.';
    }

    group.classList.toggle('error', !valid);
    if (errorEl) errorEl.textContent = message;
    return valid;
  }

  // Validation en temps réel à la sortie du champ
  form.querySelectorAll('input, textarea').forEach(input => {
    input.addEventListener('blur', () => validateField(input));
    input.addEventListener('input', () => {
      if (input.closest('.form-group').classList.contains('error')) {
        validateField(input);
      }
    });
  });

  // Soumission du formulaire
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    let allValid = true;
    form.querySelectorAll('input[required], textarea[required]').forEach(input => {
      if (!validateField(input)) allValid = false;
    });

    if (allValid) {
      // Simuler l'envoi (pas de backend ici)
      form.style.display = 'none';
      const success = document.querySelector('.form-success');
      if (success) success.style.display = 'block';
    }
  });
}

/* ── 7. Compteur animé (stats hero) ─────────────────────────── */
function animateCounters() {
  document.querySelectorAll('.stat-num[data-target]').forEach(el => {
    const target = parseInt(el.dataset.target, 10);
    let current = 0;
    const step = Math.ceil(target / 40);
    const interval = setInterval(() => {
      current += step;
      if (current >= target) { current = target; clearInterval(interval); }
      el.textContent = current + (el.dataset.suffix || '');
    }, 40);
  });
}

/* ── 8. Initialisation ──────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  initNav();
  setActiveLink();
  initScrollReveal();
  initSkillBars();
  initScrollTop();
  initContactForm();
  animateCounters();
});
