// She steps out of the hero arch, takes on colour, and dances the visitor down the page.
// Where she stands is worked out live: she looks for empty space near whatever is being read.
import { createDancer, PHRASE, FIGURE_H } from './dancer.js?v=1';

const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const TAU = Math.PI * 2;

/* What she says, in page order. `at` is the element she is talking about. */
const STOPS = [
  { at: '#hero', slot: '.hero-dancer-frame img', pose: 'tribhanga', say: 'Namaskar, and welcome to Sharda. Scroll, and I will dance you through the house.' },
  { at: '.interlude', say: 'Read slowly. The words light up as you go.' },
  { at: '.suite-header', say: 'Three spaces: Le Salon, La Chambre and La Salle de Bain. Choose one here.' },
  { at: '#room-stage', say: 'Keep scrolling and the green doors open. Then touch a brass pin to learn about that corner.' },
  { at: '#room-angles', say: 'Want another angle? Pick a view.' },
  { at: '#explore-title', say: () => `This is our Bhubaneswar: ${$$('.spot-pill').length} places worth a slow visit.` },
  { at: '.map-canvas', say: 'Sharda is marked on the map. Drag it to wander the city.' },
  { at: '#spot-pills', say: 'Pick a place and I will trace the road to it from our door.' },
  { at: '.journal-card__actions', say: 'Ready to set out? This opens our door in Google Maps.' },
  { at: '.gallery-header', say: 'Candid photographs of the house. Filter them by room if you like.' },
  { at: '#gallery-grid', say: 'Choose any frame to see it full screen.' },
  { at: '.rhythm-main', slot: '.mascot-divider img', say: 'Move the sun. Morning, working hours and evening each have their own pace.' },
  { at: '.guest-block', slot: '.mascot-divider img', say: 'This is where our guests’ words will live.' },
  { at: '.faq', slot: '.mascot-divider img', say: 'The practical things. Tap a question to open it.' },
  { at: '.chron-head', say: 'Our guest book. Open it, or add a page from your own stay.' },
  { at: '#cb-stage', say: 'Tap the cover and the book opens.' },
  { at: '.rules-header', say: 'A few house rules, so that everyone rests well.' },
  { at: '.rules-grid', say: 'Quiet after 11 p.m., and please switch off the lights and AC when you leave.' },
  { at: '#stay-title', say: 'Found your dates? Let us plan it together.' },
  { at: '.stay-contacts', say: 'Prefer to talk? Call either number.' },
  { at: '#stay-form', say: 'Fill this in and your WhatsApp note writes itself.' },
  { at: '.stay-actions', say: 'Send the note to your host, or book through Airbnb, Booking.com or Agoda.' },
  { at: '.site-footer', pose: 'bow', say: 'Thank you for walking through the house with me. Come and stay soon.' }
];

/* Things she comments on when they are touched, focused or pointed at. */
const REMARKS = [
  ['.room-tab', { salon: 'Le Salon: armchairs, books and a green-framed window.', chambre: 'La Chambre: the king bed, a sofa corner and a study desk.', bain: 'La Salle de Bain: green tiles and a deep soaking tub.' }, 'room'],
  ['.rhythm-tab', { morning: 'Slow mornings. The kitchenette is a few steps away.', work: 'A desk for work, and the city for after.', evening: 'Evenings are for unwinding.' }, 'rhythm'],
  ['.hotspot', 'Each brass pin tells you about one thing in the room.'],
  ['.gallery-item', 'Click to see this one full screen.'],
  ['.chron-actions', 'Read other guests’ pages, or write your own.'],
  ['#checkin', 'Which day shall we expect you?'],
  ['#checkout', 'And when do you leave us?'],
  ['#guests', 'The suite is made for one or two.'],
  ['#purpose', 'Tell us what kind of stay it is.'],
  ['#notes', 'Early check-in or an airport transfer? Ask here.'],
  ['#whatsapp-btn', 'This opens WhatsApp with your note ready to send.'],
  ['#book-expand', 'Airbnb, Booking.com and Agoda are all in here.'],
  ['.header-actions .btn, .hero__actions .btn--ghost-light', 'This takes you straight to dates and booking.'],
  ['.hero__actions .btn--brass', 'Shall we? The suite is through here.']
];

const ON_TAP = [
  ['spin', 'That full turn is called a bhramari.'],
  ['tribhanga', 'Tribhanga: three bends, at the neck, the waist and the knee.'],
  ['chauka', 'And this square stance is called chauka.']
];

const SECTIONS = [['#suite', 'The Suite'], ['#explore', 'Bhubaneswar'], ['#gallery', 'Gallery'], ['#rhythm', 'House Rhythm'], ['#guestbook', 'Chronicles'], ['#house-rules', 'House Rules'], ['#stay', 'Plan Your Stay']];

const store = {
  get() { try { return localStorage.getItem('sharda-guide'); } catch { return null; } },
  set(v) { try { localStorage.setItem('sharda-guide', v); } catch { /* private mode */ } }
};

export async function initGuide() {
  if (reduced) return;
  const heroImg = $('.hero-dancer-frame img');
  if (!heroImg) return;

  const canvas = document.createElement('canvas');
  canvas.className = 'guide-figure';
  canvas.setAttribute('aria-hidden', 'true');
  const box = document.createElement('aside');
  box.className = 'guide-note';
  box.setAttribute('aria-label', 'Your dancing guide');
  box.innerHTML = `<p class="guide-note__text"></p>
    <div class="guide-note__row"><button type="button" class="guide-note__next"></button><button type="button" class="guide-note__rest">Hide guide</button></div>`;
  const recall = document.createElement('button');
  recall.type = 'button';
  recall.className = 'guide-recall';
  recall.setAttribute('aria-label', 'Bring back the dancing guide');
  document.body.append(canvas, box, recall);

  let dancer;
  try { dancer = await createDancer(canvas); } catch (err) {
    console.warn('[sharda] guide skipped', err);
    [canvas, box, recall].forEach((n) => n.remove());
    return;
  }
  const st = dancer.state;
  const text = $('.guide-note__text', box);
  const next = $('.guide-note__next', box);

  const small = () => window.innerWidth <= 760;
  const figureHeight = () => (small() ? clamp(window.innerHeight * 0.2, 126, 168) : clamp(window.innerHeight * 0.34, 210, 330));

  let baseH = 300;
  const measure = () => {
    baseH = Math.max(figureHeight(), ...$$('.hero-dancer-frame img, .mascot-divider img').map((i) => i.offsetHeight * (FIGURE_H / 800)));
    dancer.resize(Math.min(baseH, 520));
    baseH = Math.min(baseH, 520);
  };
  measure();

  /* ---- state ---- */
  const pos = { x: 0, y: 0, h: 200, vx: 0 };
  const goal = { x: 0, y: 0, h: 200 };
  let stop = null;
  let speaking = null; // element she is pointing at
  let side = 'left';
  let slotEl = null;
  let locked = false;
  let turnGoal = 0;
  let spins = 0;
  let hop = 0;
  let hopV = 0;
  let resting = store.get() === 'rest';
  let gone = resting ? 1 : 0; // 1 = off stage
  let awake = false; // set once she has taken on colour in the arch
  let pointUntil = 0;
  let remarkUntil = 0;
  let heldPose = null;
  let heldUntil = 0;
  let noteUntil = Infinity;
  let beat = 0;
  let scrollBank = 0;
  let lastScroll = window.scrollY;
  let scrollV = 0;
  let nextPlace = 0;
  let blinkAt = 2;
  let tap = 0;
  let clock = 0;
  const mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2 };

  const slotTarget = (img) => {
    const r = img.getBoundingClientRect();
    // the art is letter-boxed by object-fit, so work from its true drawn size
    const k = Math.min(r.width / 598, r.height / 800);
    const w = 598 * k;
    const h = 800 * k;
    return { x: r.left + (r.width - w) / 2 + 290 * k, y: r.top + (r.height - h) / 2 + 772 * k, h: FIGURE_H * k, r };
  };

  /* ---- finding somewhere to stand ---- */
  const OBSTACLES = 'main :is(.hero__place,.hero__logo,.leaflet-control-attribution,h1,h2,h3,h4,p,li,a,button,input,select,textarea,summary,label,blockquote,figure,.map-canvas,.gallery-item__media,.room-view,.cb-cover,.cb-spread,.chron-logo,.seal), .site-footer :is(a,img,.footer-odia), .site-header :is(a,button)';
  const range = document.createRange();
  function obstacles() {
    const vh = window.innerHeight;
    const out = [];
    $$(OBSTACLES).forEach((el) => {
      let r = el.getBoundingClientRect();
      if (r.bottom < 0 || r.top > vh || r.width < 4 || r.height < 4) return;
      if (el.closest('.guide-note')) return;
      const picture = el.matches('.map-canvas,.gallery-item__media,.room-view,figure,.cb-cover,.cb-spread,.chron-logo,.seal');
      const control = el.matches('a,button,input,select,textarea,summary,.leaflet-control-attribution');
      if (!picture && !control && el.childNodes.length) { range.selectNodeContents(el); r = range.getBoundingClientRect(); }
      out.push([r.left, r.top, r.right, r.bottom, picture ? 0.4 : control ? 6 : 2.4]);
    });
    return out;
  }
  const cover = (list, l, t, r, b) => {
    let sum = 0;
    for (const o of list) {
      const w = Math.min(r, o[2]) - Math.max(l, o[0]);
      const h = Math.min(b, o[3]) - Math.max(t, o[1]);
      if (w > 0 && h > 0) sum += w * h * o[4];
    }
    return sum;
  };
  const noteBox = (x, y, h, where, bw, bh) => {
    const vw = document.documentElement.clientWidth;
    const gap = h * (slotEl === heroImg && !small() ? 0.43 : 0.23); // stay outside the arch
    let l = where === 'left' ? x - gap - bw : where === 'right' ? x + gap : x - bw / 2;
    let t = where === 'top' ? y - h * 1.04 - bh : where === 'bottom' ? y + h * 0.42 : y - h * 0.86;
    l = clamp(l, 10, vw - bw - 10);
    t = clamp(t, small() ? 64 : 84, window.innerHeight - bh - 10);
    return [l, t];
  };

  function findPlace() {
    const vw = document.documentElement.clientWidth;
    const vh = window.innerHeight;
    const H = figureHeight();
    const bw = box.offsetWidth || 250;
    const bh = box.offsetHeight || 96;
    const list = obstacles();
    const el = speaking && document.contains(speaking) ? speaking.getBoundingClientRect() : null;
    const tx = el ? clamp((el.left + el.right) / 2, 0, vw) : vw / 2;
    const ty = el ? clamp((el.top + el.bottom) / 2, 90, vh) : vh / 2;
    const sizes = small() ? [1] : [1, 0.82, 0.68];
    const feet = small() ? [vh - 12] : [vh - 14, ...[0.9, 0.8, 0.7, 0.6, 0.52, 0.45, 0.39, 0.34].map((f) => vh * f)];
    let best = null;
    for (const z of sizes) {
      const h = H * z;
      const half = h * 0.21;
      for (const y of feet) {
        if (y - h < 74) continue;
        for (let x = half + 12; x <= vw - half - 12; x += Math.max(26, vw / 34)) {
          const body = cover(list, x - half, y - h, x + half, y);
          for (const where of ['left', 'right', 'top']) {
            const [l, t] = noteBox(x, y, h, where, bw, bh);
            // the note must not cover her face
            const faceHit = l < x + h * 0.13 && l + bw > x - h * 0.13 && t < y - h * 0.7 && t + bh > y - h;
            const score = (body * 1.25 + cover(list, l, t, l + bw, t + bh)) / (H * H)
              + Math.hypot(x - tx, (y - h * 0.6) - ty) / vw * 0.16
              + Math.hypot(x - pos.x, y - pos.y) / vw * 0.1
              + (1 - z) * 0.35 + (vh - y) / vh * 0.05 + (faceHit ? 2 : 0);
            if (!best || score < best.score) best = { score, x, y, h, where };
          }
        }
      }
    }
    return best;
  }

  function replace(force) {
    if (slotEl) {
      const t = slotTarget(slotEl);
      const list = obstacles().filter((o) => !(o[0] >= t.r.left - 60 && o[2] <= t.r.right + 60));
      const bw = box.offsetWidth; const bh = box.offsetHeight;
      if (small()) { side = 'bottom'; return; }
      side = ['left', 'right', 'top'].map((w) => {
        const [l, tp] = noteBox(t.x, t.y, t.h, w, bw, bh);
        const face = l < t.x + t.h * 0.13 && l + bw > t.x - t.h * 0.13 && tp < t.y - t.h * 0.7 && tp + bh > t.y - t.h;
        return [cover(list, l, tp, l + bw, tp + bh) + (face ? 1e6 : 0), w];
      }).sort((a, b) => a[0] - b[0])[0][1];
      return;
    }
    const p = findPlace();
    if (!p) return;
    const moved = Math.hypot(p.x - goal.x, p.y - goal.y);
    if (!force && moved < 60) return;
    goal.x = p.x; goal.y = p.y; goal.h = p.h; side = p.where;
  }

  /* ---- speech ---- */
  let said = '';
  function say(line) {
    const words = typeof line === 'function' ? line() : line;
    if (words === said) return;
    said = words;
    text.innerHTML = '';
    words.split(' ').forEach((w, i) => {
      const s = document.createElement('span');
      s.textContent = `${w} `;
      s.style.animationDelay = `${i * 0.035}s`;
      text.append(s);
    });
    noteUntil = small() ? clock + 5.5 : Infinity;
    const n = nextSection();
    next.textContent = n ? `Next: ${n[1]}` : 'Back to the start';
  }
  function nextSection() {
    const line = window.innerHeight * 0.55;
    return SECTIONS.find(([s]) => { const e = $(s); return e && e.getBoundingClientRect().top > line; });
  }
  next.addEventListener('click', () => {
    const n = nextSection();
    const lenis = window.__sharda?.lenis;
    let y = 0;
    if (n) {
      const el = $(n[0]);
      y = el.getBoundingClientRect().top + window.scrollY - 60;
      const pin = n[0] === '#suite' && window.ScrollTrigger?.getAll().find((t) => t.pin && t.trigger?.id === 'room-stage');
      if (pin) y = pin.start + (pin.end - pin.start) * 0.98;
    }
    const far = Math.abs(y - window.scrollY) / window.innerHeight;
    if (lenis) lenis.scrollTo(y, { duration: clamp(far * 0.7, 1.4, 4) });
    else window.scrollTo({ top: y, behavior: 'smooth' });
  });

  const petals = (n) => window.dispatchEvent(new CustomEvent('sharda:petals', { detail: { x: pos.x, y: pos.y - pos.h * 0.55, n } }));
  function spin(n = 1) { spins += n; hopV = 210; petals(small() ? 8 : 16); }

  /* ---- which part of the page is being read ---- */
  function currentStop() {
    const line = window.innerHeight * 0.46;
    let best = null;
    let bestD = Infinity;
    STOPS.forEach((s) => {
      s.el = s.el && document.contains(s.el) ? s.el : $(s.at);
      if (!s.el) return;
      const r = s.el.getBoundingClientRect();
      if (!r.height || r.bottom < 60 || r.top > window.innerHeight - 40) return;
      const mid = (r.top + r.bottom) / 2;
      const d = (r.top <= line && r.bottom >= line ? 0 : Math.min(Math.abs(r.top - line), Math.abs(r.bottom - line)))
        + Math.min(Math.abs(mid - line), 400) * 0.22 + (s === stop ? -26 : 0);
      if (d < bestD) { bestD = d; best = s; }
    });
    return best;
  }
  const slotFor = (s) => {
    if (!s?.slot || small() && s.at !== '#hero') return null;
    const img = $(s.slot);
    const r = img?.getBoundingClientRect();
    if (!r || !r.height) return null;
    const seen = Math.min(r.bottom, window.innerHeight) - Math.max(r.top, 60);
    return seen > r.height * 0.72 ? img : null;
  };

  function setStop(s) {
    const newSection = stop && s.el.closest('section, footer') !== stop.el.closest('section, footer');
    stop = s;
    speaking = s.el;
    if (clock > remarkUntil) say(s.say);
    pointUntil = clock + 4.2;
    if (newSection && !resting) spin(1);
  }

  /* ---- remarks ---- */
  function remark(el, line, pose) {
    if (resting || !awake) return;
    speaking = el;
    remarkUntil = clock + 5;
    pointUntil = clock + 3.4;
    if (pose) { heldPose = pose; heldUntil = clock + 2.6; }
    say(line);
    nextPlace = Math.min(nextPlace, clock + 0.25);
  }
  let hoverTimer = 0;
  const lookUp = (target) => {
    for (const [sel, line, key] of REMARKS) {
      const el = target.closest?.(sel);
      if (el) return [el, key ? line[el.dataset[key]] : line];
    }
    return null;
  };
  document.addEventListener('pointerover', (e) => {
    if (e.pointerType !== 'mouse') return;
    clearTimeout(hoverTimer);
    const hit = lookUp(e.target);
    if (hit) hoverTimer = setTimeout(() => remark(...hit), 220);
  });
  document.addEventListener('focusin', (e) => { const hit = e.target.matches('input,select,textarea') && lookUp(e.target); if (hit) remark(...hit); });
  document.addEventListener('click', (e) => {
    const hit = e.target.closest?.('.room-tab, .rhythm-tab') && lookUp(e.target);
    if (hit) { remark(...hit); return; }
    const pill = e.target.closest?.('.spot-pill, .landmark-pin-wrap');
    if (pill) { remark($('.map-canvas'), `There it is: ${$('#spot-name').textContent}, ${$('#spot-drive').textContent.replace(/^.*·\s*/, '')} from our door.`); return; }
    if (e.target.closest?.('#cb-stage .cb-cover, #cb-open')) { remark($('#cb-stage'), 'Turn the pages with Next and Previous.'); return; }
    // a tap on the dancer herself, unless it landed on something useful underneath
    if (e.target.closest?.('a,button,input,select,textarea,summary,label,.leaflet-container') || resting || !awake) return;
    if (Math.abs(e.clientX - pos.x) < pos.h * 0.2 && e.clientY > pos.y - pos.h && e.clientY < pos.y + 6) {
      const [what, line] = ON_TAP[tap % ON_TAP.length];
      tap += 1;
      spin(what === 'spin' ? 2 : 0);
      remarkUntil = clock + 5;
      if (what !== 'spin') { heldPose = what; heldUntil = clock + 4; }
      say(line);
    }
  });
  window.addEventListener('pointermove', (e) => { mouse.x = e.clientX; mouse.y = e.clientY; }, { passive: true });

  /* ---- hide and recall ---- */
  const setResting = (v) => {
    resting = v;
    store.set(v ? 'rest' : 'on');
    if (v) { spins += 1; petals(14); }
    else { awake = true; st.reveal = 1; pos.x = window.innerWidth - 46; pos.y = window.innerHeight - 20; locked = false; replace(true); spin(1); }
    recall.classList.toggle('is-on', v);
    if (small()) noteUntil = clock + 6;
    setTimeout(() => (v ? recall : next).focus({ preventScroll: true }), v ? 60 : 1100);
  };
  $('.guide-note__rest', box).addEventListener('click', () => setResting(true));
  recall.addEventListener('click', () => setResting(false));
  recall.classList.toggle('is-on', resting);

  /* ---- first moments ---- */
  const imprint = (img, wipe) => {
    img.style.setProperty('--wipe', `${wipe * 100}%`);
    img.classList.toggle('is-imprint', wipe >= 1);
  };
  st.reveal = 0;
  let wakeAt = window.scrollY < 40 ? 3.1 : 0.2;
  stop = currentStop() || { ...STOPS[0], el: $('#hero') };
  speaking = stop.el;
  const first = slotTarget(heroImg);
  Object.assign(pos, first); Object.assign(goal, { x: first.x, y: first.y, h: first.h });
  slotEl = slotFor(stop);
  if (!slotEl) { replace(true); Object.assign(pos, { x: goal.x, y: goal.y, h: goal.h }); }
  say(stop.say);

  /* ---- every frame ---- */
  let prev = performance.now();
  let checkAt = 0;
  function frame(ms) {
    requestAnimationFrame(frame);
    const dt = Math.min((ms - prev) / 1000, 0.05);
    prev = ms;
    if (dt <= 0) return;
    clock += dt;

    const sy = window.scrollY;
    const dScroll = sy - lastScroll;
    lastScroll = sy;
    scrollV += (dScroll / dt - scrollV) * Math.min(1, dt * 8);
    scrollBank += Math.abs(dScroll);

    gone += ((resting ? 1 : 0) - gone) * Math.min(1, dt * 5);
    if (resting && gone > 0.985) {
      if (canvas.style.visibility !== 'hidden') { canvas.style.visibility = 'hidden'; box.classList.remove('is-on'); $$('.is-imprint').forEach((i) => imprint(i, 0)); }
      return;
    }
    canvas.style.visibility = 'visible';

    // colour rises, then she is awake
    if (!awake && clock > wakeAt) {
      if (!slotEl) st.reveal = 1; // the page opened further down: no arch to wake in
      st.reveal = Math.min(1, st.reveal + dt / 1.7);
      if (slotEl === heroImg) imprint(heroImg, st.reveal);
      if (st.reveal >= 1) { awake = true; imprint(heroImg, 1); if (small()) noteUntil = clock + 6; pointUntil = 0; heldPose = 'crown'; heldUntil = clock + 1.6; spin(1); }
    }
    // visitors who scroll before the intro ends should not wait for it
    if (!awake && sy > 60) wakeAt = Math.min(wakeAt, clock);

    if (clock > checkAt) {
      checkAt = clock + 0.12;
      const s = currentStop();
      if (s && s !== stop) { setStop(s); nextPlace = Math.min(nextPlace, clock + 0.1); }
      if (remarkUntil && clock > remarkUntil) { remarkUntil = 0; speaking = stop.el; say(stop.say); }
      const was = slotEl;
      slotEl = slotFor(stop);
      if (was !== slotEl) { locked = false; replace(true); }
      const middle = $('.mascot-divider img');
      if (middle && awake) imprint(middle, slotEl === middle ? 1 : 0);
    }
    if (clock > nextPlace) { nextPlace = clock + (Math.abs(scrollV) > 40 ? 0.45 : 1.1); replace(false); }

    /* travel */
    if (slotEl) { const t = slotTarget(slotEl); goal.x = t.x; goal.y = t.y; goal.h = t.h; }
    const dist = Math.hypot(goal.x - pos.x, goal.y - pos.y);
    if (slotEl && dist < 5) locked = true;
    const ease = locked ? 1 : 1 - Math.exp(-dt * (slotEl ? 5.5 : 3.1));
    const ox = pos.x;
    pos.x += (goal.x - pos.x) * ease;
    pos.y += (goal.y - pos.y) * ease;
    pos.h += (goal.h - pos.h) * (1 - Math.exp(-dt * 4));
    if (locked) pos.h = goal.h;
    const vx = (pos.x - ox) / dt;
    pos.vx += (vx - pos.vx) * Math.min(1, dt * 10);
    const moving = !locked && dist > 26;

    /* which way she faces */
    const at = speaking?.getBoundingClientRect?.();
    let faceLeft = false;
    if (moving && Math.abs(pos.vx) > 70) faceLeft = pos.vx < 0;
    else if (at && !(slotEl === heroImg)) {
      const mid = clamp((at.left + at.right) / 2, 0, window.innerWidth);
      faceLeft = Math.abs(mid - pos.x) > 24 ? mid < pos.x : Math.cos(turnGoal) < 0;
    }
    const want = faceLeft ? Math.PI : 0;
    const settledTurn = Math.round((turnGoal - want) / TAU) * TAU + want;
    turnGoal = settledTurn;
    if (spins > 0) { turnGoal += TAU * spins; spins = 0; }
    st.turn += clamp((turnGoal - st.turn) * dt * 6.5, -dt * 13, dt * 13);

    /* what her body does: scrolling itself plays the dance */
    if (scrollBank > 150 && awake) { scrollBank = 0; beat += 1; heldPose = PHRASE[beat % PHRASE.length]; heldUntil = clock + 0.75; }
    if (heldPose && clock < heldUntil) dancer.setPose(heldPose);
    else if (!awake) dancer.setPose('tribhanga');
    else if (moving) dancer.setPose(PHRASE[Math.floor(clock / 0.5) % PHRASE.length]);
    else if (stop?.pose === 'bow') dancer.setPose('bow');
    else if (clock < pointUntil && at && slotEl !== heroImg) {
      const ty = clamp((at.top + at.bottom) / 2, 0, window.innerHeight);
      const shoulder = pos.y - pos.h * 0.7;
      dancer.setPose(ty < shoulder - pos.h * 0.3 ? 'presentHigh' : ty > shoulder + pos.h * 0.45 ? 'presentLow' : 'present');
    } else dancer.setPose(['tribhanga', 'listen', 'sideL', 'tribhanga', 'rest', 'crown', 'tribhanga', 'sideR'][Math.floor(clock / 2.7) % 8]);

    const walk = clamp(Math.abs(pos.vx) / 160 + (moving ? 0.4 : 0), 0, 1);
    st.stepAmp = (st.stepAmp || 0) + (Math.max(walk, clamp(Math.abs(scrollV) / 900, 0, 1)) - (st.stepAmp || 0)) * Math.min(1, dt * 8);
    if (st.stepAmp > 0.06) st.step += dt * 8.5;
    else st.step += (Math.round(st.step / Math.PI) * Math.PI - st.step) * Math.min(1, dt * 8);
    const facing = Math.cos(st.turn) < 0 ? -1 : 1;
    const drift = clamp(pos.vx / 420, -1.3, 1.3) * facing;
    st.swing = (st.swing || 0) + (drift + clamp((turnGoal - st.turn) * 0.35, -1.2, 1.2) - (st.swing || 0)) * Math.min(1, dt * 7);
    st.wind = -drift * 0.55;

    hopV -= 900 * dt;
    hop = Math.max(0, hop + hopV * dt);
    if (hop === 0) hopV = 0;
    st.lift = hop;

    const hx = pos.x;
    const hy = pos.y - pos.h * 0.82;
    const gx = clamp((mouse.x - hx) / 320, -1, 1) * facing;
    const gy = clamp((mouse.y - hy) / 320, -1, 1);
    st.gaze.x += (gx - st.gaze.x) * Math.min(1, dt * 6);
    st.gaze.y += (gy - st.gaze.y) * Math.min(1, dt * 6);
    if (clock > blinkAt) { st.blink = 1; if (clock > blinkAt + 0.13) { st.blink = 0; blinkAt = clock + 2.2 + Math.random() * 3.4; } }

    dancer.draw(dt, clock);
    const z = (pos.h / baseH) * (1 - gone);
    dancer.place(pos.x + gone * (window.innerWidth - 46 - pos.x), pos.y, Math.max(z, 0.001));

    /* note */
    const curtain = !$('#lightbox')?.hidden || $('.cb-lb') || !$('#mobile-drawer')?.hidden;
    canvas.classList.toggle('is-away', Boolean(curtain));
    const showNote = awake && !resting && !curtain && clock < noteUntil && !(moving && dist > 180) && pos.y - pos.h > 30 && pos.y < window.innerHeight + 30;
    box.classList.toggle('is-on', showNote);
    const [l, t] = noteBox(pos.x, pos.y, pos.h, side, box.offsetWidth, box.offsetHeight);
    box.style.transform = `translate3d(${Math.round(l)}px, ${Math.round(t)}px, 0)`;
    box.dataset.side = side;
  }
  requestAnimationFrame(frame);

  let sizing = 0;
  window.addEventListener('resize', () => { clearTimeout(sizing); sizing = setTimeout(() => { measure(); locked = false; replace(true); }, 160); });
}
