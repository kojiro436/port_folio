// ---- Configuration ----
const siteConfig = {
  name: "Osuman Fazail",
  linkedInUrl: "https://www.linkedin.com/in/fazail-osuman-03a546299?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app",
  githubUrl: "https://github.com/kojiro436",
  email: "fazail.osuman@icloud.com",
  whatsappNumber: "+233 257351325",
  phoneNumber: "+233 257351325",
  profileImageUrl: "assets/XIDL8897.JPG", // uses the uploaded photo
  projectImages: [
    "assets/project1.jpg",
    "assets/project2.jpg",
    "assets/project3.jpg",
  ],
};

// ---- Theme Toggle ----
const THEME_KEY = "of-theme";
const root = document.documentElement;
const themeToggle = document.getElementById("theme-toggle");
function setTheme(theme) {
  root.setAttribute("data-theme", theme);
  try { localStorage.setItem(THEME_KEY, theme); } catch {}
}
function initTheme() {
  const stored = (() => { try { return localStorage.getItem(THEME_KEY); } catch { return null; } })();
  // Default to light to match photo aesthetic; user can toggle.
  setTheme(stored ?? 'light');
}
themeToggle?.addEventListener('click', () => {
  const current = root.getAttribute('data-theme');
  setTheme(current === 'dark' ? 'light' : 'dark');
});

// ---- Navigation ----
const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');
navToggle?.addEventListener('click', () => {
  const open = navLinks?.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', String(!!open));
});

// Smooth scroll for internal links
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', (e) => {
    const id = a.getAttribute('href');
    const target = id && document.querySelector(id);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ---- Scroll Reveal ----
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// ---- Social Links & Photo ----
function formatPhone(number) {
  return (number || '').replace(/\D+/g, '');
}

function initSocial() {
  const li = document.getElementById('linkedin-link');
  const gh = document.getElementById('github-link');
  const em = document.getElementById('email-link');
  const wa = document.getElementById('whatsapp-link');
  const ph = document.getElementById('phone-link');
  const cli = document.getElementById('contact-linkedin');
  const cgh = document.getElementById('contact-github');
  const cem = document.getElementById('contact-email');
  const cwa = document.getElementById('contact-whatsapp');
  const cph = document.getElementById('contact-phone');

  if (siteConfig.linkedInUrl) { li?.setAttribute('href', siteConfig.linkedInUrl); cli?.setAttribute('href', siteConfig.linkedInUrl); }
  if (siteConfig.githubUrl) { gh?.setAttribute('href', siteConfig.githubUrl); cgh?.setAttribute('href', siteConfig.githubUrl); }

  if (siteConfig.email) {
    const mail = `mailto:${siteConfig.email}`;
    em?.setAttribute('href', mail);
    cem?.setAttribute('href', mail);
  }

  const waDigits = formatPhone(siteConfig.whatsappNumber);
  if (waDigits) {
    const waUrl = `https://wa.me/${waDigits}`;
    wa?.setAttribute('href', waUrl);
    cwa?.setAttribute('href', waUrl);
  }

  const phDigits = formatPhone(siteConfig.phoneNumber);
  if (phDigits) {
    const tel = `tel:+${phDigits.startsWith('0') ? phDigits.slice(1) : phDigits}`;
    ph?.setAttribute('href', tel);
    cph?.setAttribute('href', tel);
  }
}

function initProfilePhoto() {
  const img = document.getElementById('profile-img');
  if (!img) return;
  img.src = siteConfig.profileImageUrl || 'assets/profile.jpg';
  img.addEventListener('error', () => {
    img.src = 'assets/profile-placeholder.svg';
  }, { once: true });
}

function initProjectImages() {
  const ids = ['project-img-1','project-img-2','project-img-3'];
  ids.forEach((id, idx) => {
    const img = document.getElementById(id);
    if (!img) return;
    const url = siteConfig.projectImages?.[idx];
    if (url) img.src = url;
    img.addEventListener('error', () => {
      img.style.display = 'none';
      const wrap = img.closest('.card-media');
      if (wrap) wrap.classList.add('shimmer');
    }, { once: true });
  });
}

// ---- Footer year ----
document.getElementById('year').textContent = String(new Date().getFullYear());

// ---- Init ----
initTheme();
initSocial();
initProfilePhoto();
initProjectImages();