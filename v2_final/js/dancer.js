// The Odissi dancer, as a jointed puppet cut from Sharda's own line drawing.
// This file only knows how to draw and move her body. guide.js decides where she goes and what she says.
// All measurements are in the pixels of the original 598 x 800 drawing.

const ATLAS = new URL('../../assets/dancer-atlas.webp?v=1', import.meta.url).href;
// [atlas x, y, w, h, drawing x, y, w, h]
const PARTS = {
  lower: [0, 0, 381, 652, 187, 344, 254, 435],
  torso: [385, 0, 236, 375, 232, 157, 157, 250],
  head: [625, 0, 200, 270, 261, 25, 133, 180],
  handB: [829, 0, 126, 156, 153, 357, 84, 104],
  foot: [0, 656, 78, 142, 359, 676, 52, 95],
  handA: [82, 656, 99, 140, 178, 222, 66, 93],
  strap: [185, 656, 122, 136, 308, 212, 81, 91]
};
const INK = '#182e22';
const SKIN = '#ca9065';
const SILK = '#b8452f';
const LEAF = '#24604a';
const GOLD = '#e0b25c';
const SILVER = '#e9e4d6';

export const FIGURE_H = 750; // crown to toe
const FLOOR = { x: 290, y: 772 };
const WAIST = { x: 322, y: 372 };
const NECK = { x: 324, y: 196 };
const SHOULDER_L = { x: 253, y: 229 };
const SHOULDER_R = { x: 365, y: 250 };
const UPPER = 98;
const FORE = 100;
// where each hand meets its wrist, and the forearm direction it was drawn at
const HANDS = {
  A: { part: 'handA', x: 192, y: 296, angle: 13 },
  B: { part: 'handB', x: 222, y: 375, angle: 158.7 }
};
const VIEW = { l: 375, r: 375, t: 930, b: 34 }; // canvas room around the floor point
const RAD = Math.PI / 180;

/* Pose numbers. Angles are degrees, 0 = right, 90 = down, -90 = up.
   l/r = her arm on the left/right of the drawing: [upper arm, forearm, forearm length, hand bend]. */
const base = { hip: 0, bend: 0, lean: 0, neck: 0, head: 0, foot: 0, l: [153, 13, 0.6, 0], r: [116, 159, 1, 0], hl: 'A', hr: 'B' };
const pose = (o) => ({ ...base, ...o });
export const POSES = {
  tribhanga: pose({}),
  // presents whatever is in front of her
  present: pose({ hip: -8, lean: 4, neck: 5, head: 4, l: [140, 22, 0.75, 0], r: [22, -14, 1, 6] }),
  presentHigh: pose({ hip: -10, lean: 3, neck: 4, head: -7, l: [150, 25, 0.7, 0], r: [-8, -48, 1, 8] }),
  presentLow: pose({ hip: -6, bend: 0.35, lean: 7, neck: 4, head: 9, l: [148, 20, 0.7, 0], r: [48, 26, 1, 0] }),
  // arms arched overhead
  crown: pose({ hip: 10, lean: -3, neck: -4, head: -5, l: [226, -62, 0.95, -10], r: [-48, -122, 0.95, 10], hr: 'A' }),
  wings: pose({ hip: -12, lean: 5, neck: 7, head: 5, l: [188, 206, 1, 10], r: [-6, -28, 1, -10], hl: 'B' }),
  // the square stance
  chauka: pose({ bend: 1, l: [176, 98, 0.9, 0], r: [4, 82, 0.9, 0], hl: 'B' }),
  bow: pose({ hip: 0, bend: 0.4, lean: 5, head: 11, neck: 2, l: [118, -27, 0.82, -58], r: [66, 208, 0.82, 58], hl: 'B' }),
  sideL: pose({ hip: 16, lean: -6, neck: -8, head: -8, l: [196, 262, 0.95, 0], r: [104, 172, 0.95, 0], foot: -14 }),
  sideR: pose({ hip: -16, lean: 7, neck: 9, head: 7, l: [128, 30, 0.8, 0], r: [-34, -78, 1, 0], hr: 'A', foot: 12 }),
  listen: pose({ hip: 9, lean: -2, neck: -3, head: -9, l: [150, 16, 0.65, 0], r: [70, -92, 0.92, 0], hr: 'A' }),
  rest: pose({ hip: 6, lean: -1, head: -2, l: [132, 64, 0.8, 0], r: [98, 124, 0.95, 0], hl: 'B' })
};
export const PHRASE = ['sideL', 'crown', 'sideR', 'chauka', 'wings', 'tribhanga'];

const flat = (p) => [p.hip, p.bend, p.lean, p.neck, p.head, p.foot, ...p.l, ...p.r];

export async function createDancer(canvas) {
  const atlas = new Image();
  atlas.src = ATLAS;
  await atlas.decode();

  const ctx = canvas.getContext('2d');
  const now = flat(POSES.tribhanga);
  const vel = now.map(() => 0);
  let target = POSES.tribhanga;
  let hands = { l: 'A', r: 'B' };
  let scale = 0.4;
  let dpr = 1;
  // shawl end: a short chain that lags behind the body
  const shawl = Array.from({ length: 8 }, () => ({ x: 0, y: 0, px: 0, py: 0 }));
  let shawlReady = false;

  const s = {
    reveal: 1, // 0..1, colour rising from the feet
    turn: 0, // radians; cos(turn) is her width on screen, so PI faces left
    gaze: { x: 0, y: 0 },
    blink: 0,
    lift: 0, // jump height
    step: 0 // walking phase
  };

  function resize(height) {
    const next = height / FIGURE_H;
    const nextDpr = Math.min(window.devicePixelRatio || 1, 2);
    if (Math.abs(next - scale) < 0.002 && nextDpr === dpr && canvas.width > 1) return;
    scale = next;
    dpr = nextDpr;
    canvas.width = Math.ceil((VIEW.l + VIEW.r) * scale * dpr);
    canvas.height = Math.ceil((VIEW.t + VIEW.b) * scale * dpr);
    canvas.style.width = `${(VIEW.l + VIEW.r) * scale}px`;
    canvas.style.height = `${(VIEW.t + VIEW.b) * scale}px`;
  }

  const part = (name) => {
    const [sx, sy, sw, sh, x, y, w, h] = PARTS[name];
    ctx.drawImage(atlas, sx, sy, sw, sh, x, y, w, h);
  };

  /* a tapered limb along +x from the current origin */
  function limb(len, w0, w1) {
    const a = w0 / 2;
    const b = w1 / 2;
    ctx.beginPath();
    ctx.moveTo(0, -a);
    ctx.bezierCurveTo(len * 0.35, -a * 1.06, len * 0.7, -b * 1.05, len, -b);
    ctx.arc(len, 0, b, -Math.PI / 2, Math.PI / 2);
    ctx.bezierCurveTo(len * 0.7, b * 1.12, len * 0.35, a * 1.1, 0, a);
    ctx.arc(0, 0, a, Math.PI / 2, -Math.PI / 2);
    ctx.closePath();
  }

  function band(x, w, width, colour) {
    ctx.beginPath();
    ctx.moveTo(x, -width / 2);
    ctx.quadraticCurveTo(x + 5, 0, x, width / 2);
    ctx.lineWidth = w;
    ctx.strokeStyle = colour;
    ctx.stroke();
  }

  function upperArm(at, angle) {
    ctx.save();
    ctx.translate(at.x, at.y);
    ctx.rotate(angle * RAD);
    limb(UPPER, 49, 36);
    ctx.lineWidth = 5;
    ctx.strokeStyle = INK;
    ctx.stroke();
    ctx.fillStyle = SKIN;
    ctx.fill();
    ctx.clip();
    ctx.fillStyle = LEAF;
    ctx.fillRect(-30, -40, 86, 80);
    ctx.lineCap = 'butt';
    band(50, 15, 56, SILK);
    band(43, 2.5, 56, GOLD);
    band(57, 4, 56, GOLD);
    band(60.5, 2, 56, INK);
    for (let y = -20; y < 22; y += 7) { ctx.fillStyle = GOLD; ctx.beginPath(); ctx.arc(52 - Math.abs(y) * 0.08, y, 1.7, 0, 7); ctx.fill(); }
    band(72, 8, 50, INK);
    band(72, 5, 50, SILVER);
    ctx.beginPath(); ctx.arc(75, 0, 7, 0, 7); ctx.fillStyle = SILVER; ctx.fill(); ctx.lineWidth = 1.8; ctx.strokeStyle = INK; ctx.stroke();
    ctx.beginPath(); ctx.arc(75, 0, 3, 0, 7); ctx.fillStyle = '#b3261e'; ctx.fill();
    ctx.restore();
  }

  function foreArm(at, upper, angle, length, handName, bend) {
    const ex = at.x + Math.cos(upper * RAD) * UPPER;
    const ey = at.y + Math.sin(upper * RAD) * UPPER;
    const len = FORE * length;
    ctx.save();
    ctx.translate(ex, ey);
    ctx.save();
    ctx.rotate(angle * RAD);
    limb(len, 36, 21);
    ctx.lineWidth = 5;
    ctx.strokeStyle = INK;
    ctx.stroke();
    ctx.fillStyle = SKIN;
    ctx.fill();
    ctx.restore();
    // hide the seam where the forearm meets the upper arm
    ctx.save();
    ctx.rotate(upper * RAD);
    ctx.beginPath();
    ctx.moveTo(-15, -17.4); ctx.lineTo(0, -16.6); ctx.arc(0, 0, 16, -Math.PI / 2, Math.PI / 2); ctx.lineTo(-15, 17.4);
    ctx.closePath();
    ctx.fillStyle = SKIN;
    ctx.fill();
    ctx.restore();
    // hand, with its bangles
    const hand = HANDS[handName];
    ctx.rotate(angle * RAD);
    ctx.translate(len, 0);
    ctx.rotate(bend * RAD);
    const drawnRight = Math.cos(hand.angle * RAD) > 0;
    const facingRight = Math.cos(angle * RAD) > 0;
    if (drawnRight !== facingRight) ctx.scale(1, -1);
    ctx.rotate(-hand.angle * RAD);
    ctx.translate(-hand.x, -hand.y);
    part(hand.part);
    ctx.restore();
  }

  /* skirt and legs: drawn in thin rows so the silk can sway, the hips travel and the knees open */
  function lowerBody(hip, bend, t) {
    const [ax, ay, aw, ah, x0, y0, w, h] = PARTS.lower;
    const rows = 74;
    const rh = h / rows;
    const srh = ah / rows;
    const swing = s.swing || 0;
    const squash = 1 - bend * 0.13;
    for (let i = 0; i < rows; i += 1) {
      const y = y0 + i * rh;
      const k = Math.max(0, Math.min(1, (y - WAIST.y) / (FLOOR.y - WAIST.y)));
      const bell = Math.sin(Math.PI * Math.pow(k, 0.85));
      const wide = 1 + bend * 0.24 * bell + Math.abs(swing) * 0.03 * bell;
      const dx = hip * Math.pow(1 - k, 1.15) - swing * 13 * bell + Math.sin(t * 2.1 - k * 4.4) * 2.4 * bell;
      const cx = 300;
      ctx.drawImage(atlas, ax, ay + i * srh, aw, Math.min(srh + 1.2, ah - i * srh),
        cx + (x0 - cx) * wide + dx, FLOOR.y - (FLOOR.y - y) * squash, w * wide, (rh + 0.8) * squash);
    }
  }

  function drawShawl(root, dt, t) {
    const n = shawl.length;
    const seg = 25;
    if (!shawlReady) { shawl.forEach((p, i) => { p.x = p.px = root.x + i * 2; p.y = p.py = root.y + i * seg; }); shawlReady = true; }
    shawl[0].x = root.x; shawl[0].y = root.y;
    const step = Math.min(dt, 0.033) * 60;
    for (let i = 1; i < n; i += 1) {
      const p = shawl[i];
      const vx = (p.x - p.px) * 0.9;
      const vy = (p.y - p.py) * 0.9;
      p.px = p.x; p.py = p.y;
      p.x += vx + (Math.sin(t * 1.7 + i * 0.7) * 0.16 + 0.07 + (s.wind || 0)) * step;
      p.y += vy + 0.95 * step;
    }
    for (let k = 0; k < 4; k += 1) {
      for (let i = 1; i < n; i += 1) {
        const a = shawl[i - 1];
        const b = shawl[i];
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const d = Math.hypot(dx, dy) || 1;
        const off = (d - seg) / d;
        if (i === 1) { b.x -= dx * off; b.y -= dy * off; } else { a.x += dx * off * 0.5; a.y += dy * off * 0.5; b.x -= dx * off * 0.5; b.y -= dy * off * 0.5; }
      }
    }
    const L = [];
    const R = [];
    shawl.forEach((p, i) => {
      const a = shawl[Math.max(0, i - 1)];
      const b = shawl[Math.min(n - 1, i + 1)];
      const d = Math.hypot(b.x - a.x, b.y - a.y) || 1;
      const w = 9 + i * 2.1;
      const nx = -(b.y - a.y) / d;
      const ny = (b.x - a.x) / d;
      L.push([p.x + nx * w, p.y + ny * w]);
      R.push([p.x - nx * w, p.y - ny * w]);
    });
    const smooth = (pts, move) => {
      if (move) ctx.moveTo(...pts[0]); else ctx.lineTo(...pts[0]);
      for (let i = 1; i < pts.length - 1; i += 1) ctx.quadraticCurveTo(...pts[i], (pts[i][0] + pts[i + 1][0]) / 2, (pts[i][1] + pts[i + 1][1]) / 2);
      ctx.lineTo(...pts[pts.length - 1]);
    };
    ctx.beginPath();
    smooth(L, true);
    smooth([...R].reverse(), false);
    ctx.closePath();
    ctx.fillStyle = '#a33c2a';
    ctx.fill();
    ctx.lineWidth = 2.6; ctx.strokeStyle = INK; ctx.lineJoin = 'round'; ctx.stroke();
    const inset = (P, Q, f) => P.map((p, i) => [p[0] + (Q[i][0] - p[0]) * f, p[1] + (Q[i][1] - p[1]) * f]);
    ctx.lineWidth = 4; ctx.strokeStyle = LEAF;
    [0.13, 0.87].forEach((f) => { ctx.beginPath(); smooth(inset(L, R, f), true); ctx.stroke(); });
    ctx.lineWidth = 1.5; ctx.strokeStyle = GOLD;
    [0.24, 0.76].forEach((f) => { ctx.beginPath(); smooth(inset(L, R, f), true); ctx.stroke(); });
    ctx.lineWidth = 7; ctx.strokeStyle = GOLD; ctx.lineCap = 'butt';
    ctx.beginPath(); ctx.moveTo(...inset(L, R, 0.05)[n - 1]); ctx.lineTo(...inset(L, R, 0.95)[n - 1]); ctx.stroke();
  }

  const EYES = [
    { c: [343.4, 149], shape: [[329, 144.8], [337.5, 143.8], [346, 144.2], [351.6, 152.2], [342, 153.7], [334.5, 150.5]] },
    { c: [371.6, 153.6], shape: [[364, 155.7], [368, 150.8], [375, 149.8], [377.2, 152.5], [376.5, 156.4], [372, 157.6]] }
  ];
  function eyes() {
    EYES.forEach(({ c, shape }) => {
      const path = () => { ctx.beginPath(); shape.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.closePath(); };
      ctx.save();
      path();
      ctx.clip();
      ctx.beginPath();
      ctx.arc(c[0] + s.gaze.x * 4, c[1] + s.gaze.y * 1.8, 5.5, 0, 7);
      ctx.fillStyle = '#1a1512';
      ctx.fill();
      ctx.beginPath();
      ctx.arc(c[0] + s.gaze.x * 4 + 1.4, c[1] + s.gaze.y * 1.8 - 1.6, 1.2, 0, 7);
      ctx.fillStyle = '#fff';
      ctx.fill();
      ctx.restore();
      if (s.blink > 0.5) {
        path();
        ctx.fillStyle = '#b97d55'; ctx.fill();
        ctx.lineWidth = 1.8; ctx.strokeStyle = INK;
        ctx.beginPath(); ctx.moveTo(...shape[0]); ctx.lineTo(...shape[4]); ctx.lineTo(...shape[3]); ctx.stroke();
      }
    });
  }

  function update(dt) {
    const want = flat(target);
    const h = Math.min(dt, 0.04);
    for (let i = 0; i < now.length; i += 1) {
      vel[i] += ((want[i] - now[i]) * 78 - vel[i] * 13.5) * h;
      now[i] += vel[i] * h;
    }
    // hands change shape mid-gesture, when they are moving fastest
    if (hands.l !== target.hl && Math.abs(want[7] - now[7]) + Math.abs(want[6] - now[6]) < 60) hands.l = target.hl;
    if (hands.r !== target.hr && Math.abs(want[11] - now[11]) + Math.abs(want[10] - now[10]) < 60) hands.r = target.hr;
  }

  function draw(dt, t) {
    update(dt);
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    if (s.reveal <= 0.001) return;
    ctx.save();
    paint(dt, t, now);
    ctx.restore();
  }

  function paint(dt, t, [hip, bend, lean, neck, head, foot, l1, l2, lf, lh, r1, r2, rf, rh]) {
    const k = scale * dpr;
    ctx.setTransform(k, 0, 0, k, VIEW.l * k, VIEW.t * k);
    if (s.reveal < 0.999) {
      // colour rises like water up a cloth
      ctx.beginPath();
      const top = 20 - s.reveal * (FIGURE_H + 60);
      ctx.moveTo(-VIEW.l, 60);
      ctx.lineTo(-VIEW.l, top);
      for (let x = -VIEW.l; x <= VIEW.r; x += 20) ctx.lineTo(x, top + Math.sin(x * 0.03 + t * 5) * 9);
      ctx.lineTo(VIEW.r, 60);
      ctx.closePath();
      ctx.clip();
    }
    const breathe = Math.sin(t * 1.9);
    const stepLift = Math.abs(Math.sin(s.step)) * 9;
    // contact shadow
    ctx.save();
    ctx.globalAlpha = 0.2 * Math.max(0.25, 1 - s.lift / 90);
    ctx.fillStyle = '#06100b';
    ctx.beginPath();
    ctx.ellipse(0, 2, 88 * (0.55 + 0.45 * Math.abs(Math.cos(s.turn))), 9, 0, 0, 7);
    ctx.fill();
    ctx.restore();

    const cos = Math.cos(s.turn);
    ctx.translate(0, -s.lift - stepLift);
    ctx.scale(Math.sign(cos || 1) * Math.max(0.1, Math.abs(cos)), 1);
    ctx.translate(-FLOOR.x, -FLOOR.y);

    const drop = bend * 0.13 * (FLOOR.y - WAIST.y) - breathe * 1.1;
    const la = lean * RAD;
    const toRoot = (p) => {
      const x = p.x - WAIST.x;
      const y = p.y - WAIST.y;
      return { x: WAIST.x + hip + x * Math.cos(la) - y * Math.sin(la), y: WAIST.y + drop + x * Math.sin(la) + y * Math.cos(la) };
    };
    const inTorso = (fn) => {
      ctx.save();
      ctx.translate(WAIST.x + hip, WAIST.y + drop);
      ctx.rotate(la);
      ctx.translate(-WAIST.x, -WAIST.y);
      fn();
      ctx.restore();
    };

    drawShawl(toRoot({ x: 372, y: 236 }), dt, t);
    inTorso(() => {
      upperArm(SHOULDER_L, l1);
      part('torso');
    });
    // the free foot, then the skirt over its ankle
    ctx.save();
    ctx.translate(386 + bend * 14, 690);
    ctx.rotate((foot + Math.sin(s.step * 2) * (s.stepAmp || 0) * 16) * RAD);
    ctx.translate(-386, -690);
    part('foot');
    ctx.restore();
    lowerBody(hip, bend, t);
    inTorso(() => {
      upperArm(SHOULDER_R, r1);
      part('strap');
      foreArm(SHOULDER_L, l1, l2, lf, hands.l, lh);
      foreArm(SHOULDER_R, r1, r2, rf, hands.r, rh);
      ctx.translate(NECK.x + neck, NECK.y + breathe * 0.5);
      ctx.rotate((head + s.gaze.x * 3.2) * RAD);
      ctx.translate(-NECK.x, -NECK.y);
      part('head');
      eyes();
    });
  }

  return {
    state: s,
    resize,
    draw,
    setPose(name) { target = POSES[name] || POSES.tribhanga; },
    snap(name) { target = POSES[name]; flat(target).forEach((v, i) => { now[i] = v; vel[i] = 0; }); hands = { l: target.hl, r: target.hr }; },
    /* place the canvas so her standing point is at (x, y) on screen */
    place(x, y, z = 1) { canvas.style.transform = `translate3d(${x - VIEW.l * scale * z}px, ${y - VIEW.t * scale * z}px, 0) scale(${z})`; }
  };
}
