// A tarakasi (silver filigree) cursor: a brass thread that trails the pointer, a rosette that opens over
// anything you can press, and a small jhoti floor pattern wherever you click.
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const coarse = window.matchMedia('(pointer: coarse), (hover: none)').matches;
const DARK = '.section--emerald, .hero, .interlude, .site-footer, .chron-stage, .lightbox, .room-stage, .btn--primary, .nav-curtain, .cb-lb';
const PRESS = 'a, button, summary, label, .hotspot, .sharda-pin, .landmark-pin, .gallery-item, .cb-cover, .cb-ph, .cb-slot, [role="tab"]';
const LABELS = [
  ['.lightbox__nav', ''], ['.gallery-item', 'View'], ['.hotspot', 'Look'], ['.cb-cover', 'Open'], ['.cb-ph', 'Enlarge'],
  ['.landmark-pin, .spot-pill', 'Go'], ['.angle-thumb', 'Turn'], ['.leaflet-container', 'Drag']
];
const SNAP = '.hotspot, .landmark-pin, .nav-toggle, .lightbox__close, .guide-recall';

export function initCursor() {
  if (reduced) return;
  const canvas = document.createElement('canvas');
  canvas.className = 'fx-layer';
  canvas.setAttribute('aria-hidden', 'true');
  document.body.append(canvas);
  const ctx = canvas.getContext('2d');
  let w = 0;
  let h = 0;
  const size = () => {
    const d = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth; h = window.innerHeight;
    canvas.width = w * d; canvas.height = h * d;
    ctx.setTransform(d, 0, 0, d, 0, 0);
  };
  size();
  window.addEventListener('resize', size);

  const petals = [];
  const blooms = [];
  const thread = Array.from({ length: 20 }, () => ({ x: -99, y: -99 }));
  const m = { x: -99, y: -99, seen: false, energy: 0, dark: true };
  const ring = { x: -99, y: -99 };
  let snap = null;
  let running = false;

  const dot = document.getElementById('cursor-dot');
  const ringEl = document.getElementById('cursor-ring');
  const useCursor = !coarse && dot && ringEl;
  let label = null;

  window.addEventListener('sharda:petals', (e) => {
    const { x, y, n } = e.detail;
    for (let i = 0; i < n; i += 1) {
      const a = Math.random() * Math.PI * 2;
      const v = 60 + Math.random() * 190;
      petals.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 110, r: Math.random() * 6, vr: (Math.random() - 0.5) * 7, s: 4 + Math.random() * 5, life: 1.7 + Math.random() * 1.1, c: ['#e59a2f', '#d9772b', '#f0b94b', '#f7f1e3'][i % 4] });
    }
    wake();
  });
  window.addEventListener('pointerdown', (e) => {
    if (e.button) return;
    const dark = Boolean(e.target.closest?.(DARK));
    blooms.push({ x: e.clientX, y: e.clientY, t: 0, dark, r: Math.random() });
    if (blooms.length > 6) blooms.shift();
    wake();
  }, { passive: true });

  if (useCursor) {
    document.documentElement.classList.add('has-cursor');
    ringEl.innerHTML = `<svg viewBox="-30 -30 60 60">${Array.from({ length: 8 }, (_, i) => `<path transform="rotate(${i * 45})" d="M0 -11Q5.5 -19 0 -27Q-5.5 -19 0 -11Z"/>`).join('')}<circle class="cursor-ring__core" r="11"/></svg><span></span>`;
    label = ringEl.querySelector('span');

    window.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse') return;
      if (!m.seen) { thread.forEach((p) => { p.x = e.clientX; p.y = e.clientY; }); ring.x = e.clientX; ring.y = e.clientY; m.seen = true; }
      m.energy = Math.min(1, m.energy + Math.hypot(e.clientX - m.x, e.clientY - m.y) / 260);
      m.x = e.clientX; m.y = e.clientY;
      dot.style.transform = `translate3d(${m.x}px, ${m.y}px, 0) translate(-50%, -50%)`;
      wake();
    }, { passive: true });

    document.addEventListener('pointerover', (e) => {
      const t = e.target;
      if (!t.closest) return;
      const typing = Boolean(t.closest('input, textarea, select'));
      dot.style.opacity = typing ? '0' : '1';
      ringEl.style.opacity = typing ? '0' : '1';
      m.dark = Boolean(t.closest(DARK)) && !t.closest('.rules-card, .map-canvas, .guide-note, .cb-spread');
      document.documentElement.classList.toggle('cursor-on-dark', m.dark);
      ringEl.classList.toggle('is-hover', Boolean(t.closest(PRESS)) && !typing);
      const hit = LABELS.find(([s]) => t.closest(s));
      label.textContent = hit ? hit[1] : '';
      ringEl.classList.toggle('has-label', Boolean(hit?.[1]));
      snap = t.closest(SNAP);
    });
    document.documentElement.addEventListener('mouseleave', () => { dot.style.opacity = '0'; ringEl.style.opacity = '0'; m.energy = 0; });
    window.addEventListener('pointerdown', () => ringEl.classList.add('is-down'));
    window.addEventListener('pointerup', () => ringEl.classList.remove('is-down'));
    lamp();
    shine();
  }

  function wake() { if (!running) { running = true; prev = performance.now(); requestAnimationFrame(tick); } }
  let prev = 0;
  function tick(now) {
    const dt = Math.min((now - prev) / 1000, 0.04);
    prev = now;
    ctx.clearRect(0, 0, w, h);
    let busy = false;

    if (useCursor && m.seen) {
      let gx = m.x; let gy = m.y;
      if (snap && document.contains(snap)) { const r = snap.getBoundingClientRect(); gx = r.left + r.width / 2; gy = r.top + r.height / 2; }
      const k = 1 - Math.exp(-dt * 13);
      ring.x += (gx - ring.x) * k; ring.y += (gy - ring.y) * k;
      ringEl.style.transform = `translate3d(${ring.x}px, ${ring.y}px, 0) translate(-50%, -50%)`;
      thread[0].x = m.x; thread[0].y = m.y;
      for (let i = 1; i < thread.length; i += 1) {
        const f = 1 - Math.exp(-dt * (34 - i * 0.9));
        thread[i].x += (thread[i - 1].x - thread[i].x) * f;
        thread[i].y += (thread[i - 1].y - thread[i].y) * f;
      }
      m.energy *= Math.exp(-dt * 1.5);
      const tail = thread[thread.length - 1];
      const stretch = Math.hypot(tail.x - m.x, tail.y - m.y);
      if (stretch > 1.5) filigree(Math.min(1, stretch / 70));
      busy = stretch > 0.4 || Math.hypot(gx - ring.x, gy - ring.y) > 0.3 || Boolean(snap);
    }

    for (let i = blooms.length - 1; i >= 0; i -= 1) {
      const b = blooms[i];
      b.t += dt / 0.95;
      if (b.t >= 1) blooms.splice(i, 1); else jhoti(b);
    }
    for (let i = petals.length - 1; i >= 0; i -= 1) {
      const p = petals[i];
      p.life -= dt;
      if (p.life <= 0) { petals.splice(i, 1); continue; }
      p.vx *= Math.exp(-dt * 1.5); p.vy = p.vy * Math.exp(-dt * 1.5) + 210 * dt;
      p.x += (p.vx + Math.sin(p.life * 5 + p.s) * 26) * dt; p.y += p.vy * dt; p.r += p.vr * dt;
      ctx.save();
      ctx.globalAlpha = Math.min(1, p.life * 1.6);
      ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.scale(1, 0.55 + 0.45 * Math.sin(p.life * 6 + p.s));
      ctx.beginPath(); ctx.moveTo(0, -p.s); ctx.quadraticCurveTo(p.s * 0.95, 0, 0, p.s); ctx.quadraticCurveTo(-p.s * 0.95, 0, 0, -p.s);
      ctx.fillStyle = p.c; ctx.fill();
      ctx.restore();
    }
    if (busy || blooms.length || petals.length) requestAnimationFrame(tick);
    else { running = false; ctx.clearRect(0, 0, w, h); }
  }

  /* two brass wires twisting round each other, with granules at the crossings */
  function filigree(alpha) {
    const n = thread.length;
    const pts = [[], []];
    for (let i = 0; i < n; i += 1) {
      const a = thread[Math.max(0, i - 1)];
      const b = thread[Math.min(n - 1, i + 1)];
      const d = Math.hypot(b.x - a.x, b.y - a.y) || 1;
      const amp = Math.sin(i * 0.95) * 5.2 * Math.min(1, i / 4) * (1 - i / n) * Math.min(1, d / 9);
      const nx = -(b.y - a.y) / d; const ny = (b.x - a.x) / d;
      pts[0].push([thread[i].x + nx * amp, thread[i].y + ny * amp]);
      pts[1].push([thread[i].x - nx * amp, thread[i].y - ny * amp]);
    }
    const colour = m.dark ? '#e3c085' : '#96702f';
    ctx.strokeStyle = colour; ctx.fillStyle = colour; ctx.lineCap = 'round';
    pts.forEach((line) => {
      for (let i = 1; i < n - 1; i += 1) {
        ctx.globalAlpha = alpha * (1 - i / n) * 0.9;
        ctx.lineWidth = 1.5 * (1 - i / n) + 0.35;
        const p = line[i - 1]; const q = line[i]; const r = line[i + 1];
        ctx.beginPath(); ctx.moveTo((p[0] + q[0]) / 2, (p[1] + q[1]) / 2); ctx.quadraticCurveTo(q[0], q[1], (q[0] + r[0]) / 2, (q[1] + r[1]) / 2); ctx.stroke();
      }
    });
    for (let i = 3; i < n - 2; i += 3) {
      ctx.globalAlpha = alpha * (1 - i / n);
      ctx.beginPath(); ctx.arc(thread[i].x, thread[i].y, 1.9 * (1 - i / n) + 0.5, 0, 7); ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  /* the rice-paste patterns drawn on Odia thresholds */
  function jhoti(b) {
    const grow = 1 - Math.pow(1 - b.t, 3);
    ctx.save();
    ctx.translate(b.x, b.y); ctx.rotate(b.r + grow * 0.5);
    ctx.globalAlpha = (1 - b.t) * 0.95;
    ctx.strokeStyle = b.dark ? '#f5efe6' : '#a63a28'; ctx.fillStyle = ctx.strokeStyle; ctx.lineWidth = 1.4;
    for (let i = 0; i < 8; i += 1) {
      ctx.rotate(Math.PI / 4);
      const a = 9 * grow; const c = 27 * grow;
      ctx.beginPath(); ctx.moveTo(0, -a); ctx.quadraticCurveTo(7 * grow, -(a + c) / 2, 0, -c); ctx.quadraticCurveTo(-7 * grow, -(a + c) / 2, 0, -a); ctx.stroke();
      ctx.beginPath(); ctx.arc(0, -36 * grow, 1.6, 0, 7); ctx.fill();
    }
    ctx.restore();
  }

  /* hero: the pointer carries a lamp through the darkened room */
  function lamp() {
    const hero = document.getElementById('hero');
    const img = hero?.querySelector('.hero__bg img');
    if (!img) return;
    const lit = document.createElement('div');
    lit.className = 'hero__lamp';
    const copy = img.cloneNode();
    copy.removeAttribute('fetchpriority');
    lit.append(copy);
    hero.querySelector('.hero__bg').append(lit);
    const p = { x: 0.6, y: 0.5, tx: 0.6, ty: 0.5 };
    let on = false;
    const run = () => {
      p.x += (p.tx - p.x) * 0.09; p.y += (p.ty - p.y) * 0.09;
      lit.style.setProperty('--lx', `${p.x * 100}%`); lit.style.setProperty('--ly', `${p.y * 100}%`);
      if (on || Math.abs(p.tx - p.x) > 0.001) requestAnimationFrame(run);
    };
    hero.addEventListener('pointermove', (e) => {
      const r = hero.getBoundingClientRect();
      p.tx = (e.clientX - r.left) / r.width; p.ty = (e.clientY - r.top) / r.height;
      if (!on) { on = true; lit.classList.add('is-lit'); requestAnimationFrame(run); }
    }, { passive: true });
    hero.addEventListener('pointerleave', () => { on = false; lit.classList.remove('is-lit'); });
  }

  /* gallery frames and rule cards catch the light where the pointer is */
  function shine() {
    document.addEventListener('pointermove', (e) => {
      const el = e.target.closest?.('.gallery-item, .rule-item');
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty('--gx', `${e.clientX - r.left}px`);
      el.style.setProperty('--gy', `${e.clientY - r.top}px`);
    }, { passive: true });
  }
}
