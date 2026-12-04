/**
 * Skizzenrahmen (Signatur): Erst zeichnet sich eine feine Skizzenlinie, sie rastet
 * gerade ein, dann füllt der Inhalt den Rahmen. Einmalig, nur an `[data-sketch]`.
 */

const SVG_NS = 'http://www.w3.org/2000/svg';

function drawFrame(el) {
  const svg = el.querySelector(':scope > .sketch');
  const rect = svg?.querySelector('rect');
  if (!svg || !rect) return;
  const box = el.getBoundingClientRect();
  const w = Math.max(2, box.width);
  const h = Math.max(2, box.height);
  const radius = parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0;
  svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
  rect.setAttribute('x', '0.5');
  rect.setAttribute('y', '0.5');
  rect.setAttribute('width', String(w - 1));
  rect.setAttribute('height', String(h - 1));
  rect.setAttribute('rx', String(Math.min(radius, w / 2, h / 2)));
  el.classList.add('is-drawn');
}

export function initSketch() {
  const elements = Array.from(document.querySelectorAll('[data-sketch]'));
  if (elements.length === 0) return;

  elements.forEach((el) => {
    const svg = document.createElementNS(SVG_NS, 'svg');
    svg.setAttribute('class', 'sketch');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('focusable', 'false');
    const rect = document.createElementNS(SVG_NS, 'rect');
    rect.setAttribute('pathLength', '1');
    svg.appendChild(rect);
    el.appendChild(svg);
  });

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced || !('IntersectionObserver' in window)) {
    elements.forEach(drawFrame);
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      drawFrame(entry.target);
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.25 });

  elements.forEach((el) => observer.observe(el));
}
