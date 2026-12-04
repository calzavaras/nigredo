/**
 * Kopfzeile und Seitenwechsel.
 * - Gleitende Hover-/Fokus-Markierung in der Desktop-Navigation.
 * - Benennt beim Verlassen der Seite nur das angeklickte Projektbild, damit es
 *   per View Transition zum Titelbild der Detailseite wächst.
 */

function initNavIndicator() {
  const nav = document.querySelector('.nav-links');
  const indicator = nav?.querySelector('.nav-indicator');
  if (!nav || !indicator) return;

  const desktop = window.matchMedia('(min-width: 981px)');
  const links = Array.from(nav.querySelectorAll('a'));

  const moveTo = (link) => {
    if (!desktop.matches) return;
    indicator.style.setProperty('--nav-x', `${link.offsetLeft}px`);
    indicator.style.setProperty('--nav-y', `${link.offsetTop}px`);
    indicator.style.setProperty('--nav-w', `${link.offsetWidth}px`);
    indicator.style.setProperty('--nav-h', `${link.offsetHeight}px`);
    if (!indicator.classList.contains('is-active')) {
      // Erste Position ohne Gleiten setzen, danach weich folgen.
      indicator.classList.remove('is-tracking');
      void indicator.offsetWidth;
    }
    indicator.classList.add('is-active');
    requestAnimationFrame(() => indicator.classList.add('is-tracking'));
  };

  const hide = () => {
    indicator.classList.remove('is-active');
  };

  links.forEach((link) => {
    link.addEventListener('pointerenter', () => moveTo(link));
    link.addEventListener('focusin', () => moveTo(link));
  });
  nav.addEventListener('pointerleave', hide);
  nav.addEventListener('focusout', (event) => {
    if (!(event.relatedTarget instanceof Node) || !nav.contains(event.relatedTarget)) hide();
  });
  desktop.addEventListener('change', hide);
}

function initReferenceTransition() {
  window.addEventListener('pageswap', (event) => {
    if (!event.viewTransition || !event.activation?.entry?.url) return;
    const slug = new URL(event.activation.entry.url).pathname.split('/').filter(Boolean).pop();
    if (!slug) return;
    const el = document.querySelector(`[data-vt="ref-${CSS.escape(slug)}"]`);
    if (!el) return;
    el.style.viewTransitionName = el.dataset.vt;
    el.style.viewTransitionClass = 'ref-visual';
  });
}

// FAQ-Artikel: Das Inhaltsverzeichnis markiert den aktuellen Abschnitt.
function initTocHighlight() {
  const links = Array.from(document.querySelectorAll('.faq-article__nav a[href^="#"]'));
  if (links.length === 0 || !('IntersectionObserver' in window)) return;

  const byId = new Map();
  links.forEach((link) => {
    try {
      const target = document.getElementById(decodeURIComponent(link.hash.slice(1)));
      if (target) byId.set(target, link);
    } catch {
      // Ungültige Sprungmarke: überspringen.
    }
  });
  if (byId.size === 0) return;

  // Aktuell ist die letzte Überschrift oberhalb der 30-%-Linie.
  const mark = () => {
    const line = window.innerHeight * 0.3;
    let current = null;
    byId.forEach((_, section) => {
      if (section.getBoundingClientRect().top <= line) current = section;
    });
    links.forEach((link) => link.removeAttribute('aria-current'));
    if (current) byId.get(current).setAttribute('aria-current', 'true');
  };

  const observer = new IntersectionObserver(mark, { rootMargin: '0px 0px -70% 0px' });
  byId.forEach((_, section) => observer.observe(section));
}

export function initNav() {
  initNavIndicator();
  initReferenceTransition();
  initTocHighlight();
}
