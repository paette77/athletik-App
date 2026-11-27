// Mini-Animations-Engine: Strichfigur mit Gelenken, Keyframes, 2-Gelenk-IK.
// Koordinaten: SVG viewBox 0 -35 220 195, Boden bei y = 150, Figur blickt nach rechts.
// Winkel: 0 = nach unten, 90 = nach vorn (rechts), 180 = nach oben, 270 = nach hinten (links).
import { ANIMS } from './anims.js';

const LEN = { torso: 46, neck: 13, head: 9, ua: 26, fa: 24, th: 40, sh: 38, ft: 12 };
const NS = 'http://www.w3.org/2000/svg';
const RAD = Math.PI / 180;
const dir = (a) => [Math.sin(a * RAD), Math.cos(a * RAD)];
const add = (p, d, l) => [p[0] + d[0] * l, p[1] + d[1] * l];

const SIDE = { hip: [110, 68], t: 180, h: 0, a1: 10, e1: 10, l1: 0, k1: 0, f1: 90, dx: 0, dy: 0, b1: -1, b2: -1, c1: 1, c2: 1 };
const FRONT = { ...SIDE, a1: -6, e1: -6, f1: -100, b1: 1, b2: -1, c1: 1, c2: -1 };

function ik(root, target, a, b, s) {
  const dx = target[0] - root[0], dy = target[1] - root[1];
  const d = Math.hypot(dx, dy) || 0.001;
  const ux = dx / d, uy = dy / d;
  const dc = Math.min(a + b - 0.01, Math.max(Math.abs(a - b) + 0.01, d));
  const cosA = (a * a + dc * dc - b * b) / (2 * a * dc);
  const sinA = Math.sqrt(Math.max(0, 1 - cosA * cosA));
  const px = -uy, py = ux;
  return [
    [root[0] + a * (ux * cosA + s * px * sinA), root[1] + a * (uy * cosA + s * py * sinA)],
    [root[0] + ux * dc, root[1] + uy * dc],
  ];
}

function normalize(key, view) {
  const k = { ...(view === 'front' ? FRONT : SIDE), ...key };
  const front = view === 'front';
  for (const b of ['a', 'e', 'l', 'k', 'f']) {
    if (key[b + '2'] === undefined) k[b + '2'] = front ? -k[b + '1'] : k[b + '1'];
  }
  for (const b of ['w', 'n', 'kn', 'el']) {
    if (k[b + '1'] && !k[b + '2']) k[b + '2'] = front ? [2 * k.hip[0] - k[b + '1'][0], k[b + '1'][1]] : [...k[b + '1']];
  }
  return k;
}

function lerp(a, b, f) {
  const o = {};
  for (const key in a) {
    const va = a[key], vb = b[key] ?? va;
    o[key] = Array.isArray(va) ? [va[0] + (vb[0] - va[0]) * f, va[1] + (vb[1] - va[1]) * f]
      : typeof va === 'number' ? va + (vb - va) * f : va;
  }
  return o;
}

function solve(k, view) {
  const J = { hip: k.hip };
  const td = dir(k.t);
  J.neck = add(J.hip, td, LEN.torso);
  J.head = add(J.neck, dir(k.t + k.h), LEN.neck);
  if (view === 'front') {
    const p = [td[1], -td[0]];
    J.sh1 = add(J.neck, p, 15); J.sh2 = add(J.neck, p, -15);
    J.hp1 = add(J.hip, p, 9); J.hp2 = add(J.hip, p, -9);
  } else {
    J.sh1 = J.sh2 = J.neck; J.hp1 = J.hp2 = J.hip;
  }
  for (const i of [1, 2]) {
    if (k['el' + i] && k['w' + i]) { J['el' + i] = k['el' + i]; J['wr' + i] = k['w' + i]; }
    else if (k['w' + i]) [J['el' + i], J['wr' + i]] = ik(J['sh' + i], k['w' + i], LEN.ua, LEN.fa, k['c' + i]);
    else { J['el' + i] = add(J['sh' + i], dir(k['a' + i]), LEN.ua); J['wr' + i] = add(J['el' + i], dir(k['e' + i]), LEN.fa); }

    if (k['kn' + i] && k['n' + i]) { J['kn' + i] = k['kn' + i]; J['an' + i] = k['n' + i]; }
    else if (k['n' + i]) [J['kn' + i], J['an' + i]] = ik(J['hp' + i], k['n' + i], LEN.th, LEN.sh, k['b' + i]);
    else { J['kn' + i] = add(J['hp' + i], dir(k['l' + i]), LEN.th); J['an' + i] = add(J['kn' + i], dir(k['k' + i]), LEN.sh); }
    J['to' + i] = add(J['an' + i], dir(k['f' + i]), LEN.ft);
  }
  if (k.dx || k.dy) for (const n in J) J[n] = [J[n][0] + k.dx, J[n][1] + k.dy];
  return J;
}

const el = (name, attrs, parent) => {
  const e = document.createElementNS(NS, name);
  for (const a in attrs) e.setAttribute(a, attrs[a]);
  parent?.appendChild(e);
  return e;
};
const setLine = (l, p, q) => {
  l.setAttribute('x1', p[0].toFixed(1)); l.setAttribute('y1', p[1].toFixed(1));
  l.setAttribute('x2', q[0].toFixed(1)); l.setAttribute('y2', q[1].toFixed(1));
};
const ease = (f) => f * f * (3 - 2 * f);

export function hasAnim(exId) { return !!ANIMS[exId]; }

// opts.key: nur diesen Keyframe statisch zeigen (für die Prüfseite dev/animationen.html)
export function mountAnim(box, exId, opts = {}) {
  const def = ANIMS[exId];
  box.replaceChildren();
  if (!def) return;
  const view = def.view || 'side';
  const keys = def.keys.map((k) => normalize(k, view));
  const svg = el('svg', { viewBox: '0 -35 220 195', role: 'img', 'aria-label': 'Animierte Übungsausführung' });

  // statische Requisiten (hinter der Figur)
  for (const p of def.props || []) {
    if (p.mat) el('rect', { class: 'mat', x: p.mat[0], y: p.mat[1], width: p.mat[2], height: p.mat[3], rx: 8 }, svg);
  }
  if (!def.noFloor) el('line', { class: 'floor', x1: 0, y1: 151.5, x2: 220, y2: 151.5 }, svg);
  for (const p of def.props || []) {
    if (p.box) el('rect', { class: 'prop', x: p.box[0], y: p.box[1], width: p.box[2], height: p.box[3], rx: 3 }, svg);
    if (p.wall != null) el('line', { class: 'prop-line', x1: p.wall, y1: -35, x2: p.wall, y2: 150, 'stroke-width': 6 }, svg);
    if (p.bar) el('circle', { class: 'prop', cx: p.bar[0], cy: p.bar[1], r: 4 }, svg);
  }

  // dynamische Linien (Bänder, Kabel) hinter der Figur
  const dyn = [];
  for (const p of def.props || []) {
    if (p.band) dyn.push({ pts: p.band, node: el('line', { class: 'band' }, svg) });
    if (p.cable) dyn.push({ pts: p.cable, node: el('line', { class: 'prop-line', 'stroke-width': 1.5 }, svg) });
  }

  const far = el('g', { class: view === 'front' ? 'fig' : 'fig-far', 'stroke-width': 7 }, svg);
  const near = el('g', { class: 'fig', 'stroke-width': 7 }, svg);
  const segs = [];
  const seg = (g, a, b, w) => segs.push({ a, b, node: el('line', w ? { 'stroke-width': w } : {}, g) });
  seg(far, 'sh2', 'el2'); seg(far, 'el2', 'wr2');
  seg(far, 'hp2', 'kn2'); seg(far, 'kn2', 'an2'); seg(far, 'an2', 'to2', 5);
  seg(near, 'hip', 'neck', 10);
  if (view === 'front') { seg(near, 'sh1', 'sh2', 7); seg(near, 'hp1', 'hp2', 7); }
  seg(near, 'hp1', 'kn1'); seg(near, 'kn1', 'an1'); seg(near, 'an1', 'to1', 5);
  seg(near, 'sh1', 'el1'); seg(near, 'el1', 'wr1');
  const head = el('circle', { class: 'head', r: LEN.head }, svg);

  // Gewichte an Gelenken (vor der Figur)
  const weights = (def.props || []).filter((p) => p.w).map((p) => ({ at: p.w, node: el('circle', { class: 'prop', r: p.r || 6 }, svg) }));
  box.appendChild(svg);

  const pt = (J, v) => (typeof v === 'string' ? J[v] : v);
  const draw = (J) => {
    for (const s of segs) setLine(s.node, J[s.a], J[s.b]);
    head.setAttribute('cx', J.head[0].toFixed(1)); head.setAttribute('cy', J.head[1].toFixed(1));
    for (const w of weights) { w.node.setAttribute('cx', J[w.at][0].toFixed(1)); w.node.setAttribute('cy', J[w.at][1].toFixed(1)); }
    for (const d of dyn) setLine(d.node, pt(J, d.pts[0]), pt(J, d.pts[1]));
  };

  const n = keys.length;
  if (opts.key != null) { draw(solve(keys[opts.key % n], view)); return; }
  const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  if (reduce || n === 1) { draw(solve(keys[Math.min(1, n - 1)], view)); return; }
  const dur = def.dur || 2400;
  const start = performance.now();
  const frame = (now) => {
    if (!svg.isConnected) return;
    // rAF-Zeitstempel kann knapp vor performance.now() liegen → nie negativ werden lassen
    const tt = ((Math.max(0, now - start) % dur) / dur) * n;
    const i = Math.min(n - 1, Math.floor(tt));
    draw(solve(lerp(keys[i], keys[(i + 1) % n], ease(tt - i)), view));
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
}
