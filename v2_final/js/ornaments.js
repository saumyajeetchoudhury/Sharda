// Tarakasi-inspired line ornaments, generated from simple geometry.
const f = (n) => n.toFixed(1);
const path = (d, cls = '') => `<path d="${d}"${cls ? ` class="${cls}"` : ''}/>`;

// Pointed-round arch standing on its base line
const arch = (x, y, w, h) =>
  `M${f(x)} ${f(y + h)}V${f(y + w / 2)}A${f(w / 2)} ${f(w / 2)} 0 0 1 ${f(x + w)} ${f(y + w / 2)}V${f(y + h)}`;

// Archimedean curl; dir 1 = clockwise, -1 = anticlockwise
function curl(cx, cy, r, dir = 1, turns = 1.75, start = 0) {
  let d = '';
  const steps = 48;
  for (let i = 0; i <= steps; i += 1) {
    const t = i / steps;
    const a = start + dir * t * turns * Math.PI * 2;
    const rr = r * (1 - 0.85 * t);
    d += `${i ? 'L' : 'M'}${f(cx + rr * Math.cos(a))} ${f(cy + rr * Math.sin(a))}`;
  }
  return path(d);
}

export function rosette(cx, cy, r, petals = 8) {
  let out = '';
  for (let i = 0; i < petals; i += 1) {
    const a = (i / petals) * Math.PI * 2;
    const p = (ang, k) => `${f(cx + r * k * Math.cos(ang))} ${f(cy + r * k * Math.sin(ang))}`;
    out += path(`M${f(cx)} ${f(cy)}Q${p(a - 0.45, 0.85)} ${p(a, 1)}Q${p(a + 0.45, 0.85)} ${f(cx)} ${f(cy)}`);
  }
  return out;
}

export const svg = (cls, box, body, ratio = 'xMidYMid meet') =>
  `<svg class="${cls}" viewBox="${box}" preserveAspectRatio="${ratio}" aria-hidden="true" focusable="false">${body}</svg>`;

export function dancerOrnament() {
  let b = path(arch(14, 40, 272, 388)) + path(arch(26, 52, 248, 376));
  // beads along the arch head
  for (let i = 1; i < 16; i += 1) {
    const a = Math.PI + (i / 16) * Math.PI;
    b += `<circle cx="${f(150 + 130 * Math.cos(a))}" cy="${f(176 + 130 * Math.sin(a))}" r="2.2"/>`;
  }
  b += rosette(150, 24, 18);
  b += curl(120, 28, 14, -1, 1.6, 0) + curl(180, 28, 14, 1, 1.6, Math.PI);
  b += curl(14, 176, 13, -1) + curl(286, 176, 13, 1, 1.75, Math.PI);
  b += curl(46, 408, 18, 1, 2, Math.PI / 2) + curl(254, 408, 18, -1, 2, Math.PI / 2);
  b += path('M8 428H292') + path('M24 436H276');
  return svg('ornament ornament--dancer', '0 0 300 440', b);
}

export function introDrawing() {
  let b = path(arch(60, 30, 280, 370)) + path(arch(76, 46, 248, 354));
  // window grille
  [128, 164, 200, 236, 272].forEach((x) => { b += path(`M${x} ${x === 200 ? 46 : x === 164 || x === 236 ? 52 : 78}V400`); });
  [170, 290].forEach((y) => { b += path(`M76 ${y}H324`); });
  [[146, 230], [254, 230]].forEach(([x, y]) => { b += rosette(x, y, 18, 6); });
  b += curl(182, 138, 18, -1) + curl(218, 138, 18, 1, 1.75, Math.PI) + rosette(200, 110, 16);
  b += path('M30 400H370');
  return svg('ornament ornament--intro', '0 0 400 420', b);
}

export function doorDrawing(side) {
  const id = `lattice-${side}`;
  const panel = arch(26, 18, 148, 138);
  let lattice = '';
  for (let x = -130; x <= 330; x += 24) {
    lattice += path(`M${x} 18L${x + 138} 156`) + path(`M${x} 156L${x + 138} 18`);
  }
  let b = `<defs><clipPath id="${id}"><path d="${arch(34, 26, 132, 130)}Z"/></clipPath></defs>`;
  b += path('M8 6H192V219H8Z') + path(`${panel}Z`) + path(`${arch(34, 26, 132, 130)}Z`);
  b += `<g clip-path="url(#${id})" class="lattice">${lattice}</g>`;
  b += rosette(100, 92, 22);
  b += path('M26 166H174V209H26Z') + curl(62, 188, 17, 1, 2, Math.PI) + curl(138, 188, 17, -1, 2, 0);
  b += path('M79 188H121') + `<circle cx="183" cy="112" r="4"/>`;
  return svg(`ornament ornament--door ornament--door-${side}`, '0 0 200 225',
    side === 'right' ? `<g transform="translate(200 0) scale(-1 1)">${b}</g>` : b, 'none');
}

export function portalArch() {
  return svg('ornament ornament--portal', '0 0 160 90',
    path(arch(52, 14, 56, 76)) + path(arch(56, 19, 48, 71)) + rosette(80, 9, 6));
}

export function torana() {
  let b = path('M40 200V74M70 200V74M330 200V74M360 200V74') + path('M20 74H380M32 62H368M48 50H352');
  b += path('M70 120Q70 82 130 92Q200 44 270 92Q330 82 330 120') + path('M84 132Q90 100 138 106Q200 64 262 106Q310 100 316 132');
  b += rosette(200, 30, 16) + curl(150, 36, 12, -1) + curl(250, 36, 12, 1, 1.75, Math.PI);
  b += curl(70, 134, 14, 1) + curl(330, 134, 14, -1, 1.75, Math.PI);
  return svg('ornament ornament--torana', '0 0 400 200', b);
}

export function dayDial() {
  let rays = '';
  for (let i = 0; i < 12; i += 1) {
    const a = (i / 12) * Math.PI * 2;
    rays += path(`M${f(18 * Math.cos(a))} ${f(18 * Math.sin(a))}L${f(26 * Math.cos(a))} ${f(26 * Math.sin(a))}`);
  }
  let ticks = '';
  for (let i = 0; i <= 24; i += 1) {
    const a = Math.PI * (1 - i / 24);
    ticks += path(`M${f(180 + 138 * Math.cos(a))} ${f(170 - 138 * Math.sin(a))}L${f(180 + 130 * Math.cos(a))} ${f(170 - 130 * Math.sin(a))}`);
  }
  return svg('ornament dial', '0 0 360 190',
    `<g class="dial__faint">${path('M30 170A150 150 0 0 1 330 170')}${ticks}</g>${path('M30 170A150 150 0 0 1 330 170', 'dial__trail')}${path('M6 170H354')}${rosette(180, 170, 30, 10)}<g class="dial__sun"><circle r="12" class="dial__disc"/><g class="dial__rays">${rays}</g></g>`);
}

export function seal() {
  const art = path(arch(72, 56, 56, 82)) + path(arch(82, 68, 36, 70)) + rosette(100, 96, 14) + path('M62 138H138');
  return svg('ornament seal', '0 0 200 200',
    `<defs><path id="seal-circle" d="M100 100m-80 0a80 80 0 1 1 160 0a80 80 0 1 1-160 0"/></defs><circle cx="100" cy="100" r="94"/><circle cx="100" cy="100" r="66"/><g class="seal__ring"><text><textPath href="#seal-circle" textLength="494">SHARDA · BOUTIQUE RESIDENCE · BHUBANESWAR · </textPath></text></g><g class="seal__art">${art}</g>`);
}
