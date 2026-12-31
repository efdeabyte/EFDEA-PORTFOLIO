/* =====================================================================
   LATAR.JS - THEME-AWARE CRIMSON & CHARCOAL SUBTLE NETWORK BACKGROUND
   ===================================================================== */
(() => {
  const cv = document.getElementById('bg');
  if (!cv) return;
  const CFG = (typeof CONFIG !== 'undefined' && CONFIG.background) || {};
  if (CFG.enabled === false) { cv.style.display = 'none'; return; }

  const ctx = cv.getContext('2d');
  const maxDist = CFG.lineDistance || 135;
  const density = CFG.density || 0.85;
  const speed   = CFG.speed || 1.6;
  const still   = matchMedia('(prefers-reduced-motion: reduce)').matches;

  let W = 0, H = 0, dots = [], raf = 0;
  const rnd = (a, b) => a + Math.random() * (b - a);

  function palette() {
    const light = document.documentElement.getAttribute('data-theme') === 'light';
    return light
      ? { dot: '181, 18, 36', sec: '80, 80, 85', lineAlpha: 0.10, dotAlpha: 0.35 }
      : { dot: '229, 57, 69', sec: '160, 160, 168', lineAlpha: 0.12, dotAlpha: 0.42 };
  }

  function resize(force) {
    const newW = innerWidth, newH = innerHeight;
    if (!force && W && Math.abs(newW - W) <= 2 && Math.abs(newH - H) <= 120) return;
    const isMob = newW <= 820;
    const dpr = Math.min(window.devicePixelRatio || 1, isMob ? 1.25 : 1.75);
    W = newW; H = newH;
    cv.width = W * dpr; cv.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const maxDots = isMob ? 28 : 85;
    const n = Math.min(maxDots, Math.round((W * H) / (isMob ? 30000 : 24000) * density));
    dots = Array.from({ length: n }, (_, i) => ({
      x: rnd(0, W), y: rnd(0, H),
      vx: rnd(-.11, .11), vy: rnd(-.11, .11),
      r: rnd(.8, 1.7), a: rnd(.25, .65),
      red: i % 3 !== 0,
    }));
    draw();
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);
    const pal = palette();
    for (let i = 0; i < dots.length; i++) {
      const p = dots[i];
      for (let j = i + 1; j < dots.length; j++) {
        const q = dots[j], dx = p.x - q.x, dy = p.y - q.y, d = Math.hypot(dx, dy);
        if (d < maxDist) {
          ctx.strokeStyle = `rgba(${pal.dot},${(1 - d / maxDist) * pal.lineAlpha})`;
          ctx.lineWidth = 1;
          ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
        }
      }
    }
    for (const p of dots) {
      ctx.fillStyle = `rgba(${p.red ? pal.dot : pal.sec},${p.a * (p.red ? 1 : 0.7) * (pal.dotAlpha / 0.4)})`;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.2832); ctx.fill();
    }
  }

  function tick() {
    for (const p of dots) {
      p.x += p.vx * speed; p.y += p.vy * speed;
      if (p.x < -10) p.x = W + 10; else if (p.x > W + 10) p.x = -10;
      if (p.y < -10) p.y = H + 10; else if (p.y > H + 10) p.y = -10;
    }
    draw();
    raf = requestAnimationFrame(tick);
  }

  let rzRaf = 0;
  addEventListener('resize', () => { cancelAnimationFrame(rzRaf); rzRaf = requestAnimationFrame(() => resize(false)); }, { passive: true });
  addEventListener('pf:theme', draw);
  document.addEventListener('visibilitychange', () => {
    cancelAnimationFrame(raf);
    if (!document.hidden && !still) tick();
  });
  resize(true);
  if (!still) tick();
})();
