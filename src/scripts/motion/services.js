/**
 * Leistungs-Index der Startseite: genau eine Zeile ist aktiv; ihr Visual steht
 * gross rechts. Wechsel bei Zeiger und Fokus, keine Scroll-Aktivierung.
 * Ab 981 px pausieren die verdeckten Visuals (data-inactive).
 */

export function initServices() {
  const index = document.querySelector('[data-service-index]');
  if (!index) return;

  const rows = Array.from(index.querySelectorAll('.service-row'));
  const slots = Array.from(index.querySelectorAll('.service-slot'));
  const desktop = window.matchMedia('(min-width: 981px)');
  let active = '0';

  const apply = () => {
    rows.forEach((row) => row.toggleAttribute('data-active', row.dataset.slot === active));
    slots.forEach((slot) => {
      const isActive = slot.dataset.slot === active;
      slot.toggleAttribute('data-active', isActive);
      const visual = slot.querySelector('[data-service-visual]');
      if (visual) visual.toggleAttribute('data-inactive', desktop.matches && !isActive);
    });
  };

  rows.forEach((row) => {
    const activate = () => {
      if (active === row.dataset.slot) return;
      active = row.dataset.slot;
      apply();
    };
    row.addEventListener('pointerenter', activate);
    row.addEventListener('focusin', activate);
  });

  desktop.addEventListener('change', apply);
  apply();
}
