/**
 * Hervortreten beim Scrollen.
 * Einzelne `.fade-up`-Elemente blenden ein; `.fade-up[data-reveal="group"]`
 * staffelt seine direkten Kinder über die CSS-Variable `--i`.
 */

const MAX_STAGGER_INDEX = 6;

function indexGroupChildren(groups) {
  groups.forEach((group) => {
    Array.from(group.children).forEach((child, index) => {
      child.style.setProperty('--i', String(Math.min(index, MAX_STAGGER_INDEX)));
    });
  });
}

export function initReveal() {
  const elements = Array.from(document.querySelectorAll('.fade-up'));
  if (elements.length === 0) return;

  const groups = elements.filter((el) => el.dataset.reveal === 'group');
  indexGroupChildren(groups);

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) {
    elements.forEach((el) => el.classList.add('visible'));

    // Sanfte Überblendung ohne räumliche Bewegung auf allen Bildschirmgrössen.
    if (!('IntersectionObserver' in window) || !('animate' in Element.prototype)) return;

    const reveal = (element) => {
      element.animate([{ opacity: 0.55 }, { opacity: 1 }], { duration: 240, easing: 'ease-out' });
    };
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        reveal(entry.target);
        observer.unobserve(entry.target);
      });
    }, { threshold: 0, rootMargin: '0px 0px -8% 0px' });

    const immediateRevealLine = window.innerHeight * 0.9;
    elements.forEach((element) => {
      if (element.getBoundingClientRect().top < immediateRevealLine) reveal(element);
      else observer.observe(element);
    });
    return;
  }

  if (!('IntersectionObserver' in window)) {
    elements.forEach((el) => el.classList.add('visible'));
    return;
  }

  document.documentElement.classList.add('js-reveal');

  const show = (entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    });
  };

  const singleObserver = new IntersectionObserver(show, {
    threshold: 0.12,
    rootMargin: '0px 0px -8% 0px',
  });
  // Hohe Container erreichen 12 % oft nie: Gruppen lösen beim ersten Pixel aus.
  const groupObserver = new IntersectionObserver(show, {
    threshold: 0,
    rootMargin: '0px 0px -12% 0px',
  });

  const immediateRevealLine = window.innerHeight * 0.9;
  elements.forEach((element) => {
    if (element.getBoundingClientRect().top < immediateRevealLine) {
      // Ausgangszustand einmal zeichnen lassen, dann einblenden.
      if (document.visibilityState === 'hidden') {
        element.classList.add('visible');
      } else {
        requestAnimationFrame(() => requestAnimationFrame(() => element.classList.add('visible')));
      }
    } else if (element.dataset.reveal === 'group') {
      groupObserver.observe(element);
    } else {
      singleObserver.observe(element);
    }
  });
}
