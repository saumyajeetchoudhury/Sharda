/* ==========================================================================
   Sharda v2 — The Sharda Chronicles (guest book)
   A closed book that unties and opens. Every page is the same size.
   Guests add pages; the host approves them into CHRONICLES.pages.
   ========================================================================== */
import { CHRONICLES, GALLERY_PHOTOS } from '../data/sharda-data.js?v=31';

const LOGO = new URL('../../assets/logo-transparent.png', import.meta.url).href;
const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const NS = (vb, inner) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}">${inner}</svg>`;
const uri = (svg) => 'url("data:image/svg+xml,' + encodeURIComponent(svg) + '")';

/* ---------- botanical drawings ---------- */
const LEAF = 'M0 0C-13 -5 -21 -19 -21 -33 -6 -29 3 -15 0 0Z';
function sprigInner(c, n, draw) {
  let o = `<path ${draw ? 'pathLength="1" class="stem"' : ''} d="M50 168C46 120 54 70 50 8" fill="none" stroke="${c}" stroke-width="2.2" stroke-linecap="round"/>`;
  for (let i = 0; i < n; i++) {
    const y = 154 - i * (132 / n), right = i % 2, sc = 1 - i * 0.07, sx = right ? -sc : sc;
    o += `<path ${draw ? `class="lf" style="--i:${i}"` : ''} fill="${c}" transform="translate(${50 + (right ? 2 : -2)} ${y}) scale(${sx} ${sc}) rotate(${right ? -6 : 6})" d="${LEAF}"/>`;
  }
  return o + `<path ${draw ? `class="lf" style="--i:${n}"` : ''} fill="${c}" d="M50 24C41 17 41 2 50 -10 59 2 59 17 50 24Z"/>`;
}
const sprig = (c, n = 6, draw = false) => NS('0 -14 100 184', sprigInner(c, n, draw));
function mariInner() {
  let o = '';
  [[16, 30, 9, 19, '#e0a43a', 0], [12, 20, 7, 14, '#f0b94d', 11], [8, 12, 5, 9, '#cf7f25', 0]].forEach(([n, cy, rx, ry, f, off]) => {
    for (let k = 0; k < n; k++) o += `<ellipse cy="-${cy}" rx="${rx}" ry="${ry}" fill="${f}" stroke="rgba(90,45,10,.25)" stroke-width=".8" transform="rotate(${off + k * 360 / n})"/>`;
  });
  return o + '<circle r="6" fill="#7a3d10"/>';
}
const marigold = () => NS('-50 -50 100 100', mariInner());
function lotusInner() {
  return '<ellipse cy="5" rx="30" ry="6" fill="#7e9a72" opacity=".9"/>' + [[-62, '#eab6a4'], [62, '#eab6a4'], [-34, '#f0c7b8'], [34, '#f0c7b8'], [0, '#f8dfd2']]
    .map(([a, f]) => `<path d="M0 0C-12 -10 -12 -30 0 -44 12 -30 12 -10 0 0Z" fill="${f}" stroke="#b8925a" stroke-width=".9" transform="rotate(${a})"/>`).join('');
}
const lotus = () => NS('-50 -52 100 66', lotusInner());
function butterfly(c1, c2) {
  const w = `<path d="M0 0C-8 -18 -26 -22 -30 -10 -32 2 -14 8 0 0Z" fill="${c1}"/><path d="M0 2C-6 12 -18 22 -22 14 -22 8 -10 2 0 2Z" fill="${c2}"/><circle cx="-19" cy="-9" r="2.6" fill="rgba(255,255,255,.55)"/>`;
  return `<svg viewBox="-34 -26 68 48"><g class="wl">${w}</g><g transform="scale(-1 1)"><g class="wr">${w}</g></g><path d="M0 -8C-1.6 -2 -1.6 8 0 14 1.6 8 1.6 -2 0 -8Z" fill="#2a1d12"/></svg>`;
}
const bowSVG = () => `<svg viewBox="0 0 120 84"><path d="M60 38C44 4 6 10 12 36 16 58 46 50 60 38Z" fill="#c9693f" stroke="#7e3f20"/><path d="M60 38C76 4 114 10 108 36 104 58 74 50 60 38Z" fill="#c9693f" stroke="#7e3f20"/><path d="M60 40C52 56 44 70 32 82L46 80 56 70 60 52Z" fill="#b8582f" stroke="#7e3f20"/><path d="M60 40C68 56 76 70 88 82L74 80 64 70 60 52Z" fill="#b8582f" stroke="#7e3f20"/><circle cx="60" cy="40" r="8" fill="#a84a25" stroke="#7e3f20"/></svg>`;

/* ---------- photo preparation: square crop, 800px, JPEG (also strips location data) ---------- */
function prep(file) {
  return new Promise((res) => {
    if (!/^image\//.test(file.type) && !/\.(heic|heif)$/i.test(file.name)) return res({ err: 'That file is not a picture.' });
    if (file.size > 25 * 1024 * 1024) return res({ err: 'A photo is over 25 MB. Please choose a smaller one.' });
    const im = new Image(), u = URL.createObjectURL(file);
    im.onload = () => {
      const s = Math.min(im.naturalWidth, im.naturalHeight), T = 800, c = document.createElement('canvas');
      c.width = c.height = T;
      c.getContext('2d').drawImage(im, (im.naturalWidth - s) / 2, (im.naturalHeight - s) / 2, s, s, 0, 0, T, T);
      URL.revokeObjectURL(u);
      res({ url: c.toDataURL('image/jpeg', 0.82) });
    };
    im.onerror = () => { URL.revokeObjectURL(u); res({ err: 'This browser can’t open that format. Try JPG or PNG.' }); };
    im.src = u;
  });
}

export function initChronicles() {
  const stage = document.getElementById('cb-stage');
  if (!stage) return;
  const tilt = document.getElementById('cb-tilt');
  const ctl = document.getElementById('cb-ctl');
  const cnt = document.getElementById('cb-cnt');
  const sayEl = document.getElementById('cb-say');
  const btnPrev = document.getElementById('cb-prev');
  const btnNext = document.getElementById('cb-next');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const mobileMQ = matchMedia('(max-width: 860px)');
  const live = !!(CHRONICLES.cloudName && CHRONICLES.uploadPreset && CHRONICLES.formEndpoint);

  const sty = stage.style;
  sty.setProperty('--v-sprig', uri(sprig('#7e9a72', 6)));
  sty.setProperty('--v-mari', uri(marigold()));
  sty.setProperty('--v-lotus', uri(lotus()));

  /* ---------- data ---------- */
  const houseSrc = CHRONICLES.houseIds.map((id) => GALLERY_PHOTOS.find((p) => p.id === id)).filter(Boolean);
  const approved = CHRONICLES.pages.map((p) => ({ ...p, photos: (p.photos || []).slice(0, 6) }));
  const KEY = 'sharda-chronicles-mine';
  const load = () => { try { const a = JSON.parse(localStorage.getItem(KEY) || '[]'); return Array.isArray(a) ? a.slice(-6) : []; } catch { return []; } };
  const save = () => {
    /* keep this guest's own pages on this device; drop the oldest if storage is full */
    let a = local.slice(-6);
    while (a.length) { try { localStorage.setItem(KEY, JSON.stringify(a)); return; } catch { a = a.slice(1); } }
  };
  let local = load(); // this guest's own pages, saved in their browser
  const guestPages = () => [...approved, ...local];
  const seq = () => ['front', ...guestPages().map((_, i) => 'g' + i), 'w1', 'w2'];

  const F = { name: '', city: '', arrived: '', left: '', hour: '', word: '', corner: '', stay: '', wish: '', r: [0, 0, 0], consent: false, hp: '' };
  const photos = [];
  const RATES = ['The rooms', 'Our hospitality', 'The calm'];
  const HOURS = ['Early light', 'Slow noon', 'Late chai', 'After dark'];

  let idx = 0, side = 'L', state = 'closed', busy = false;

  /* ---------- scaffolding ---------- */
  tilt.innerHTML = `
    <div class="cb-book closed" id="cb-book" data-side="L">
      <div class="cb-board"></div>
      <div class="cb-spread" id="cb-spread" role="region" aria-label="Open book"></div>
      <div class="cb-ribbon" aria-hidden="true"></div>
      <div class="cb-cover" id="cb-cover" role="button" tabindex="0" aria-label="Untie the ribbon and open the Sharda Chronicles">
        <div class="f">
          <div class="cb-vine l" aria-hidden="true">${sprig('#d4b078', 7, true)}</div>
          <div class="cb-vine r" aria-hidden="true">${sprig('#d4b078', 7, true)}</div>
          <div class="cb-plaque" aria-hidden="true"><img src="${LOGO}" alt="" loading="lazy" decoding="async" /><i class="m"></i><i class="lo"></i></div>
          <h1><em>The</em>Chronicles</h1>
          <p class="sub">A garden book of guests</p>
          <div class="cb-band" aria-hidden="true"><div class="cb-bow">${bowSVG()}</div></div>
          <p class="cb-cue">Untie &amp; open</p>
          <div class="cb-glare"></div>
        </div>
      </div>
    </div>`;
  const book = document.getElementById('cb-book');
  const spread = document.getElementById('cb-spread');
  const cover = document.getElementById('cb-cover');

  /* fireflies + butterflies stay inside the desk */
  const fx = document.getElementById('cb-fx');
  if (!reduce) {
    for (let i = 0; i < 14; i++) {
      const f = document.createElement('i'), r = (a, b) => a + Math.random() * (b - a);
      const sz = r(4, 7);
      f.style.cssText = `left:${r(3, 95)}%;top:${r(8, 92)}%;width:${sz}px;height:${sz}px;--ax:${r(-60, 60)}px;--ay:${r(-60, 60)}px;--bx:${r(-80, 80)}px;--by:${r(-70, 70)}px;--wd:${r(18, 34)}s;--bd:${r(2.6, 5)}s;animation-delay:${-r(0, 20)}s,${-r(0, 5)}s`;
      fx.appendChild(f);
    }
    [['#e8a37f', '#f4d2a0', 20, 0], ['#f0c7b8', '#dca9b6', 46, 14], ['#cfe0a8', '#e8c46a', 70, 30]].forEach(([c1, c2, y, d], i) => {
      const b = document.createElement('div'), p = [y, y - 14, y + 8, y - 8, y + 4].map((v) => Math.max(6, Math.min(88, v)) + '%');
      b.className = 'cb-bf';
      b.style.cssText = `--y0:${p[0]};--y1:${p[1]};--y2:${p[2]};--y3:${p[3]};--y4:${p[4]};--fd:${48 + i * 9}s;--fl:${-d - i * 6}s;width:${30 + i * 4}px`;
      b.innerHTML = butterfly(c1, c2);
      fx.appendChild(b);
    });
  }

  /* ---------- helpers ---------- */
  const say = (t) => { sayEl.textContent = t || ''; };
  const flowers = (n) => `<span class="cb-flowers" aria-label="${n} of 5">${[1, 2, 3, 4, 5].map((i) => `<span class="${i <= n ? '' : 'e'}">✿</span>`).join('')}</span>`;
  const hd = (title, small, tag) => `<div class="cb-hd"><span class="cb-mark" aria-hidden="true"></span><div><b>${title}${tag ? `<span class="cb-tag">${tag}</span>` : ''}</b><small>${small}</small></div></div>`;
  const sprigs = '<span class="cb-sprig" aria-hidden="true"></span>';
  const size = (t) => (t.length < 110 ? 'l' : t.length < 200 ? 'm' : 's');

  function picsHTML(urls, alt) {
    const u = urls.slice(0, 6);
    if (!u.length) return '<div class="cb-nopic">No photographs on this page.<br/>Only words.</div>';
    return `<div class="cb-pics" data-n="${u.length}">${u.map((s, i) => `<div class="cb-ph" data-src="${esc(s)}" tabindex="0" role="button" aria-label="Look closer at photograph ${i + 1}"><img src="${esc(s)}" alt="${esc(alt)} photograph ${i + 1}" loading="lazy" decoding="async" /></div>`).join('')}</div>`;
  }

  /* ---------- spreads ---------- */
  function frontSpread() {
    const L = `<div class="cb-front"><img class="logo" src="${LOGO}" alt="Sharda Boutique Residence" loading="lazy" decoding="async" />
      <p class="kicker">The Sharda Chronicles</p><h2>Pages written by<br/>the people who stayed</h2>
      <div class="cb-orn">❦</div><p>Turn the page to read what guests left behind, or add one of your own at the end.</p></div>${sprigs}`;
    const R = `${hd('From the house', 'Where the pages begin')}<div class="cb-body">${picsHTML(houseSrc.map((p) => p.src), 'Sharda')}</div>${sprigs}`;
    return [L, R];
  }
  function guestSpread(g) {
    const L = `${hd(g.local ? 'Your page' : 'A guest’s page', 'Sharda Boutique Residence', g.local ? 'saved on this device' : '')}<div class="cb-body">${picsHTML(g.photos, g.name)}</div>${sprigs}`;
    const q = (g.stay || g.quote || '').slice(0, 320);
    const qa = (g.qa || []).slice(0, 4);
    const avg = g.ratings && g.ratings.some(Boolean) ? Math.round(g.ratings.reduce((a, b) => a + b, 0) / g.ratings.length) : 0;
    const R = `<h3 class="cb-who">${esc(g.name)}</h3><p class="cb-where">${esc([g.city, g.month].filter(Boolean).join(' · '))}</p>
      ${q ? `<p class="cb-quote" data-s="${size(q)}">${esc(q)}</p>` : ''}
      ${qa.length ? `<div class="cb-qa">${qa.map(([k, v]) => `<div><small>${esc(k)}</small><p>${esc(v)}</p></div>`).join('')}</div>` : ''}
      <div class="cb-foot"><div><small>${g.hour ? 'Favourite hour' : 'Their stay'}</small><p>${esc(g.hour || 'At Sharda')}</p></div>${avg ? flowers(avg) : ''}</div>${sprigs}`;
    return [L, R];
  }
  function write1() {
    const slot = (i) => {
      const p = photos[i];
      if (p) return `<div class="cb-slot" draggable="true" data-i="${i}"><div class="mt"><img src="${p.url}" alt="Your photograph ${i + 1}" class="${p.fresh ? 'cb-dev' : ''}"/></div>${i === 0 ? '<span class="badge">cover</span>' : `<button class="star" type="button" data-cover="${i}" aria-label="Make photograph ${i + 1} the cover">★</button>`}<button class="x" type="button" data-rm="${i}" aria-label="Remove photograph ${i + 1}">✕</button></div>`;
      if (i === photos.length && photos.length < CHRONICLES.maxPhotos) return `<div class="cb-slot add" data-add="1" tabindex="0" role="button" aria-label="Add photographs"><div><b>Add photos</b><span>tap or drop</span></div></div>`;
      return '<div class="cb-slot empty"></div>';
    };
    const L = `${hd('Your photographs', 'Up to ' + CHRONICLES.maxPhotos + ' prints for your page')}<div class="cb-slots" id="cb-slots">${[0, 1, 2, 3, 4, 5].map(slot).join('')}</div><p class="cb-count">${photos.length ? photos.length + ' of ' + CHRONICLES.maxPhotos + ' · first one is the cover · drag to reorder' : 'Your photographs are optional, but they make the page.'}</p>${sprigs}`;
    const inp = (k, label, ph, max = 40) => `<label class="cb-field"><span>${label}</span><input data-k="${k}" maxlength="${max}" placeholder="${ph}" value="${esc(F[k])}" autocomplete="off" /></label>`;
    const R = `<form class="cb-form" onsubmit="return false" novalidate><h3>About you &amp; your stay</h3>
      <div class="cb-two">${inp('name', 'Your name', 'e.g. Meera')}${inp('city', 'From', 'City')}</div>
      <div class="cb-two">${inp('arrived', 'Arrived carrying', 'e.g. a deadline')}${inp('left', 'Left carrying', 'e.g. a calm head')}</div>
      <div class="cb-two">${inp('word', 'Sharda in one word', 'One word', 20)}${inp('corner', 'A corner you fell for', 'e.g. the reading room')}</div>
      <span class="cb-lab">Your favourite hour</span><div class="cb-pills" id="cb-hours">${HOURS.map((h) => `<button type="button" aria-pressed="${F.hour === h}" data-h="${h}">${h}</button>`).join('')}</div></form>${sprigs}`;
    return [L, R];
  }
  function write2() {
    const L = `<form class="cb-form" onsubmit="return false" novalidate><h3>Tell us how it was</h3>
      ${RATES.map((r, k) => `<div class="cb-rate"><span>${r}</span><div class="cb-dia" data-r="${k}" role="group" aria-label="${r}">${[1, 2, 3, 4, 5].map((i) => `<button type="button" class="${i <= F.r[k] ? 'on' : ''}" data-v="${i}" aria-label="${i} of 5">✿</button>`).join('')}</div></div>`).join('')}
      <label class="cb-field cb-ruled" style="margin-top:.9rem;flex:1;min-height:0"><span>Your experience</span><textarea data-k="stay" rows="7" maxlength="320" placeholder="What stayed with you?">${esc(F.stay)}</textarea></label></form>${sprigs}`;
    const R = `<form class="cb-form" onsubmit="return false" novalidate><h3>A word for the hosts</h3>
      <div class="cb-priv"><span class="cb-lab"><svg viewBox="0 0 16 16"><rect x="3" y="7" width="10" height="7" rx="1"/><path d="M5 7V5a3 3 0 0 1 6 0v2"/></svg>Private · never printed in the book</span>
        <label class="cb-field"><textarea data-k="wish" rows="3" maxlength="400" placeholder="A suggestion, or something we could do better.">${esc(F.wish)}</textarea></label></div>
      <label class="cb-consent"><input type="checkbox" id="cb-consent" ${F.consent ? 'checked' : ''}/><span>I’m happy for the host to print my name, photographs and words in this book once they’ve read them.</span></label>
      <div class="cb-hp"><input data-k="hp" tabindex="-1" autocomplete="off" aria-hidden="true" value=""/></div>
      <button class="btn btn--primary" id="cb-send" type="button">Press my page into the book</button>
      <p class="cb-need" id="cb-need" role="alert"></p>
      <p class="cb-count">${live ? 'The host reads every page before it is printed here.' : 'Sending is not switched on yet, so your page stays on this screen only.'}</p></form>${sprigs}`;
    return [L, R];
  }

  function build(i) {
    const k = seq()[i];
    if (k === 'front') return frontSpread();
    if (k === 'w1') return write1();
    if (k === 'w2') return write2();
    return guestSpread(guestPages()[+k.slice(1)]);
  }
  const mk = (cls, html, no) => { const d = document.createElement('div'); d.className = 'cb-leaf ' + cls; d.dataset.no = no; d.innerHTML = html; return d; };
  function render() {
    const [l, r] = build(idx), n = idx * 2 + 1;
    spread.replaceChildren(mk('L', l, n), mk('R', r, n + 1));
    book.dataset.side = side;
    cnt.textContent = (idx === 0 ? 'Opening page' : idx >= seq().length - 2 ? (seq()[idx] === 'w1' ? 'Add your page · 1 of 2' : 'Add your page · 2 of 2') : `Chronicle ${idx} of ${guestPages().length}`);
    btnPrev.disabled = idx === 0 && side === 'L';
    btnNext.disabled = idx === seq().length - 1 && (side === 'R' || !mobileMQ.matches);
    bind();
  }

  /* ---------- entrance animations ---------- */
  function enter(root, delay = 0) {
    if (reduce) return;
    root.querySelectorAll('.cb-ph, .cb-slot .mt').forEach((el, i) => {
      el.animate([{ opacity: 0, transform: 'translateY(-34px) rotate(' + (i % 2 ? 6 : -6) + 'deg) scale(1.06)' }, { opacity: 1, transform: 'none' }], { duration: 650, delay: delay + 140 + i * 110, easing: 'cubic-bezier(.2,.9,.3,1.1)', fill: 'backwards' });
    });
    root.querySelectorAll('.cb-ph img').forEach((im, i) => im.animate([{ filter: 'brightness(2) sepia(1) blur(6px)', opacity: 0.3 }, { filter: 'none', opacity: 1 }], { duration: 1400, delay: delay + 300 + i * 110, fill: 'backwards' }));
    root.querySelectorAll('.cb-who, .cb-where, .cb-qa div, .cb-foot').forEach((el, i) => el.animate([{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }], { duration: 550, delay: delay + 200 + i * 80, easing: 'ease-out', fill: 'backwards' }));
    const q = root.querySelector('.cb-quote');
    if (q) {
      const words = q.textContent.split(' ');
      q.innerHTML = words.map((w) => `<span>${esc(w)}</span>`).join(' ');
      q.querySelectorAll('span').forEach((s, i) => s.animate([{ opacity: 0, transform: 'translateY(6px)' }, { opacity: 1, transform: 'none' }], { duration: 420, delay: delay + 420 + i * 28, fill: 'backwards' }));
    }
    root.querySelectorAll('.cb-flowers span').forEach((s, i) => s.animate([{ opacity: 0, transform: 'scale(0) rotate(-90deg)' }, { opacity: s.classList.contains('e') ? 0.22 : 1, transform: 'none' }], { duration: 450, delay: delay + 700 + i * 90, easing: 'cubic-bezier(.3,1.5,.5,1)', fill: 'backwards' }));
  }

  /* ---------- navigation + page turn ---------- */
  function overlay(leaf, cls) {
    const o = leaf.cloneNode(true);
    o.classList.add('cb-ov', cls);
    o.classList.remove('cb-leaf', 'L', 'R');
    o.classList.add('cb-leaf'); // keeps padding + page number
    o.querySelectorAll('[id]').forEach((n) => n.removeAttribute('id'));
    o.setAttribute('inert', '');
    o.setAttribute('aria-hidden', 'true');
    const sh = document.createElement('div');
    sh.className = 'cb-sheen';
    o.appendChild(sh);
    return o;
  }
  function turn(to, dir) {
    const old = { L: spread.querySelector('.cb-leaf.L'), R: spread.querySelector('.cb-leaf.R') };
    const ovL = overlay(old.L, 'L'), ovR = overlay(old.R, 'R');
    idx = to;
    render();
    const nu = { L: spread.querySelector('.cb-leaf.L'), R: spread.querySelector('.cb-leaf.R') };
    const cast = document.createElement('div');
    cast.className = 'cb-cast ' + (dir > 0 ? 'R' : 'L');
    spread.append(ovL, ovR, cast);
    const T1 = 640, T2 = 600;
    const turning = dir > 0 ? ovR : ovL, still = dir > 0 ? ovL : ovR;
    const sgn = dir > 0 ? -1 : 1;
    turning.style.transformOrigin = dir > 0 ? 'left center' : 'right center';
    turning.style.zIndex = 8;
    still.style.zIndex = 6;
    cast.animate([{ opacity: 0.1 }, { opacity: 1, offset: 0.55 }, { opacity: 0 }], { duration: T1, easing: 'ease-in', fill: 'forwards' });
    const sheen = turning.querySelector('.cb-sheen');
    sheen.animate([{ opacity: 0 }, { opacity: 1 }], { duration: T1, easing: 'ease-in', fill: 'forwards' });
    const a1 = turning.animate([{ transform: 'rotateY(0deg)' }, { transform: `rotateY(${sgn * 90}deg)` }], { duration: T1, easing: 'cubic-bezier(.5,0,.8,.5)', fill: 'forwards' });
    a1.onfinish = () => {
      turning.remove();
      const land = (dir > 0 ? nu.L : nu.R).cloneNode(true);
      land.classList.add('cb-ov');
      land.classList.add(dir > 0 ? 'L' : 'R');
      land.classList.remove(dir > 0 ? 'R' : 'L');
      land.querySelectorAll('[id]').forEach((n) => n.removeAttribute('id'));
      land.setAttribute('inert', '');
      land.setAttribute('aria-hidden', 'true');
      const sh2 = document.createElement('div');
      sh2.className = 'cb-sheen';
      land.appendChild(sh2);
      land.style.cssText = `z-index:9;transform-origin:${dir > 0 ? 'right' : 'left'} center`;
      spread.appendChild(land);
      sh2.animate([{ opacity: 1 }, { opacity: 0 }], { duration: T2, easing: 'ease-out', fill: 'forwards' });
      const a2 = land.animate([{ transform: `rotateY(${-sgn * 90}deg)` }, { transform: 'rotateY(0deg)' }], { duration: T2, easing: 'cubic-bezier(.2,.7,.3,1)', fill: 'forwards' });
      a2.onfinish = () => { [land, still, cast].forEach((n) => n.remove()); busy = false; enter(dir > 0 ? nu.R : nu.L, 0); enter(dir > 0 ? nu.L : nu.R, 0); };
    };
  }
  function slide(to, toSide, dir) {
    idx = to; side = toSide;
    render();
    const leaf = spread.querySelector('.cb-leaf.' + side);
    if (reduce) { busy = false; return; }
    leaf.animate([{ opacity: 0, transform: `translateX(${dir * 34}px) rotateY(${-dir * 8}deg)` }, { opacity: 1, transform: 'none' }], { duration: 480, easing: 'cubic-bezier(.2,.8,.3,1)' }).onfinish = () => { busy = false; };
    enter(leaf, 80);
  }
  function go(to, dir = to >= idx ? 1 : -1, toSide = 'L') {
    if (busy || state !== 'open') return;
    to = Math.max(0, Math.min(seq().length - 1, to));
    if (to === idx && !(mobileMQ.matches && side !== toSide)) return;
    busy = true;
    say('');
    if (mobileMQ.matches) return slide(to, toSide, dir);
    if (reduce) { idx = to; render(); busy = false; return; }
    turn(to, dir);
  }
  function next() {
    if (mobileMQ.matches && side === 'L') return go(idx, 1, 'R');
    go(idx + 1, 1, 'L');
  }
  function prev() {
    if (mobileMQ.matches && side === 'R') return go(idx, -1, 'L');
    go(idx - 1, -1, mobileMQ.matches ? 'R' : 'L');
  }
  btnNext.onclick = next;
  btnPrev.onclick = prev;

  /* ---------- open / close ---------- */
  function openBook(to = 0, toSide = 'L') {
    scrollTo_();
    if (state === 'open') return go(to, to >= idx ? 1 : -1, toSide);
    if (state !== 'closed') return;
    state = 'opening';
    idx = to; side = toSide;
    render();
    book.classList.add('untie');
    setTimeout(() => {
      book.classList.remove('closed', 'untie');
      book.classList.add('open');
      state = 'open';
      ctl.classList.remove('off');
      burst(cover.getBoundingClientRect().left + cover.offsetWidth / 2, cover.getBoundingClientRect().top + cover.offsetHeight * 0.55, 14);
      setTimeout(() => enter(spread, 0), reduce ? 0 : 500);
    }, reduce ? 0 : 640);
  }
  function scrollTo_() {
    const r = stage.getBoundingClientRect();
    if (r.top < 60 || r.bottom > innerHeight + 40) stage.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
  }
  const untie = () => openBook(0, 'L');
  cover.onclick = untie;
  cover.onkeydown = (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); untie(); } };
  document.getElementById('cb-open').onclick = () => (state === 'open' ? scrollTo_() : untie());
  document.getElementById('cb-write').onclick = () => {
    const w1 = seq().indexOf('w1');
    state === 'open' ? (scrollTo_(), go(w1, 1, 'L')) : openBook(w1, 'L');
  };
  mobileMQ.addEventListener?.('change', () => { if (state === 'open') { side = 'L'; render(); } });

  /* ---------- binding of the current spread ---------- */
  function bind() {
    spread.querySelectorAll('.cb-ph').forEach((el) => {
      const open = () => lightbox(el.dataset.src, el.querySelector('img'));
      el.onclick = open;
      el.onkeydown = (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } };
    });
    spread.querySelectorAll('input[data-k], textarea[data-k]').forEach((el) => {
      el.oninput = () => { F[el.dataset.k] = el.value; };
    });
    const hrs = spread.querySelector('#cb-hours');
    if (hrs) hrs.onclick = (e) => {
      const b = e.target.closest('button');
      if (!b) return;
      F.hour = F.hour === b.dataset.h ? '' : b.dataset.h;
      hrs.querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', String(x.dataset.h === F.hour)));
    };
    spread.querySelectorAll('.cb-dia').forEach((d) => {
      d.onclick = (e) => {
        const b = e.target.closest('button');
        if (!b) return;
        const k = +d.dataset.r, v = +b.dataset.v;
        F.r[k] = F.r[k] === v ? 0 : v;
        d.querySelectorAll('button').forEach((x) => x.classList.toggle('on', +x.dataset.v <= F.r[k]));
        const rc = b.getBoundingClientRect();
        burst(rc.left + rc.width / 2, rc.top + rc.height / 2, 7, 50);
      };
    });
    const cons = spread.querySelector('#cb-consent');
    if (cons) cons.onchange = () => { F.consent = cons.checked; };
    const send = spread.querySelector('#cb-send');
    if (send) send.onclick = submit;

    const slots = spread.querySelector('#cb-slots');
    if (slots) {
      const pick = document.createElement('input');
      pick.type = 'file'; pick.accept = 'image/*'; pick.multiple = true; pick.className = 'cb-file'; pick.setAttribute('aria-hidden', 'true'); pick.tabIndex = -1;
      slots.appendChild(pick);
      pick.onchange = () => { const fs = [...pick.files]; pick.value = ''; addPhotos(fs); };
      slots.onclick = (e) => {
        const rm = e.target.closest('[data-rm]'), cv = e.target.closest('[data-cover]');
        if (rm) { photos.splice(+rm.dataset.rm, 1); return rewrite(); }
        if (cv) { const [x] = photos.splice(+cv.dataset.cover, 1); photos.unshift(x); return rewrite(); }
        if (e.target.closest('[data-add]')) pick.click();
      };
      slots.onkeydown = (e) => { if ((e.key === 'Enter' || e.key === ' ') && e.target.closest('[data-add]')) { e.preventDefault(); pick.click(); } };
      let drag = -1;
      slots.ondragstart = (e) => { const s = e.target.closest('[data-i]'); if (s) { drag = +s.dataset.i; e.dataTransfer.effectAllowed = 'move'; e.dataTransfer.setData('text/plain', 'x'); } };
      slots.ondragover = (e) => { e.preventDefault(); };
      slots.ondrop = (e) => {
        e.preventDefault();
        if (e.dataTransfer.files && e.dataTransfer.files.length) return addPhotos([...e.dataTransfer.files]);
        const t = e.target.closest('[data-i]');
        if (drag >= 0 && t) { const to = +t.dataset.i;[photos[drag], photos[to]] = [photos[to], photos[drag]]; rewrite(); }
        drag = -1;
      };
    }
  }
  function rewrite() {
    /* redraw the writing spread in place (no page turn) */
    const [l, r] = build(idx);
    const L = spread.querySelector('.cb-leaf.L'), R = spread.querySelector('.cb-leaf.R');
    L.innerHTML = l; R.innerHTML = r;
    bind();
    photos.forEach((p) => { p.fresh = false; });
  }
  async function addPhotos(files) {
    let n = 0;
    for (const f of files) {
      if (photos.length >= CHRONICLES.maxPhotos) { say('That’s the ' + CHRONICLES.maxPhotos + ' prints this page has room for.'); break; }
      const r = await prep(f);
      if (r.err) { say(r.err); continue; }
      photos.push({ url: r.url, fresh: true });
      n++;
    }
    if (n) { say(''); rewrite(); }
  }

  /* ---------- lightbox ---------- */
  function lightbox(src, from) {
    const lb = document.createElement('div');
    lb.className = 'cb-lb';
    lb.setAttribute('role', 'dialog'); lb.setAttribute('aria-label', 'Photograph close-up');
    lb.innerHTML = `<img src="${esc(src)}" alt="" /><small>Click or press Esc to close</small>`;
    document.body.appendChild(lb);
    const img = lb.querySelector('img');
    if (!reduce && from) {
      const a = from.getBoundingClientRect(), b = img.getBoundingClientRect();
      img.animate([{ transform: `translate(${a.left + a.width / 2 - b.left - b.width / 2}px,${a.top + a.height / 2 - b.top - b.height / 2}px) scale(${a.width / b.width})` }, { transform: 'none' }], { duration: 420, easing: 'cubic-bezier(.2,.8,.3,1)' });
    }
    const close = () => { lb.remove(); document.removeEventListener('keydown', esc_); };
    const esc_ = (e) => { if (e.key === 'Escape') close(); };
    lb.onclick = close;
    document.addEventListener('keydown', esc_);
  }

  /* ---------- petals ---------- */
  function burst(x, y, n = 14, reach = 120) {
    if (reduce) return;
    const ch = ['✿', '❀', '✦', '❁'], col = ['#d4b078', '#eab6a4', '#e0a43a', '#cfe0a8'];
    for (let i = 0; i < n; i++) {
      const s = document.createElement('span');
      s.textContent = ch[i % 4];
      s.style.cssText = `position:fixed;left:${x}px;top:${y}px;z-index:500;pointer-events:none;font-size:${12 + Math.random() * 12}px;color:${col[i % 4]};`;
      document.body.appendChild(s);
      const a = Math.random() * Math.PI * 2, d = reach * (0.4 + Math.random() * 0.8);
      s.animate([{ transform: 'translate(-50%,-50%) scale(.3)', opacity: 1 }, { transform: `translate(${Math.cos(a) * d - 8}px,${Math.sin(a) * d + 30}px) rotate(${Math.random() * 360}deg) scale(1)`, opacity: 0 }], { duration: 900 + Math.random() * 500, easing: 'cubic-bezier(.2,.7,.3,1)' }).onfinish = () => s.remove();
    }
  }

  /* ---------- sending ---------- */
  const shrink = (url) => new Promise((res) => {
    const im = new Image();
    im.onload = () => { const c = document.createElement('canvas'); c.width = c.height = 480; c.getContext('2d').drawImage(im, 0, 0, 480, 480); res(c.toDataURL('image/jpeg', 0.7)); };
    im.onerror = () => res(url);
    im.src = url;
  });
  const sentToday = () => { try { const d = JSON.parse(localStorage.getItem('cb-sent') || '{}'); return d.day === new Date().toDateString() ? d.n : 0; } catch { return 0; } };
  const markSent = () => { try { localStorage.setItem('cb-sent', JSON.stringify({ day: new Date().toDateString(), n: sentToday() + 1 })); } catch { /* storage unavailable */ } };
  async function upload(p) {
    const fd = new FormData();
    fd.append('file', p.url);
    fd.append('upload_preset', CHRONICLES.uploadPreset);
    const r = await fetch(`https://api.cloudinary.com/v1_1/${CHRONICLES.cloudName}/image/upload`, { method: 'POST', body: fd });
    if (!r.ok) throw new Error('upload');
    return (await r.json()).secure_url;
  }
  async function submit() {
    const need = spread.querySelector('#cb-need'), btn = spread.querySelector('#cb-send');
    const fail = (m) => { need.textContent = m; };
    if (F.hp) return;
    if (!F.name.trim()) { fail('Please add your name on the previous page.'); return; }
    if (!F.stay.trim() && !photos.length) { fail('Add at least a photograph or a few words.'); return; }
    if (!F.consent) { fail('Please tick the box so we may print your page.'); return; }
    if (live && sentToday() >= CHRONICLES.maxPerDay) { fail('That’s today’s limit of pages. Come back tomorrow.'); return; }
    fail('');
    btn.disabled = true;
    const entry = {
      name: F.name.trim(), city: F.city.trim(), month: new Date().toLocaleString('en', { month: 'long', year: 'numeric' }),
      hour: F.hour, stay: F.stay.trim(), ratings: [...F.r],
      qa: [['Arrived carrying', F.arrived], ['Left carrying', F.left], ['Sharda in one word', F.word], ['A corner we fell for', F.corner]].filter(([, v]) => v.trim()).map(([k, v]) => [k, v.trim()]),
      local: true
    };
    try {
      if (live) {
        say('Sending your page…');
        const urls = [];
        for (const p of photos) urls.push(await upload(p));
        const res = await fetch(CHRONICLES.formEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ ...entry, photos: urls, privateNote: F.wish.trim() }) });
        if (!res.ok) throw new Error('form');
        markSent();
        say('Sent. The host reads every page before it joins the book. Thank you.');
      } else {
        say('Your page is pressed into the book on this screen. Sending is not switched on yet, so the host has not received it.');
      }
    } catch {
      btn.disabled = false;
      fail('That didn’t go through. Check your connection and try again. Your page is still here.');
      say('');
      return;
    }
    entry.photos = await Promise.all(photos.map((p) => shrink(p.url)));
    local.push(entry);
    save();
    /* seal, then turn to the new page */
    const seal = document.createElement('div');
    seal.className = 'cb-seal';
    seal.innerHTML = '<svg viewBox="0 0 170 170"><circle cx="85" cy="85" r="78"/><circle cx="85" cy="85" r="66" fill="none"/><text x="85" y="64">PAGE</text><text class="od" x="85" y="104">ଶାରଦା</text><text x="85" y="128">PRESSED</text></svg>';
    stage.appendChild(seal);
    seal.classList.add('go');
    const rc = seal.getBoundingClientRect();
    burst(rc.left + rc.width / 2, rc.top + rc.height / 2, 24, 180);
    setTimeout(() => seal.remove(), 1400);
    Object.assign(F, { name: '', city: '', arrived: '', left: '', hour: '', word: '', corner: '', stay: '', wish: '', r: [0, 0, 0], consent: false });
    photos.length = 0;
    setTimeout(() => go(seq().indexOf('g' + (guestPages().length - 1)), -1, 'L'), reduce ? 0 : 450);
  }

  /* ---------- pointer tilt, keys, swipe, reveal ---------- */
  if (!reduce && matchMedia('(pointer: fine)').matches) {
    stage.addEventListener('pointermove', (e) => {
      const r = stage.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      tilt.style.transform = `rotateY(${x * 5}deg) rotateX(${-y * 4}deg)`;
      cover.style.setProperty('--gx', 50 + x * 90 + '%'); cover.style.setProperty('--gy', 40 + y * 90 + '%');
      cover.querySelector('.cb-glare').style.cssText = `--gx:${50 + x * 90}%;--gy:${35 + y * 90}%`;
    });
    stage.addEventListener('pointerleave', () => { tilt.style.transform = ''; });
  }
  stage.addEventListener('keydown', (e) => {
    if (state !== 'open' || /INPUT|TEXTAREA/.test(e.target.tagName)) return;
    if (e.key === 'ArrowRight') next();
    if (e.key === 'ArrowLeft') prev();
  });
  let sx = 0, sy = 0;
  spread.addEventListener('touchstart', (e) => { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
  spread.addEventListener('touchend', (e) => {
    const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.6 && !/INPUT|TEXTAREA/.test(document.activeElement?.tagName)) (dx < 0 ? next : prev)();
  }, { passive: true });

  if (!reduce && 'IntersectionObserver' in window) {
    stage.classList.add('js-reveal');
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { stage.classList.add('is-in'); io.disconnect(); } }), { threshold: 0.18 });
    io.observe(stage);
  }
}
