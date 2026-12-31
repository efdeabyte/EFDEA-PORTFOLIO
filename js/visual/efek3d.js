/* =====================================================================
   EFEK3D.JS - REUSABLE 3D TILT, DEPTH & DYNAMIC SHADOW SYSTEM
   Applied consistently across all cards, containers, and panels.
   ===================================================================== */
(() => {
  const SELECTOR = '.efdea-badge,.card,.about-photo-wrap,.edu-item,.ach-stat,.ach-card,.contact-item,.pdf-card,.hof-item,.pro-card,.cve-card';
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!fine || still) return;

  function bind(el) {
    if (el.dataset.fx3d) return;
    el.dataset.fx3d = '1';
    el.classList.add('fx3d');
    const isPhoto = el.classList.contains('about-photo-wrap');
    const maxTilt = isPhoto ? 12 : (el.classList.contains('contact-item') ? 6 : 7);

    el.addEventListener('pointermove', e => {
      const r = el.getBoundingClientRect();
      if (!r.width || !r.height) return;
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      const rx = (py - 0.5) * -(maxTilt * 2);
      const ry = (px - 0.5) * (maxTilt * 2);
      const sx = (0.5 - px) * 20;
      const sy = (0.5 - py) * 20;
      el.style.setProperty('--hx', (px * 100).toFixed(1) + '%');
      el.style.setProperty('--hy', (py * 100).toFixed(1) + '%');
      el.style.setProperty('--sx', sx.toFixed(1) + 'px');
      el.style.setProperty('--sy', sy.toFixed(1) + 'px');
      el.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-4px) translateZ(8px)`;
    }, { passive: true });

    el.addEventListener('pointerleave', () => {
      el.style.transform = '';
      el.style.setProperty('--sx', '0px');
      el.style.setProperty('--sy', '0px');
    });

    el.addEventListener('pointerdown', () => { el.classList.add('fx3d-press'); }, { passive: true });
    el.addEventListener('pointerup',   () => { el.classList.remove('fx3d-press'); }, { passive: true });
    el.addEventListener('pointercancel', () => { el.classList.remove('fx3d-press'); }, { passive: true });
  }

  function scan() { document.querySelectorAll(SELECTOR).forEach(bind); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', scan);
  else scan();

  // Bind dynamically rendered cards (e.g. detail pages)
  const mo = new MutationObserver(scan);
  mo.observe(document.documentElement, { childList: true, subtree: true });
})();
