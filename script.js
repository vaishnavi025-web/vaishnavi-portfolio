/* ================================================
   VAISHNAVI SONAWANE — Portfolio JS
   ================================================ */

document.addEventListener('DOMContentLoaded', () => {

  // ── Lucide Icons ──────────────────────────────
  if (window.lucide) lucide.createIcons();

  // ── Typing Animation ──────────────────────────
  const phrases = [
    'Digital Marketing',
    'Brand Strategy',
    'Market Research',
    'Consumer Insights',
    'Content Creation',
  ];
  let phraseIdx = 0, charIdx = 0, isDeleting = false;
  const typedEl = document.getElementById('typed-text');

  function type() {
    if (!typedEl) return;
    const current = phrases[phraseIdx];
    if (isDeleting) {
      typedEl.textContent = current.substring(0, charIdx - 1);
      charIdx--;
    } else {
      typedEl.textContent = current.substring(0, charIdx + 1);
      charIdx++;
    }
    let delay = isDeleting ? 60 : 100;
    if (!isDeleting && charIdx === current.length) { delay = 1800; isDeleting = true; }
    else if (isDeleting && charIdx === 0) { isDeleting = false; phraseIdx = (phraseIdx + 1) % phrases.length; delay = 300; }
    setTimeout(type, delay);
  }
  setTimeout(type, 800);

  // ── Sticky nav / active links ──────────────────
  const navbar  = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  function onScroll() {
    const y = window.scrollY;

    // Scrolled shadow
    navbar.classList.toggle('scrolled', y > 20);

    // Back-to-top
    document.getElementById('backToTop').classList.toggle('visible', y > 400);

    // Active nav highlight
    let current = '';
    sections.forEach(sec => {
      if (y >= sec.offsetTop - 120) current = sec.id;
    });
    navLinks.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
    });

    // Reveal elements
    revealElements();

    // Skill bars (trigger once when visible)
    animateBars();
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // run once on load

  // ── Reveal on scroll ──────────────────────────
  function revealElements() {
    document.querySelectorAll('.reveal').forEach(el => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight - 60) el.classList.add('visible');
    });
  }

  // ── Skill bar animation ────────────────────────
  let barsAnimated = false;
  function animateBars() {
    if (barsAnimated) return;
    const bars = document.querySelectorAll('.bar-fill');
    if (!bars.length) return;
    const firstBar = bars[0].getBoundingClientRect();
    if (firstBar.top < window.innerHeight - 40) {
      bars.forEach(bar => {
        bar.style.width = bar.dataset.width + '%';
      });
      barsAnimated = true;
    }
  }

  // ── Mobile nav toggle ──────────────────────────
  const hamburger = document.getElementById('hamburger');
  const navLinksContainer = document.getElementById('navLinks');

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navLinksContainer.classList.toggle('open');
  });

  // Close on link click
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      navLinksContainer.classList.remove('open');
    });
  });

  // ── Dark mode toggle ──────────────────────────
  const themeToggle = document.getElementById('themeToggle');
  const root = document.body;

  const savedTheme = localStorage.getItem('vs-theme') || 'light';
  root.setAttribute('data-theme', savedTheme);

  themeToggle.addEventListener('click', () => {
    const isDark = root.getAttribute('data-theme') === 'dark';
    const next = isDark ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    localStorage.setItem('vs-theme', next);
  });

  // ── Back to top ───────────────────────────────
  document.getElementById('backToTop').addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // ── Contact form ──────────────────────────────
  const form = document.getElementById('contactForm');
  const formNote = document.getElementById('formNote');

  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const name = document.getElementById('name').value.trim();
      formNote.textContent = `Thanks ${name}! I'll get back to you soon ✉️`;
      form.reset();
      setTimeout(() => { formNote.textContent = ''; }, 5000);
    });
  }

  // ── Smooth scroll for anchor links ────────────
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const top = target.offsetTop - (parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h')) || 68);
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });

  // ── Staggered reveal delay on cards ───────────
  document.querySelectorAll('.projects-grid .project-card').forEach((card, i) => {
    card.style.transitionDelay = `${i * 0.1}s`;
  });
  document.querySelectorAll('.skills-grid .skill-group').forEach((g, i) => {
    g.style.transitionDelay = `${i * 0.1}s`;
  });
  document.querySelectorAll('.edu-card').forEach((c, i) => {
    c.style.transitionDelay = `${i * 0.1}s`;
  });

});
