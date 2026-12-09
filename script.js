// Año del footer
document.getElementById('year').textContent = new Date().getFullYear();

// Menú móvil
const toggle = document.querySelector('.nav-toggle');
const nav = document.getElementById('nav');
const labelOpen = toggle.dataset.labelOpen || 'Abrir menú';
const labelClose = toggle.dataset.labelClose || 'Cerrar menú';
toggle.addEventListener('click', () => {
  const open = toggle.getAttribute('aria-expanded') === 'true';
  toggle.setAttribute('aria-expanded', String(!open));
  toggle.setAttribute('aria-label', open ? labelOpen : labelClose);
  document.body.classList.toggle('nav-open', !open);
});
nav.addEventListener('click', (e) => {
  if (e.target.closest('a')) {
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', labelOpen);
    document.body.classList.remove('nav-open');
  }
});

// Sección activa en la navegación
const links = [...nav.querySelectorAll('a[href^="#"]')];
const sections = links
  .map((a) => document.querySelector(a.getAttribute('href')))
  .filter(Boolean);
const spy = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      links.forEach((a) =>
        a.classList.toggle('is-active', a.getAttribute('href') === '#' + entry.target.id)
      );
    });
  },
  { rootMargin: '-45% 0px -50% 0px' }
);
sections.forEach((s) => spy.observe(s));

// Header con borde al hacer scroll
const header = document.querySelector('.site-header');
const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 8);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Aviso de idioma: sugiere la otra versión si el navegador prefiere ese idioma.
// No redirige: el visitante elige, y su elección se recuerda.
(() => {
  const KEY = 'lang-pref';
  const page = document.documentElement.lang.slice(0, 2); // 'es' | 'en'
  const other = page === 'es' ? 'en' : 'es';
  const switcher = document.querySelector('a.lang');
  if (!switcher) return;

  let saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) { /* almacenamiento bloqueado */ }
  const remember = (lang) => { try { localStorage.setItem(KEY, lang); } catch (e) {} };

  // Usar el selector de idioma también cuenta como elección
  switcher.addEventListener('click', () => remember(other));

  if (saved) return;
  const prefs = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || ''];
  const first = (prefs[0] || '').toLowerCase().slice(0, 2);
  if (first !== other) return;

  const copy = {
    en: { text: 'This page is also available in English.', go: 'View in English', close: 'Stay in Spanish' },
    es: { text: 'Esta página también está disponible en español.', go: 'Ver en español', close: 'Seguir en inglés' },
  }[other];

  const bar = document.createElement('div');
  bar.className = 'lang-banner';
  bar.setAttribute('role', 'region');
  bar.setAttribute('aria-label', copy.text);
  bar.lang = other;
  bar.innerHTML = `
    <div class="wrap lang-banner-inner">
      <p>${copy.text}</p>
      <div class="lang-banner-actions">
        <a class="lang-banner-go" href="${switcher.getAttribute('href')}" hreflang="${other}">${copy.go}</a>
        <button type="button" class="lang-banner-close" aria-label="${copy.close}">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>
        </button>
      </div>
    </div>`;
  document.body.prepend(bar);

  bar.querySelector('.lang-banner-go').addEventListener('click', () => remember(other));
  bar.querySelector('.lang-banner-close').addEventListener('click', () => {
    remember(page);
    bar.remove();
  });
})();
