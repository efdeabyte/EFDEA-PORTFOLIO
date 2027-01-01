/* =====================================================================
   SCRIPT.JS - RENDER KONTEN PORTOFOLIO Fanda Dwi A. DARI CONFIG (data.js)
   ===================================================================== */
const $  = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const C_ = CONFIG;
const esc = t => String(t ?? '').replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const ARROW_S = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';

document.title = C_.siteTitle;

/* ---------- Sound Controller (minimalist, clean, harmonious UI tones) ---------- */
window.ac = null;
window.soundOn = false;
try { window.soundOn = localStorage.getItem('pf-sound') === '1'; } catch (e) {}
function initAudio() {
  if (!window.ac) {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (Ctx) window.ac = new Ctx();
  }
  if (window.ac && window.ac.state === 'suspended') window.ac.resume().catch(() => {});
}
const SOUND_PROFILES = {
  nav:    { f1: 900, f2: 420, dur: 0.09, gain: 0.055 },
  card:   { f1: 900, f2: 420, dur: 0.09, gain: 0.060 },
  detail: { f1: 900, f2: 420, dur: 0.09, gain: 0.060 },
  action: { f1: 900, f2: 420, dur: 0.09, gain: 0.055 },
};
window.playUiTone = (kind = 'action') => {
  if (!window.soundOn) return;
  try {
    initAudio();
    if (!window.ac) return;
    const p = typeof kind === 'string' ? (SOUND_PROFILES[kind] || SOUND_PROFILES.action) : SOUND_PROFILES.action;
    const o = window.ac.createOscillator();
    const g = window.ac.createGain();
    const t = window.ac.currentTime;
    o.type = 'sine';
    o.frequency.setValueAtTime(p.f1, t);
    o.frequency.exponentialRampToValueAtTime(p.f2, t + p.dur);
    g.gain.setValueAtTime(p.gain, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + p.dur + 0.02);
    o.connect(g).connect(window.ac.destination);
    o.start(t);
    o.stop(t + p.dur + 0.03);
  } catch (e) {}
};

/* ---------- Navigation + Terminal Brand + Sound Toggle ---------- */
const NAV_ICONS = {
  '#home':        '<path d="M3 11.5 12 4l9 7.5"/><path d="M5 10v10h5v-6h4v6h5V10"/>',
  '#about':       '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  '#education':   '<path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>',
  '#achievement': '<path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/>',
  '#contact':     '<rect x="2" y="4" width="20" height="16" rx="3"/><path d="m22 7-10 6L2 7"/>',
};
const SND_ON_IC = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>';
const SND_OFF_IC = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>';

$('#nav').innerHTML =
  `<span class="nav-brand">${esc(C_.brand)}</span>` +
  C_.nav.map((n, i) =>
    `<a href="${esc(n.target)}"${i === 0 ? ' class="on"' : ''} aria-label="${esc(n.label)}" title="${esc(n.label)}"><svg class="nav-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${NAV_ICONS[n.target] || '<circle cx="12" cy="12" r="3"/>'}</svg><span>${esc(n.label)}</span></a>`
  ).join('') +
  `<button id="snd" type="button" class="${window.soundOn ? 'on' : ''}" aria-label="${L.lang === 'en' ? 'Toggle sound effects' : 'Aktifkan/matikan efek suara'}" title="${L.lang === 'en' ? 'Sound' : 'Suara'}">${window.soundOn ? SND_ON_IC : SND_OFF_IC}</button>`;

const sndBtn = $('#snd');
sndBtn.addEventListener('click', () => {
  window.soundOn = !window.soundOn;
  try { localStorage.setItem('pf-sound', window.soundOn ? '1' : '0'); } catch (e) {}
  sndBtn.classList.toggle('on', window.soundOn);
  sndBtn.innerHTML = window.soundOn ? SND_ON_IC : SND_OFF_IC;
  if (window.soundOn) window.playUiTone('action');
});

/* Floating Theme + Language Bar */
(() => {
  const bar = document.createElement('div');
  bar.className = 'tb';
  const themeTitle = () => L.theme === 'dark' ? L.t('themeLight') : L.t('themeDark');
  bar.innerHTML = `
    <div class="tb-lang" role="group" aria-label="${esc(L.t('langAria'))}">
      <button type="button" data-l="id" class="${L.lang === 'id' ? 'on' : ''}">ID</button>
      <button type="button" data-l="en" class="${L.lang === 'en' ? 'on' : ''}">EN</button>
    </div>
    <button type="button" class="tb-theme" aria-label="${esc(themeTitle())}" title="${esc(themeTitle())}" aria-pressed="${L.theme === 'light'}">
      <svg class="i-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32 1.41-1.41"/></svg>
      <svg class="i-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>
    </button>`;
  document.body.appendChild(bar);
  bar.querySelectorAll('[data-l]').forEach(b => b.addEventListener('click', () => { window.playUiTone('action'); L.setLang(b.dataset.l); }));
  const tBtn = bar.querySelector('.tb-theme');
  tBtn.addEventListener('click', () => {
    window.playUiTone('action');
    L.toggleTheme();
    tBtn.setAttribute('aria-pressed', L.theme === 'light');
    tBtn.setAttribute('aria-label', themeTitle());
    tBtn.setAttribute('title', themeTitle());
  });
})();

/* ---------- Shared Icons ---------- */
const ICONS = {
  instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><path d="M17.5 6.5h.01"/></svg>',
  linkedin:  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>',
  email:     '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="3"/><path d="m22 7-10 6L2 7"/></svg>',
};

/* ---------- 1. HERO ---------- */
const H = C_.hero, AV = H.availability || {}, CV = H.buttonCV || null;
const AVAIL_HTML = AV.enabled === false ? '' : `<a class="avail" href="${esc(AV.target || '#contact')}"><i class="dot" aria-hidden="true"></i>${esc(AV.label)}</a>`;
$('#hero-text').innerHTML = `
  ${AVAIL_HTML ? AVAIL_HTML.replace('class="avail"', 'class="avail avail-top"') : ''}
  <h1 style="min-height:2.2em" aria-label="${esc(C_.name)}"><span class="grad" id="typed-h">${esc(H.greetings[0])}</span><span class="caret caret-h" aria-hidden="true"></span></h1>
  <div class="sub" style="min-height:1.6em"><span id="typed">${esc(H.subtitles[0])}</span><span class="caret" aria-hidden="true"></span></div>
  <p>${esc(H.text).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')}</p>
  <div class="row">
    <a class="btn" href="${esc(H.buttonPrimary.target)}">${esc(H.buttonPrimary.label)}</a>
    <a class="btn o" href="${esc(H.buttonSecondary.target)}">${esc(H.buttonSecondary.label)}</a>
    ${CV ? `<button class="btn o" type="button" id="btn-cv">${esc(CV.label)}</button>` : ''}
  </div>
  <div class="find">FIND ME ${C_.socials.map(s => {
    const ext = /^https?:/i.test(s.url);
    return `<a href="${esc(s.url)}"${ext ? ' target="_blank" rel="noopener noreferrer"' : ''} aria-label="${esc(s.name)}" title="${esc(s.name)}">${ICONS[s.name.toLowerCase()] || esc(s.name)}</a>`;
  }).join('')}${AVAIL_HTML}</div>`;

if (CV) {
  const cvModal = document.createElement('div');
  cvModal.className = 'cv-modal';
  cvModal.id = 'cv-modal';
  cvModal.setAttribute('role', 'dialog');
  cvModal.setAttribute('aria-modal', 'true');
  cvModal.setAttribute('aria-labelledby', 'cv-modal-title');
  cvModal.hidden = true;
  cvModal.innerHTML = `
    <div class="cv-modal-card">
      <button class="cv-modal-close" type="button" id="cv-modal-close" aria-label="${esc(L.t('close'))}">×</button>
      <h3 id="cv-modal-title">${esc(CV.modalTitle)}</h3>
      <p>${esc(CV.modalText)}</p>
    </div>`;
  document.body.appendChild(cvModal);
  let cvAvailable = false;
  if (CV.url && /^https?:$/i.test(location.protocol)) {
    fetch(CV.url, { method: 'HEAD', cache: 'no-store' })
      .then(res => {
        const type = (res.headers.get('content-type') || '').toLowerCase();
        cvAvailable = res.ok && !type.includes('text/html');
      })
      .catch(() => { cvAvailable = false; });
  }
  const openCv = () => {
    window.playUiTone('action');
    if (CV.url && cvAvailable) {
      window.open(CV.url, '_blank', 'noopener,noreferrer');
      return;
    }
    cvModal.hidden = false;
    requestAnimationFrame(() => cvModal.classList.add('open'));
    document.getElementById('cv-modal-close')?.focus();
  };
  const closeCv = () => {
    cvModal.classList.remove('open');
    setTimeout(() => { if (!cvModal.classList.contains('open')) cvModal.hidden = true; }, 220);
  };
  $('#btn-cv')?.addEventListener('click', openCv);
  cvModal.querySelector('#cv-modal-close')?.addEventListener('click', closeCv);
  cvModal.addEventListener('click', e => { if (e.target === cvModal) closeCv(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !cvModal.hidden) closeCv(); });
}

/* ---------- 2. ABOUT ME (2 Columns: Text + Hand-Drawn Pencil Sketch / 3D Color Photo) ---------- */
const A = C_.about;
const aboutHeadingText = A.heading || 'TENTANG SAYA';
const aboutHeadingEl = $('#about-heading');
aboutHeadingEl.classList.add('sec-in', 'scroll-type-heading');
aboutHeadingEl.setAttribute('aria-label', aboutHeadingText);
aboutHeadingEl.innerHTML = `<span class="st-text"></span><span class="caret st-caret" aria-hidden="true"></span>`;

$('#about-card').innerHTML = (A.paragraphs || []).map((p, idx) =>
  `<p class="about-p" style="font-size:16.5px;line-height:1.8;color:var(--tx);opacity:.92;${idx < A.paragraphs.length - 1 ? 'margin-bottom:16px' : ''}">${esc(p)}</p>`
).join('');

const aboutPhoto = $('#about-photo');
aboutPhoto.classList.add('has-sketch');
aboutPhoto.innerHTML = `<img class="about-real" src="${esc(A.photo)}" alt="${esc(C_.name)}" loading="lazy"><img class="about-sketch" src="${esc(A.sketchPhoto || A.photo)}" alt="" aria-hidden="true" loading="lazy"><span class="about-glint" aria-hidden="true"></span>`;

let photoTouch = null, skipPhotoClick = false;
function toggleAboutPhoto() {
  window.playUiTone('card');
  aboutPhoto.classList.toggle('color');
}
aboutPhoto.addEventListener('pointerdown', e => {
  if (e.pointerType === 'mouse' || e.button > 0) return;
  photoTouch = { id: e.pointerId, x: e.clientX, y: e.clientY, moved: false };
}, { passive: true });
aboutPhoto.addEventListener('pointermove', e => {
  if (!photoTouch || e.pointerId !== photoTouch.id || photoTouch.moved) return;
  if (Math.hypot(e.clientX - photoTouch.x, e.clientY - photoTouch.y) > 10) photoTouch.moved = true;
}, { passive: true });
aboutPhoto.addEventListener('pointercancel', e => {
  if (photoTouch && e.pointerId === photoTouch.id) photoTouch = null;
}, { passive: true });
window.addEventListener('scroll', () => {
  if (photoTouch) photoTouch.moved = true;
}, { passive: true });
aboutPhoto.addEventListener('pointerup', e => {
  if (!photoTouch || e.pointerId !== photoTouch.id) return;
  const g = photoTouch;
  photoTouch = null;
  if (g.moved || Math.hypot(e.clientX - g.x, e.clientY - g.y) > 10) {
    skipPhotoClick = true;
    setTimeout(() => { skipPhotoClick = false; }, 400);
    return;
  }
  const r = aboutPhoto.getBoundingClientRect();
  const inside = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
  if (!inside) return;
  skipPhotoClick = true;
  setTimeout(() => { skipPhotoClick = false; }, 400);
  toggleAboutPhoto();
}, { passive: true });
aboutPhoto.addEventListener('click', () => {
  if (skipPhotoClick) { skipPhotoClick = false; return; }
  toggleAboutPhoto();
});
aboutPhoto.addEventListener('keydown', e => {
  if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggleAboutPhoto(); }
});

/* Shared scroll-linked typing animation (exact About Me behavior reused on all main section headings) */
const _typeHeadings = [];
let _typeRaf = 0;
function _updateAllTyping() {
  _typeRaf = 0;
  const vh = window.innerHeight || 800;
  const maxScroll = Math.max(0, document.documentElement.scrollHeight - vh);
  const nearBottom = window.scrollY >= maxScroll - 24;
  for (const item of _typeHeadings) {
    const rect = item.sectionEl.getBoundingClientRect();
    let progress;
    if (nearBottom && rect.top < vh * 0.96) {
      progress = 1;
    } else {
      const start = vh * 0.92;
      const end = vh * (vh < 720 ? 0.45 : 0.34);
      progress = Math.max(0, Math.min(1, (start - rect.top) / Math.max(1, start - end)));
    }
    const count = Math.round(progress * item.text.length);
    const next = item.text.slice(0, count);
    if (item.stText.textContent !== next) item.stText.textContent = next;
  }
}
function _scheduleTyping() {
  if (!_typeRaf) _typeRaf = requestAnimationFrame(_updateAllTyping);
}
window.addEventListener('scroll', _scheduleTyping, { passive: true });
window.addEventListener('resize', _scheduleTyping, { passive: true });

function bindScrollTypeHeading(headingEl, sectionEl, text) {
  if (!headingEl || !sectionEl || !text) return;
  headingEl.classList.add('sec-in', 'scroll-type-heading');
  headingEl.setAttribute('aria-label', text);
  headingEl.innerHTML = `<span class="st-text"></span><span class="caret st-caret" aria-hidden="true"></span>`;
  const stText = headingEl.querySelector('.st-text');
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    stText.textContent = text;
    return;
  }
  _typeHeadings.push({ sectionEl, stText, text });
  _scheduleTyping();
}

bindScrollTypeHeading(aboutHeadingEl, $('#about'), aboutHeadingText);

/* ---------- 3. EDUCATION (Timeline) ---------- */
const E = C_.education;
bindScrollTypeHeading($('#education-heading'), $('#education'), E.heading);
$('#edu').innerHTML = `<div class="edu-tl">${(E.items || []).map(item => `
  <article class="edu-item">
    <span class="edu-dot" aria-hidden="true"></span>
    ${item.logo ? `<img class="edu-logo" src="${esc(item.logo)}" alt="${esc(item.title)}" loading="lazy">` : ''}
    <div class="edu-info">
      ${item.years ? `<span class="edu-years">${esc(item.years)}</span>` : ''}
      <h3>${esc(item.title)}</h3>
      ${item.major ? `<div class="edu-major">${esc(item.major)}</div>` : ''}
      ${item.location ? `<div class="edu-loc">${esc(item.location)}</div>` : ''}
    </div>
  </article>`).join('')}</div>`;

/* ---------- 4. ACHIEVEMENT (Stats + 3 Large Cards) ---------- */
const ACH = C_.achievement;
bindScrollTypeHeading($('#achievement-heading'), $('#achievement'), ACH.heading);
$('#ach-stats').innerHTML = (ACH.stats || []).map(st => `
  <div class="ach-stat">
    <b>${esc(st.value)}</b>
    <span>${esc(st.label)}</span>
  </div>`).join('');
$('#ach-grid').innerHTML = (ACH.cards || []).map(c => `
  <a class="ach-card" href="${esc(c.href)}">
    <div>
      <div class="ach-kicker">${esc(c.kicker)}</div>
      <h3>${esc(c.title)}</h3>
      <p>${esc(c.desc)}</p>
    </div>
    <span class="ach-cta">${esc(c.cta)} ${ARROW_S}</span>
  </a>`).join('');

/* ---------- 5. CONTACT (Form + Platform-only Social Cards) ---------- */
const CT = C_.contact;
bindScrollTypeHeading($('#contact-heading'), $('#contact'), CT.heading);
$('#contact-box').className = 'contact-wrap';
$('#contact-box').innerHTML = `
  <div class="card">
    <p style="margin-bottom:16px;text-align:left">${esc(CT.text)}</p>
    <form class="contact-form" id="contact-form">
      <div>
        <label for="cf-name">${esc(CT.nameLabel)}</label>
        <input id="cf-name" type="text" required placeholder="${esc(CT.namePh)}">
      </div>
      <div>
        <label for="cf-email">${esc(CT.emailLabel)}</label>
        <input id="cf-email" type="email" required placeholder="${esc(CT.emailPh)}">
      </div>
      <div>
        <label for="cf-msg">${esc(CT.msgLabel)}</label>
        <textarea id="cf-msg" required placeholder="${esc(CT.msgPh)}"></textarea>
      </div>
      <button class="btn" type="submit">${esc(CT.submitLabel)}</button>
    </form>
  </div>
  <div class="contact-cards-col">
    ${(CT.items || []).map(item => `
      <a class="contact-item" href="${esc(item.url)}"${item.external ? ' target="_blank" rel="noopener noreferrer"' : ''}>
        <span class="contact-ic">${ICONS[item.name.toLowerCase()] || ''}</span>
        <span class="contact-meta">
          <b>${esc(item.name)}</b>
        </span>
      </a>`).join('')}
  </div>`;

$('#contact-form').addEventListener('submit', e => {
  e.preventDefault();
  window.playUiTone('action');
  const name = $('#cf-name').value.trim();
  const email = $('#cf-email').value.trim();
  const msg = $('#cf-msg').value.trim();
  if (!name || !email || !msg) return;
  const subj = encodeURIComponent(`[Portfolio] Message from ${name}`);
  const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${msg}`);
  window.location.href = `mailto:fandadwi72@gmail.com?subject=${subj}&body=${body}`;
});

/* ---------- 6. FOOTER (Two-sided: Copyright left, Back to Top right) ---------- */
$('#footer').innerHTML = `
  <span>${esc(C_.footer.copyright)}</span>
  <a class="footer-top" href="#home" id="footer-top">${esc(C_.footer.topLabel)}</a>`;
$('#footer-top').addEventListener('click', e => {
  e.preventDefault();
  window.playUiTone('nav');
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ---------- Global Section Scroll Reveal, Supporting Text Reveal & About Paragraph Stagger ---------- */
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const secIo = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (en.isIntersecting) { en.target.classList.add('sec-visible'); secIo.unobserve(en.target); }
    });
  }, { threshold: 0.12 });
  $$('main > section').forEach(sec => {
    if (sec.id === 'home') sec.classList.add('sec-visible');
    else secIo.observe(sec);
  });

  const pIo = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (en.isIntersecting) {
        $$('#about-card .about-p').forEach((p, idx) => {
          p.style.transitionDelay = (idx * 160) + 'ms';
          p.classList.add('p-in');
        });
        pIo.unobserve(en.target);
      }
    });
  }, { threshold: 0.2 });
  const aboutCard = $('#about-card');
  if (aboutCard) pIo.observe(aboutCard);

  const txtTargets = $$('.edu-info > *, .ach-stat b, .ach-stat span, .ach-card h3, .ach-card p, .ach-kicker, .ach-cta, #contact-box p, .contact-item');
  const txtIo = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (en.isIntersecting) { en.target.classList.add('txt-in'); txtIo.unobserve(en.target); }
    });
  }, { threshold: 0.1 });
  txtTargets.forEach((el, idx) => {
    el.classList.add('txt-anim');
    el.style.transitionDelay = Math.min((idx % 5) * 70, 280) + 'ms';
    txtIo.observe(el);
  });
} else {
  $$('section > h2').forEach(h => h.classList.add('sec-in'));
  $$('main > section').forEach(sec => sec.classList.add('sec-visible'));
  $$('#about-card .about-p').forEach(p => p.classList.add('p-in'));
}

/* ---------- Sound hooks on nav, detail cards, buttons ---------- */
document.addEventListener('click', e => {
  if (e.target.closest('nav a')) window.playUiTone('nav');
  else if (e.target.closest('.ach-card')) window.playUiTone('detail');
  else if (e.target.closest('.btn, .contact-item')) window.playUiTone('action');
});

/* ---------- Scroll Spy for Navigation (rAF throttled) ---------- */
const navLinks = $$('#nav a');
const sections = navLinks.map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean);
let spyRaf = 0;
const updateSpy = () => {
  spyRaf = 0;
  const y = window.scrollY + 180;
  let active = sections[0]?.id;
  for (const s of sections) if (s.offsetTop <= y) active = s.id;
  navLinks.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + active));
};
const onScroll = () => { if (!spyRaf) spyRaf = requestAnimationFrame(updateSpy); };
window.addEventListener('scroll', onScroll, { passive: true });
updateSpy();
