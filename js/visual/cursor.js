/* =====================================================================
   CURSOR.JS - CUSTOM CRIMSON CURSOR (DESKTOP ONLY)
   ===================================================================== */
(() => {
  if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const dot = document.createElement('div');
  dot.className = 'cur-dot';
  const ring = document.createElement('div');
  ring.className = 'cur-ring';
  document.body.append(ring, dot);
  document.documentElement.classList.add('has-custom-cursor');

  let mx = -100, my = -100, rx = -100, ry = -100, visible = false;
  const INTERACTIVE = 'a,button,input,textarea,.ach-card,.pdf-card,.pro-card,.cve-card,.contact-item,.about-photo-wrap,[role="button"]';

  window.addEventListener('pointermove', e => {
    mx = e.clientX; my = e.clientY;
    if (!visible) { visible = true; rx = mx; ry = my; dot.classList.add('vis'); ring.classList.add('vis'); }
    dot.style.transform = `translate3d(${mx}px,${my}px,0)`;
    const hit = e.target && e.target.closest && e.target.closest(INTERACTIVE);
    ring.classList.toggle('hov', !!hit);
    dot.classList.toggle('hov', !!hit);
  }, { passive: true });

  window.addEventListener('pointerdown', () => { ring.classList.add('clk'); dot.classList.add('clk'); }, { passive: true });
  window.addEventListener('pointerup',   () => { ring.classList.remove('clk'); dot.classList.remove('clk'); }, { passive: true });
  document.addEventListener('mouseleave', () => { visible = false; dot.classList.remove('vis'); ring.classList.remove('vis'); });

  (function loop() {
    rx += (mx - rx) * 0.22;
    ry += (my - ry) * 0.22;
    ring.style.transform = `translate3d(${rx}px,${ry}px,0)`;
    requestAnimationFrame(loop);
  })();
})();
