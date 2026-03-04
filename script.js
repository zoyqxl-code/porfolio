// ============================================
//  JOYAL JOSEPH PORTFOLIO – script.js
// ============================================

// ---- Typing Effect ----
const roles = [
  'Video Editor',
  'VFX & CGI Artist',
  'Digital Marketer',
  'Content Creator',
  'Mixed Reality Creator',
  'AI Content Creator',
  'Social Media Manager'
];

let rIdx = 0, cIdx = 0, deleting = false;
const roleEl = document.getElementById('roleText');

function type() {
  const cur = roles[rIdx];
  roleEl.textContent = deleting
    ? cur.substring(0, cIdx - 1)
    : cur.substring(0, cIdx + 1);
  deleting ? cIdx-- : cIdx++;

  let delay = deleting ? 60 : 100;
  if (!deleting && cIdx === cur.length) { delay = 1800; deleting = true; }
  else if (deleting && cIdx === 0) { deleting = false; rIdx = (rIdx + 1) % roles.length; delay = 300; }
  setTimeout(type, delay);
}
type();

// ---- Navbar scroll ----
const nav = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 50);
});

// ---- Hamburger ----
const ham = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
ham.addEventListener('click', () => navLinks.classList.toggle('open'));
navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => navLinks.classList.remove('open')));

// ---- Intersection observer: fade-up + skill cards ----
const obs = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target;
    const delay = parseInt(el.dataset.delay || 0);
    setTimeout(() => el.classList.add('visible'), delay);
    obs.unobserve(el);
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.fade-up, .skill-card').forEach(el => obs.observe(el));

// ---- Software bar animation ----
const barSection = document.getElementById('swBars');
const barObs = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.querySelectorAll('.sw-fill').forEach(fill => {
      const w = fill.dataset.w;
      setTimeout(() => { fill.style.width = w + '%'; }, 200);
    });
    barObs.unobserve(e.target);
  });
}, { threshold: 0.2 });

if (barSection) barObs.observe(barSection);

// ---- Contact form ----
const sendBtn = document.getElementById('sendBtn');
if (sendBtn) {
  sendBtn.addEventListener('click', () => {
    const name = document.getElementById('cName').value.trim();
    const email = document.getElementById('cEmail').value.trim();
    const msg = document.getElementById('cMsg').value.trim();
    if (!name || !email || !msg) {
      sendBtn.textContent = '⚠️ Please fill all fields';
      setTimeout(() => { sendBtn.textContent = 'Send Message ✦'; }, 2500);
      return;
    }
    sendBtn.textContent = '✅ Message Sent!';
    sendBtn.style.background = '#4ade80';
    setTimeout(() => {
      sendBtn.textContent = 'Send Message ✦';
      sendBtn.style.background = '';
      document.getElementById('cName').value = '';
      document.getElementById('cEmail').value = '';
      document.getElementById('cMsg').value = '';
    }, 3000);
  });
}

// ---- Smooth active nav highlight ----
const sections = document.querySelectorAll('section[id]');
const navAs = document.querySelectorAll('.nav-links a');

const secObs = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      navAs.forEach(a => {
        a.style.color = a.getAttribute('href') === '#' + e.target.id
          ? 'var(--acc)'
          : '';
      });
    }
  });
}, { threshold: 0.4 });

sections.forEach(s => secObs.observe(s));

// ---- YouTube Shorts: Lazy autoplay on scroll ----
// Iframes have data-src (not src), so they don't load until in view.
// When 30% of the card enters the viewport → inject src with autoplay+mute.
// When card leaves → clear src so video stops.
document.querySelectorAll('.video-wrapper iframe[data-src]').forEach(iframe => {
  const baseSrc = iframe.dataset.src;

  const vidObs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        // Only set if not already playing
        if (!iframe.src || iframe.src === window.location.href) {
          iframe.src = baseSrc + '&autoplay=1&mute=1';
        }
      } else {
        // Stop playback by clearing src
        iframe.removeAttribute('src');
      }
    });
  }, {
    threshold: 0.3  // triggers when 30% of wrapper is visible
  });

  vidObs.observe(iframe.closest('.video-wrapper'));
});
