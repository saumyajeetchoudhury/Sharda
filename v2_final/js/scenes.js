// Page-wide set pieces for Sharda. Everything here is decoration: the page reads fine without it.
import { rosette, svg, dayDial, seal } from './ornaments.js';

const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
const SHAPES = 'path, circle';

/* ---------- Hero edge: the house mark settles and two brass rules draw outward from it, once ---------- */
export function heroEdgeScene(gsap, ScrollTrigger) {
  const edge = document.querySelector('.hero-edge');
  if (!edge) return;
  const mark = edge.querySelector('.hero-edge__mark');
  const rules = edge.querySelectorAll('.hero-edge__rule');
  gsap.set(mark, { autoAlpha: 0, y: 8 });
  gsap.set(rules, { scaleX: 0 });
  gsap.timeline({ scrollTrigger: { trigger: edge, start: 'top 90%', toggleActions: 'play none none none' } })
    .to(mark, { autoAlpha: 1, y: 0, duration: 0.7, ease: 'power2.out', clearProps: 'transform' })
    .to(rules, { scaleX: 1, duration: 0.9, ease: 'power3.out' }, '-=0.45');
}

/* ---------- Interlude: words light up as you read, photographs drift in arches ---------- */
export function interludeScene(gsap, SplitText) {
  const suite = document.getElementById('suite');
  if (!suite) return;
  const shot = (file, cls) => `<figure class="interlude__arch ${cls}"><img class="editorial-photo" src="${new URL(`../../photos/${encodeURIComponent(file)}`, import.meta.url).href}" alt="" loading="lazy" /></figure>`;
  let wheel = '';
  [190, 150, 96].forEach((r, i) => { wheel += rosette(200, 200, r, 16 - i * 4) + `<circle cx="200" cy="200" r="${r + 6}"/>`; });
  suite.insertAdjacentHTML('beforebegin', `<section class="interlude" aria-label="About the suite">
    ${svg('ornament interlude__wheel', '0 0 400 400', wheel)}
    ${shot('chambre-bed-to-lounge.webp', 'interlude__arch--l')}
    <p class="interlude__text">Tall green doors. A quiet reading room. Cool terrazzo underfoot, and afternoon sun falling through wrought-iron grilles.</p>
    ${shot('salon-vaulted-ceiling.webp', 'interlude__arch--r')}
    <p class="interlude__tag">Interiors by STHIRA Studio</p>
  </section>`);
  const section = document.querySelector('.interlude');
  const through = { trigger: section, start: 'top bottom', end: 'bottom top', scrub: 0.6 };
  const words = SplitText ? new SplitText(section.querySelector('.interlude__text'), { type: 'words' }).words : null;
  if (words) {
    gsap.fromTo(words, { opacity: 0.16, y: 10 }, {
      opacity: 1, y: 0, stagger: 0.1, ease: 'none',
      scrollTrigger: { trigger: section, start: 'top 70%', end: 'center 45%', scrub: true }
    });
  }
  const small = () => window.innerWidth <= 760;
  const travel = { trigger: section, start: 'top bottom', end: 'bottom top', scrub: 0.6, invalidateOnRefresh: true };
  gsap.fromTo('.interlude__wheel', { rotation: -60, scale: 0.8 }, { rotation: 60, scale: 1.15, ease: 'none', scrollTrigger: { ...through } });
  gsap.fromTo('.interlude__arch--l', { y: () => (small() ? 30 : 160) }, { y: () => (small() ? -30 : -160), ease: 'none', scrollTrigger: { ...travel } });
  gsap.fromTo('.interlude__arch--r', { y: () => (small() ? 40 : 260) }, { y: () => (small() ? -30 : -220), ease: 'none', scrollTrigger: { ...travel } });
  gsap.fromTo('.interlude__arch img', { scale: 1.4 }, { scale: 1.05, ease: 'none', scrollTrigger: { ...through } });
}

/* ---------- Headings and copy rise into place ---------- */
function headingScene(gsap, SplitText) {
  document.querySelectorAll('.section-title').forEach((title) => {
    if (!SplitText) return;
    const { words } = new SplitText(title, { type: 'words', mask: 'words' });
    gsap.from(words, {
      yPercent: 110, rotation: 6, duration: 1, ease: 'expo.out', stagger: 0.07,
      scrollTrigger: { trigger: title, start: 'top 90%', toggleActions: 'play none none none' }
    });
  });
  const soft = '.french-kicker, .section-lead:not(#rhythm-summary), .stay-form .field';
  document.querySelectorAll(soft).forEach((el) => {
    if (el.closest('.room-editorial')) return;
    gsap.from(el, { y: 36, autoAlpha: 0, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 94%', toggleActions: 'play none none none' } });
  });
}

/* ---------- Bhubaneswar: a torana draws itself, routes are inked, notes re-set ---------- */
function mapScene(gsap) {
  const section = document.getElementById('explore');
  if (!section) return;
  const frame = section.querySelector('.torana-frame');
  if (frame) {
    const q = (s) => frame.querySelectorAll(s);
    gsap.set(q('.tf-rosette .tf-ros'), { transformBox: 'fill-box', transformOrigin: '50% 50%' });
    const tl = gsap.timeline({ scrollTrigger: { trigger: section, start: 'top 85%', end: 'top 15%', scrub: 0.6 } });
    tl.fromTo(q('.tf-lintels path'), { drawSVG: '50% 50%' }, { drawSVG: '0% 100%', stagger: 0.12, ease: 'none', duration: 1 })
      .fromTo(q('.tf-arch path'), { drawSVG: '0% 0%' }, { drawSVG: '0% 100%', stagger: 0.1, ease: 'none', duration: 1.2 }, '-=0.5')
      .fromTo(q('.tf-detail'), { autoAlpha: 0 }, { autoAlpha: 0.85, ease: 'none', duration: 0.8 }, '-=0.6')
      .fromTo(q('.tf-rosette'), { autoAlpha: 0 }, { autoAlpha: 1, ease: 'none', duration: 0.4 }, '-=0.5')
      .fromTo(q('.tf-ros'), { scale: 0.6 }, { scale: 1, ease: 'none', duration: 0.5 }, '<');
    gsap.fromTo(q('.tf-pillar'), { clipPath: 'inset(0 0 100% 0)' }, {
      clipPath: 'inset(0 0 0% 0)', duration: 1.8, ease: 'power2.inOut', stagger: 0.15, clearProps: 'clipPath',
      scrollTrigger: { trigger: section, start: 'top 55%', toggleActions: 'play none none none' }
    });
    gsap.fromTo(q('.tf-sillg'), { autoAlpha: 0 }, {
      autoAlpha: 1, duration: 1.2, ease: 'power2.out',
      scrollTrigger: { trigger: q('.tf-sill')[0], start: 'top 95%', toggleActions: 'play none none none' }
    });
  }
  gsap.from('.map-canvas', {
    clipPath: 'inset(0% 50% 0% 50%)', duration: 1.3, ease: 'expo.inOut', clearProps: 'clipPath',
    scrollTrigger: { trigger: '.map-canvas', start: 'top 85%', toggleActions: 'play none none none' }
  });
  // the road draws itself like ink; the dash is cleared afterwards so it stays crisp when the map is zoomed
  const ink = ({ paths = [], animate }) => {
    if (!animate) return;
    paths.forEach((p, i) => {
      if (!p || typeof p.getTotalLength !== 'function') return;
      const len = p.getTotalLength();
      gsap.fromTo(p, { strokeDasharray: len, strokeDashoffset: len },
        { strokeDashoffset: 0, duration: Math.min(2.2, 0.7 + len / 2600), ease: 'power2.inOut', delay: i * 0.05, overwrite: true, clearProps: 'strokeDasharray,strokeDashoffset' });
    });
  };
  document.addEventListener('sharda:route', (e) => {
    ink(e.detail);
    gsap.fromTo('.journal-card__meta, .journal-card__title, .journal-card__note, .journal-card__tip',
      { x: 40, autoAlpha: 0 },
      { x: 0, autoAlpha: 1, duration: 0.7, stagger: 0.07, ease: 'power3.out', overwrite: true, clearProps: 'transform' });
  });
}

/* ---------- Gallery: frames unveil from the sill up, with drifting photographs ---------- */
function galleryScene(gsap) {
  document.querySelectorAll('.gallery-item').forEach((item, i) => {
    const img = item.querySelector('img');
    const tl = gsap.timeline({ delay: (i % 4) * 0.09, scrollTrigger: { trigger: item, start: 'top 94%', toggleActions: 'play none none none' } });
    tl.fromTo(item, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.1, ease: 'expo.inOut', clearProps: 'clipPath' })
      .fromTo(img, { scale: 1.45 }, { scale: 1, duration: 1.5, ease: 'expo.out', clearProps: 'transform' }, 0.2);
    if (!fine) return;
    const rx = gsap.quickTo(item, 'rotationX', { duration: 0.5 });
    const ry = gsap.quickTo(item, 'rotationY', { duration: 0.5 });
    gsap.set(item, { transformPerspective: 900 });
    let r = null;
    item.addEventListener('pointerenter', () => { r = item.getBoundingClientRect(); });
    item.addEventListener('pointermove', (e) => {
      if (!r) r = item.getBoundingClientRect();
      ry(((e.clientX - r.left) / r.width - 0.5) * 7);
      rx(((e.clientY - r.top) / r.height - 0.5) * -7);
    });
    item.addEventListener('pointerleave', () => { r = null; rx(0); ry(0); });
  });
}

/* ---------- House rhythm: the sun travels and the sky changes with each tab ---------- */
function rhythmScene(gsap, ScrollTrigger) {
  const section = document.getElementById('rhythm');
  const tabs = section?.querySelector('.rhythm-tabs');
  if (!tabs) return;
  tabs.insertAdjacentHTML('beforebegin', dayDial());
  section.insertAdjacentHTML('afterbegin', '<div class="sky" aria-hidden="true"></div>');
  const sun = section.querySelector('.dial__sun');
  const trail = section.querySelector('.dial__trail');
  const rays = section.querySelector('.dial__rays');
  const sky = section.querySelector('.sky');
  const times = {
    morning: { t: 0.14, sky: 'rgba(200, 135, 91, 0.34)' },
    work: { t: 0.5, sky: 'rgba(212, 176, 120, 0.20)' },
    evening: { t: 0.88, sky: 'rgba(92, 62, 110, 0.42)' }
  };
  const state = { t: 0 };
  let active = 'morning';
  const place = () => {
    const a = Math.PI * (1 - state.t);
    sun.setAttribute('transform', `translate(${180 + 150 * Math.cos(a)} ${170 - 150 * Math.sin(a)})`);
    gsap.set(trail, { drawSVG: `0% ${state.t * 100}%` });
  };
  const go = (key) => {
    gsap.to(state, { t: times[key].t, duration: 1.4, ease: 'power3.inOut', onUpdate: place, overwrite: true });
    gsap.to(sky, { '--sky': times[key].sky, duration: 1.4 });
    gsap.fromTo('#rhythm-heading, #rhythm-summary, #rhythm-list li',
      { x: -34, autoAlpha: 0 },
      { x: 0, autoAlpha: 1, duration: 0.7, stagger: 0.07, ease: 'power3.out', delay: 0.2, overwrite: true, clearProps: 'transform' });
  };
  place();
  gsap.to(rays, { rotation: 360, duration: 24, repeat: -1, ease: 'none', svgOrigin: '0 0' });
  tabs.querySelectorAll('.rhythm-tab').forEach((b) => b.addEventListener('click', () => { active = b.dataset.rhythm; go(active); }));
  let entered = false;
  const enter = () => { if (!entered) { entered = true; go(active); } };
  ScrollTrigger.create({ trigger: section, start: 'top 60%', onEnter: enter, onEnterBack: enter });
  // the section height changes with the tab and the open answer
  document.addEventListener('sharda:rhythm', () => gsap.delayedCall(0.1, () => ScrollTrigger.refresh()));
}


/* ---------- Jali light: a lattice in the green sections that wakes under the pointer ---------- */
function jaliField(gsap, section) {
  if (!section) return;
  const canvas = document.createElement('canvas');
  canvas.className = 'jali';
  canvas.setAttribute('aria-hidden', 'true');
  section.prepend(canvas);
  const ctx = canvas.getContext('2d');
  const mouse = { x: -999, y: -999 };
  let pointer = null;
  let gap = 46;
  let w = 0; let h = 0; let view = 0; let visible = false; let drawn = 0;
  const STEPS = 10; // strokes are grouped by brightness and drawn together
  const size = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    w = section.clientWidth; h = section.clientHeight;
    view = Math.min(h, window.innerHeight + 2);
    gap = window.innerWidth < 700 ? 52 : 46;
    canvas.width = w * dpr; canvas.height = view * dpr;
    canvas.style.height = `${view}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  new ResizeObserver(size).observe(section);
  window.addEventListener('resize', size);
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(section);
  section.addEventListener('pointermove', (e) => { pointer = { x: e.clientX, y: e.clientY }; });
  section.addEventListener('pointerleave', () => { pointer = null; mouse.x = -999; mouse.y = -999; });
  gsap.ticker.add((time) => {
    if (!visible) return;
    const r = section.getBoundingClientRect();
    // the canvas is one screen tall and slides along with the part of the section on show
    const off = Math.round(Math.max(0, Math.min(h - view, -r.top)));
    const moved = off !== canvas.off;
    if (!moved && time - drawn < 0.03) return;
    drawn = time;
    if (moved) { canvas.off = off; canvas.style.transform = `translateY(${off}px)`; }
    if (pointer) { mouse.x = pointer.x - r.left; mouse.y = pointer.y - r.top; }
    const paths = Array.from({ length: STEPS }, () => null);
    const first = Math.max(0, Math.floor(off / (gap / 2)) - 1);
    for (let row = first, y = first * gap / 2; y < off + view + gap; row += 1, y += gap / 2) {
      for (let x = row % 2 ? gap / 2 : 0; x < w + gap; x += gap) {
        const near = Math.max(0, 1 - Math.hypot(x - mouse.x, y - mouse.y) / 190);
        const wave = (Math.sin(x * 0.008 + y * 0.011 - time * 1.1) + 1) / 2;
        const s = 2 + wave * 3 + near * 13;
        const light = 0.04 + wave * 0.1 + near * 0.5;
        const i = Math.min(STEPS - 1, Math.floor((light - 0.04) / 0.6 * STEPS * (light < 0.16 ? 2 : 1)));
        const p = paths[i] || (paths[i] = { d: new Path2D(), sum: 0, n: 0 });
        p.sum += light; p.n += 1;
        const cy = y - off;
        p.d.moveTo(x, cy - s);
        p.d.quadraticCurveTo(x, cy, x + s, cy);
        p.d.quadraticCurveTo(x, cy, x, cy + s);
        p.d.quadraticCurveTo(x, cy, x - s, cy);
        p.d.quadraticCurveTo(x, cy, x, cy - s);
      }
    }
    ctx.clearRect(0, 0, w, view);
    ctx.strokeStyle = '#d4b078';
    paths.forEach((p) => { if (p) { ctx.globalAlpha = p.sum / p.n; ctx.stroke(p.d); } });
  });
}

/* ---------- House rules: the folio unfolds and each icon is drawn by hand ---------- */
function rulesScene(gsap) {
  const card = document.querySelector('.rules-card');
  if (!card) return;
  gsap.fromTo(card, { rotationX: 24, y: 110, scale: 0.94, transformPerspective: 1400, transformOrigin: '50% 100%' },
    { rotationX: 0, y: 0, scale: 1, ease: 'none', clearProps: 'transform', scrollTrigger: { trigger: card.parentElement, start: 'top 95%', end: 'top 35%', scrub: 0.6 } });
  card.querySelectorAll('.rule-item').forEach((item, i) => {
    const tl = gsap.timeline({ delay: (i % 2) * 0.12, scrollTrigger: { trigger: item, start: 'top 102%', toggleActions: 'play none none none' } });
    tl.from(item.querySelector('.rule-item__icon'), { scale: 0, rotation: -120, duration: 0.8, ease: 'back.out(1.6)', clearProps: 'transform' })
      .fromTo(item.querySelectorAll('.rule-item__icon svg *'), { drawSVG: '0%' }, { drawSVG: '100%', duration: 0.9, stagger: 0.08, ease: 'power2.inOut' }, 0.15)
      .from(item.querySelector('.rule-item__body'), { x: 26, autoAlpha: 0, duration: 0.7, ease: 'power3.out', clearProps: 'transform' }, 0.1);
  });
}

/* ---------- Stay seal and the closing wordmark ---------- */
function closingScene(gsap, SplitText) {
  const lead = document.getElementById('stay-address');
  if (lead) {
    lead.insertAdjacentHTML('afterend', seal());
    const el = lead.nextElementSibling;
    gsap.to(el.querySelector('.seal__ring'), { rotation: 360, duration: 30, repeat: -1, ease: 'none', transformOrigin: '50% 50%' });
    gsap.fromTo(el.querySelectorAll(`.seal__art :is(${SHAPES})`), { drawSVG: '0%' },
      { drawSVG: '100%', duration: 1.4, stagger: { amount: 0.8 }, scrollTrigger: { trigger: el, start: 'top 92%', toggleActions: 'play none none none' } });
  }
  const footer = document.querySelector('.site-footer');
  if (!footer) return;
  footer.insertAdjacentHTML('afterbegin', '<div class="giant" aria-hidden="true">SHARDA</div>');
  if (!SplitText) return;
  const { chars } = new SplitText(footer.querySelector('.giant'), { type: 'chars' });
  gsap.from(chars, {
    yPercent: 105, rotation: 8, stagger: 0.08, ease: 'none',
    scrollTrigger: { trigger: footer, start: 'top 95%', end: 'bottom bottom', scrub: 0.6 }
  });
}

/* ---------- Page chrome: progress thread, tucking header, magnetic buttons ---------- */
function chrome(gsap, ScrollTrigger) {
  document.body.insertAdjacentHTML('beforeend', '<div class="thread" aria-hidden="true"></div>');
  gsap.fromTo('.thread', { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 0.3 } });
  const header = document.getElementById('site-header');
  ScrollTrigger.create({
    start: 0, end: 'max',
    onUpdate: (s) => header?.classList.toggle('is-tucked',
      s.direction === 1 && s.scroll() > window.innerHeight && !header.contains(document.activeElement)
        && document.getElementById('mobile-drawer')?.hidden !== false)
  });
  header?.addEventListener('focusin', () => header.classList.remove('is-tucked'));
  if (!fine) return;
  document.querySelectorAll('.hero__actions .btn, .header-actions .btn, .stay-actions .btn').forEach((btn) => {
    const x = gsap.quickTo(btn, 'x', { duration: 0.45, ease: 'power3' });
    const y = gsap.quickTo(btn, 'y', { duration: 0.45, ease: 'power3' });
    let r = null;
    btn.addEventListener('pointerenter', () => { r = btn.getBoundingClientRect(); });
    btn.addEventListener('pointermove', (e) => {
      if (!r) r = btn.getBoundingClientRect();
      x((e.clientX - r.left - r.width / 2) * 0.25);
      y((e.clientY - r.top - r.height / 2) * 0.4);
    });
    btn.addEventListener('pointerleave', () => { r = null; x(0); y(0); });
  });
}

export function lowerScenes(gsap, ScrollTrigger, SplitText) {
  const safe = (name, fn, onFail) => {
    try { fn(); } catch (err) { console.warn(`[sharda] ${name} skipped`, err); onFail?.(); }
  };
  safe('headings', () => headingScene(gsap, SplitText));
  safe('map', () => mapScene(gsap));
  safe('gallery', () => galleryScene(gsap));
  safe('rhythm', () => rhythmScene(gsap, ScrollTrigger), staticRhythm);
  safe('jali explore', () => jaliField(gsap, document.getElementById('explore')));
  safe('jali rhythm', () => jaliField(gsap, document.getElementById('rhythm')));
  safe('rules', () => rulesScene(gsap));
  safe('closing', () => closingScene(gsap, SplitText));
  safe('chrome', () => chrome(gsap, ScrollTrigger));
}


/* ---------- Still version of the day dial: reduced motion, or the animation libraries failed ---------- */
export function staticRhythm() {
  const section = document.getElementById('rhythm');
  const tabs = section?.querySelector('.rhythm-tabs');
  if (!tabs || section.querySelector('.dial')) return;
  tabs.insertAdjacentHTML('beforebegin', dayDial());
  const sun = section.querySelector('.dial__sun');
  const trail = section.querySelector('.dial__trail');
  const t = { morning: 0.14, work: 0.5, evening: 0.88 };
  const len = trail.getTotalLength();
  const place = (key) => {
    const a = Math.PI * (1 - t[key]);
    sun.setAttribute('transform', `translate(${180 + 150 * Math.cos(a)} ${170 - 150 * Math.sin(a)})`);
    trail.style.strokeDasharray = `${len * t[key]} ${len}`;
  };
  place('morning');
  tabs.querySelectorAll('.rhythm-tab').forEach((b) => b.addEventListener('click', () => place(b.dataset.rhythm)));
}
