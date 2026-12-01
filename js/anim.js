// Mini-Animations-Engine: Muskelfigur mit Gelenken, Keyframes, 2-Gelenk-IK.
// Koordinaten: SVG viewBox 0 -35 220 195, Boden bei y = 150, Figur blickt nach rechts.
// Winkel: 0 = nach unten, 90 = nach vorn (rechts), 180 = nach oben, 270 = nach hinten (links).
// Jedes Körperteil besteht aus zwei Hälften (vorn/hinten), damit einzelne Muskeln farbig markiert werden können.
import { ANIMS, MUSCLES } from './anims.js';

const LEN = { torso: 46, neck: 13, head: 9, ua: 26, fa: 24, th: 40, sh: 38, ft: 12 };
const NS = 'http://www.w3.org/2000/svg';
const RAD = Math.PI / 180;
const dir = (a) => [Math.sin(a * RAD), Math.cos(a * RAD)];
const add = (p, d, l) => [p[0] + d[0] * l, p[1] + d[1] * l];

const SIDE = { hip: [110, 68], t: 180, h: 0, a1: 10, e1: 10, l1: 0, k1: 0, f1: 90, dx: 0, dy: 0, b1: -1, b2: -1, c1: 1, c2: 1 };
const FRONT = { ...SIDE, a1: -6, e1: -6, f1: -100, b1: 1, b2: -1, c1: 1, c2: -1 };

// Muskelnamen für die Legende
export const MUSCLE_NAMES = {
  quad: 'Oberschenkel vorn', ham: 'Oberschenkel hinten', glute: 'Gesäß', gmed: 'Hüfte seitlich', add: 'Adduktoren',
  calf: 'Wade', abs: 'Bauch & Rumpf', lowback: 'unterer Rücken', chest: 'Brust', back: 'Rücken', delt: 'Schulter',
  bic: 'Bizeps', tri: 'Trizeps', fore: 'Unterarm & Griff', hipflex: 'Hüftbeuger',
};

// Breitenprofile (athletischer Körperbau): [Position 0..1 entlang des Knochens, Breite vorn, Breite hinten]
const PROF = {
  pelvis: [[0, 5, 7], [0.3, 7, 11.2], [0.7, 7.4, 10], [1, 7.4, 8.6]],
  torsoLow: [[0, 7.4, 8.6], [0.5, 7.6, 7.6], [1, 8.8, 8.4]],
  torsoUp: [[0, 8.8, 8.4], [0.42, 12.8, 10.4], [0.68, 13, 10.6], [0.88, 11, 9.6], [1, 7, 7.6]],
  torsoLowF: [[0, 11.5, 11.5], [0.55, 10, 10], [1, 11.5, 11.5]],
  torsoUpF: [[0, 11.5, 11.5], [0.5, 14.5, 14.5], [0.86, 16.5, 16.5], [1, 11, 11]],
  neck: [[0, 4.6, 4.6], [1, 4, 4]],
  thigh: [[0, 5.6, 5.6], [0.07, 8.2, 8], [0.22, 9.2, 8.4], [0.55, 8, 7.4], [0.85, 6.6, 5.4], [1, 5, 4.8]],
  shin: [[0, 4.8, 4.8], [0.28, 4.2, 7.4], [0.5, 3.6, 6.2], [0.75, 3, 3.4], [1, 2.6, 2.6]],
  uarm: [[0, 3.6, 3.8], [0.08, 6, 6.2], [0.18, 6.4, 6.2], [0.5, 6.3, 5.6], [0.8, 4.8, 4.6], [1, 3.6, 3.6]],
  farm: [[0, 4.2, 4], [0.25, 4.9, 4.3], [0.65, 3.6, 3.2], [1, 2.6, 2.6]],
  hand: [[0, 2.6, 2.6], [0.45, 3.1, 2.9], [0.85, 2.7, 2.5], [1, 1.6, 1.6]],
  foot: [[0, 3.8, 3.6], [0.5, 3.4, 2.8], [0.85, 2.7, 2.2], [1, 1.6, 1.4]],
};
// Muskelkonturen: Linien in Knochen-Koordinaten [t, Anteil der Breite] auf Seite +1 (vorn) bzw. −1 (hinten)
const DETAIL = {
  thigh: [[1, [[0.1, 0.62], [0.45, 0.32], [0.85, 0.18]]], [1, [[0.62, 0.9], [0.8, 0.55], [0.94, 0.62]]], [-1, [[0.18, 0.5], [0.55, 0.42], [0.86, 0.3]]]],
  shin: [[-1, [[0.08, 0.25], [0.28, 0.6], [0.5, 0.42], [0.68, 0.15]]], [1, [[0.12, 0.45], [0.55, 0.5], [0.85, 0.35]]]],
  uarm: [[1, [[0.3, 0.15], [0.6, 0.02], [0.88, 0.12]]], [-1, [[0.04, 0.95], [0.22, 0.55], [0.36, 0.05]]], [1, [[0.06, 0.9], [0.24, 0.6], [0.38, 0.2]]]],
  farm: [[1, [[0.08, 0.5], [0.4, 0.22], [0.8, 0.1]]]],
  pelvis: [[1, [[0.35, 0.2], [0.85, 0.75]]], [-1, [[0.1, 0.3], [0.32, 0.8]]]],
  torsoLow: [[1, [[0.28, 0.98], [0.3, 0.62]]], [1, [[0.62, 0.98], [0.64, 0.62]]], [-1, [[0.1, 0.25], [0.9, 0.3]]]],
  torsoUp: [[1, [[0.3, 0.98], [0.36, 0.62], [0.52, 0.3]]], [-1, [[0.06, 0.72], [0.4, 0.88], [0.72, 0.6]]], [1, [[0.04, 0.98], [0.06, 0.62]]]],
  neck: [[1, [[0.1, 0.55], [0.9, -0.3]]]],
  torsoLowF: [[1, [[0.2, 0.03], [1, 0.03]]], [1, [[0.45, 0.03], [0.47, 0.5]]], [-1, [[0.45, 0.03], [0.47, 0.5]]],
    [1, [[0.75, 0.03], [0.77, 0.52]]], [-1, [[0.75, 0.03], [0.77, 0.52]]], [1, [[0.02, 0.3], [0.25, 0.62], [0.5, 0.92]]], [-1, [[0.02, 0.3], [0.25, 0.62], [0.5, 0.92]]]],
  torsoUpF: [[1, [[0, 0.03], [0.4, 0.03]]], [1, [[0.38, 0.04], [0.42, 0.5], [0.58, 0.82]]], [-1, [[0.38, 0.04], [0.42, 0.5], [0.58, 0.82]]],
    [1, [[0.05, 0.56], [0.2, 0.72]]], [-1, [[0.05, 0.56], [0.2, 0.72]]]],
  torsoLowB: [[1, [[0, 0.02], [1, 0.02]]], [1, [[0.6, 0.3], [0.9, 0.6]]], [-1, [[0.6, 0.3], [0.9, 0.6]]]],
  torsoUpB: [[1, [[0, 0.02], [0.92, 0.02]]], [1, [[0.48, 0.22], [0.62, 0.5], [0.82, 0.42]]], [-1, [[0.48, 0.22], [0.62, 0.5], [0.82, 0.42]]]],
  thighF: [[1, [[0.15, 0.1], [0.5, 0.05], [0.85, 0.2]]], [-1, [[0.6, 0.75], [0.82, 0.45], [0.94, 0.55]]]],
  shinF: [[1, [[0.12, 0.2], [0.6, 0.1]]]],
  uarmF: [[1, [[0.3, 0.1], [0.7, 0.05]]]],
  foot: [[-1, [[0.02, 0.7], [0.5, 0.72], [0.98, 0.6]]]],
};
// Kopf in Kopf-Koordinaten [nach vorn, nach oben] (Radius ≈ 9)
const HEAD_SIDE = [[-8.4, -1.5], [-8.6, 2.5], [-7.4, 6.4], [-4.2, 9], [0, 9.8], [4, 9], [6.9, 6.6], [8.2, 3.4], [8, 1.4],
  [9.8, -1], [10.2, -1.9], [8.6, -2.6], [8.9, -3.8], [8.4, -4.9], [8.3, -6.4], [7.2, -7.8], [4.6, -8.3], [1.5, -7.4], [-2.6, -8], [-6.4, -5.2]];
const HAIR_SIDE = [[-8.9, 0.6], [-8.9, 4.2], [-7.2, 8], [-3.8, 10.4], [0.6, 10.7], [4.6, 9.8], [7.4, 7.2], [7, 6.4], [4, 7.6], [0, 7.6], [-3.4, 6.8], [-5.6, 4.6], [-6.6, 0.4]];
const EAR_SIDE = [[-0.6, 2], [-2.6, 1.8], [-3.3, -0.6], [-2.4, -2.8], [-0.9, -2.6]];
const HEAD_FRONT = [[0, 10], [4.6, 9], [7.4, 4.8], [7.6, -0.2], [6.4, -5.2], [3.6, -8.8], [0, -10.2], [-3.6, -8.8], [-6.4, -5.2], [-7.6, -0.2], [-7.4, 4.8], [-4.6, 9]];
const HAIR_FRONT = [[0, 11], [5.2, 9.8], [8, 5.4], [7.8, 2.6], [6.6, 5.6], [3.4, 7.4], [0, 7.6], [-3.4, 7.4], [-6.6, 5.6], [-7.8, 2.6], [-8, 5.4], [-5.2, 9.8]];
const HAIR_BACK = [[0, 11], [5.2, 9.8], [8, 5.4], [7.9, 1.6], [6, 0.4], [0, 0.8], [-6, 0.4], [-7.9, 1.6], [-8, 5.4], [-5.2, 9.8]];
// Welche Muskeln liegen auf welcher Hälfte (Seitenansicht). In der Frontansicht färbt ein Muskel beide Hälften.
const REGION = {
  pelvis: { f: ['hipflex'], b: ['glute', 'gmed'] },
  torsoLow: { f: ['abs'], b: ['lowback'] },
  torsoUp: { f: ['abs', 'chest'], b: ['back'] },
  torsoLowF: { f: ['abs'], b: ['abs'] },
  torsoUpF: { f: ['chest'], b: ['chest'] },
  // Frontansicht von hinten/oben (z. B. Bauchlage): Rücken statt Brust sichtbar
  torsoLowB: { f: ['lowback', 'glute'], b: ['lowback', 'glute'] },
  torsoUpB: { f: ['back'], b: ['back'] },
  thigh: { f: ['quad', 'hipflex'], b: ['ham'] },
  shin: { f: [], b: ['calf'] },
  uarm: { f: ['bic'], b: ['tri'] },
  farm: { f: ['fore'], b: ['fore'] },
};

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
  J.mid = add(J.hip, td, LEN.torso * 0.5);
  J.pel = add(J.hip, td, 11);
  J.pb = add(J.hip, td, -5);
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
    const fd = dir(k['f' + i]);
    J['to' + i] = add(J['an' + i], fd, LEN.ft);
    J['he' + i] = add(J['an' + i], fd, -3.5);
    // Hand: in Verlängerung des Unterarms, auf dem Boden flach aufgesetzt
    const wr = J['wr' + i], elb = J['el' + i];
    let hd = [wr[0] - elb[0], wr[1] - elb[1]];
    const hl = Math.hypot(...hd) || 1;
    hd = [hd[0] / hl, hd[1] / hl];
    if (wr[1] + (k.dy || 0) > 141) hd = [view === 'front' ? Math.sign(wr[0] - J.hip[0]) || 1 : 1, 0];
    J['ha' + i] = add(wr, hd, 6.5);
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
const f1 = (n) => n.toFixed(1);

// Glatte Kurve durch Punkte (Catmull-Rom → kubische Bézier)
function smooth(pts) {
  let d = '';
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)];
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C${f1(c1[0])} ${f1(c1[1])} ${f1(c2[0])} ${f1(c2[1])} ${f1(p2[0])} ${f1(p2[1])}`;
  }
  return d;
}

// Eine Hälfte eines Körperteils: von der Mittellinie A→B zur Außenkante auf der Seite "side" (+1 vorn, −1 hinten)
function halfPath(A, B, prof, side, s) {
  const dx = B[0] - A[0], dy = B[1] - A[1];
  const L = Math.hypot(dx, dy) || 0.001;
  const d = [dx / L, dy / L];
  const n = [s * -d[1] * side, s * d[0] * side];
  const col = side > 0 ? 1 : 2;
  const pts = prof.map((p) => [A[0] + d[0] * L * p[0] + n[0] * p[col], A[1] + d[1] * L * p[0] + n[1] * p[col]]);
  return `M${f1(A[0])} ${f1(A[1])} L${f1(pts[0][0])} ${f1(pts[0][1])}${smooth(pts)} L${f1(B[0])} ${f1(B[1])} Z`;
}

// Breite des Profils an Stelle t auf einer Seite
function widthAt(prof, t, side) {
  const col = side > 0 ? 1 : 2;
  for (let i = 1; i < prof.length; i++) {
    if (t <= prof[i][0]) {
      const a = prof[i - 1], b = prof[i];
      const f = (t - a[0]) / ((b[0] - a[0]) || 1);
      return a[col] + (b[col] - a[col]) * f;
    }
  }
  return prof.at(-1)[col];
}
// Punkt in Knochen-Koordinaten: t entlang A→B, w = Abstand zur Mittellinie auf Seite "side"
function boneFrame(A, B, s) {
  const dx = B[0] - A[0], dy = B[1] - A[1];
  const L = Math.hypot(dx, dy) || 0.001;
  const d = [dx / L, dy / L], n = [s * -d[1], s * d[0]];
  return (t, side, w) => [A[0] + d[0] * L * t + n[0] * side * w, A[1] + d[1] * L * t + n[1] * side * w];
}
// Schattierungs-Streifen zwischen den Anteilen f0 und f1 der Breite, an den Enden spitz zulaufend
const BAND_T = [0.04, 0.2, 0.4, 0.6, 0.8, 0.96];
function bandPath(A, B, prof, side, s, f0, f1) {
  const at = boneFrame(A, B, s);
  const mid = (f0 + f1) / 2;
  const taper = (t) => Math.min(1, Math.sin(Math.PI * t) * 1.6);
  const outer = BAND_T.map((t) => at(t, side, (mid + (f1 - mid) * taper(t)) * widthAt(prof, t, side)));
  const inner = BAND_T.map((t) => at(t, side, (mid + (f0 - mid) * taper(t)) * widthAt(prof, t, side))).reverse();
  return `M${f1s(outer[0])}${smooth(outer)} L${f1s(inner[0])}${smooth(inner)} Z`;
}
function detailPath(A, B, prof, side, s, pts) {
  const at = boneFrame(A, B, s);
  const p = pts.map(([t, f]) => at(t, side, f * widthAt(prof, t, f < 0 ? -side : side)));
  return `M${f1s(p[0])}${smooth(p)}`;
}
const f1s = (p) => `${f1(p[0])} ${f1(p[1])}`;
// Kopf-Koordinaten: [nach vorn bzw. zur Seite, nach oben] → SVG
function headPath(H, neck, pts, closed = true) {
  const up = [H[0] - neck[0], H[1] - neck[1]];
  const l = Math.hypot(...up) || 1;
  const u = [up[0] / l, up[1] / l], fw = [-u[1], u[0]];
  const p = pts.map(([a, b]) => [H[0] + fw[0] * a + u[0] * b, H[1] + fw[1] * a + u[1] * b]);
  if (!closed) return `M${f1s(p[0])}${smooth(p)}`;
  const ring = [...p, p[0], p[1]];
  let d = `M${f1s(p[0])}`;
  for (let i = 0; i < p.length; i++) {
    const p0 = ring[(i - 1 + p.length) % p.length] ?? p.at(-1), q1 = ring[i], q2 = ring[i + 1], q3 = ring[i + 2];
    const c1 = [q1[0] + (q2[0] - p0[0]) / 6, q1[1] + (q2[1] - p0[1]) / 6];
    const c2 = [q2[0] - (q3[0] - q1[0]) / 6, q2[1] - (q3[1] - q1[1]) / 6];
    d += ` C${f1(c1[0])} ${f1(c1[1])} ${f1(c2[0])} ${f1(c2[1])} ${f1s(q2)}`;
  }
  return d + ' Z';
}

export function hasAnim(exId) { return !!ANIMS[exId]; }

// Muskel-Angabe "quad" gilt für beide Seiten, "quad1"/"quad2" nur für das nahe/ferne Bein bzw. den Arm
function parseMuscles(list = []) {
  return list.map((m) => { const side = /[12]$/.test(m) ? Number(m.at(-1)) : 0; return { key: side ? m.slice(0, -1) : m, side }; });
}

// opts.key: nur diesen Keyframe statisch zeigen (Prüfseite dev/animationen.html); opts.legend = false: ohne Legende
export function mountAnim(box, exId, opts = {}) {
  const def = ANIMS[exId];
  box.replaceChildren();
  if (!def) return;
  const view = def.view || 'side';
  const front = view === 'front';
  const keys = def.keys.map((k) => normalize(k, view));
  const mus = MUSCLES[exId] || { work: [] };
  const stretch = !!mus.stretch;
  const active = parseMuscles(mus.work);
  const hit = (keysHere, limb) => active.some((m) => keysHere.includes(m.key) && (!m.side || !limb || m.side === limb));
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
    // Geräteteil als Linie (Polster, Fußplatte, Schiene); Punkte fest oder [Gelenk, dx, dy]
    if (p.line) dyn.push({ pts: p.line, node: el('line', { class: 'prop-line', 'stroke-width': p.sw || 3 }, svg) });
  }

  // Ebenen: jede hat eine Umriss- und eine Füllschicht, so entsteht eine saubere Silhouette ohne innere Nähte
  const layer = (cls) => {
    const g = el('g', { class: cls }, svg);
    return { line: el('g', { class: 'body-line' }, g), fill: el('g', {}, g) };
  };
  const shapes = [];
  const markCls = stretch ? 'mus-st' : 'mus';
  // noLine: nur Füllung (Abdeckung, z. B. Becken über dem Oberschenkel-Ansatz)
  const part = (L, a, b, profName, region, s, limb, extra = 'body', noLine = false) => {
    const prof = PROF[profName];
    for (const side of [1, -1]) {
      const r = REGION[region];
      let keysHere = region ? [...(r[front ? 'f' : side > 0 ? 'f' : 'b'] || []), ...(front ? r.b : []), ...(r.both || [])] : [];
      // Frontansicht Oberschenkel: Außenseite = Hüfte seitlich, Innenseite = Adduktoren (Bein 1 links, Bein 2 rechts)
      if (front && region === 'thigh') {
        const outer = (limb === 1 && side < 0) || (limb === 2 && side > 0);
        keysHere = keysHere.filter((k) => k !== 'add').concat(outer ? ['gmed'] : ['add']);
      }
      const cls = extra !== 'body' ? extra : keysHere.length && hit(keysHere, limb) ? markCls : 'body';
      const fill = el('path', { class: cls }, L.fill);
      shapes.push({ kind: 'half', a, b, prof, side, s, nodes: noLine ? [fill] : [el('path', {}, L.line), fill] });
    }
    // Volumen: Licht auf der Vorderseite, Schatten auf der Rückseite, dazu Muskelkonturen
    shapes.push({ kind: 'band', a, b, prof, side: -1, s, f0: 0.42, f1: 1, nodes: [el('path', { class: 'shade' }, L.fill)] });
    shapes.push({ kind: 'band', a, b, prof, side: -1, s, f0: 0.78, f1: 1, nodes: [el('path', { class: 'shade' }, L.fill)] });
    shapes.push({ kind: 'band', a, b, prof, side: 1, s, f0: 0.18, f1: 0.58, nodes: [el('path', { class: 'hl' }, L.fill)] });
    const det = (front && DETAIL[profName + 'F']) || (front && ['thigh', 'shin', 'uarm', 'farm'].includes(profName) ? [] : DETAIL[region] || DETAIL[profName] || []);
    for (const [side, pts] of det) shapes.push({ kind: 'detail', a, b, prof, side, s, pts, nodes: [el('path', { class: extra === 'shoe' ? 'sole' : 'mdef' }, L.fill)] });
  };
  // Gelenk-Rundung; outline = false: ohne dunklen Ring (Schulter liegt über dem Rumpf)
  const joint = (L, at, r, keysHere = [], limb = 0, outline = true) => {
    const cls = keysHere.length && hit(keysHere, limb) ? markCls : 'body';
    const nodes = [el('circle', { r, class: cls }, L.fill)];
    if (outline) nodes.push(el('circle', { r: r + 1.1 }, L.line));
    shapes.push({ kind: 'dot', at, nodes });
  };
  const leg = (L, i) => {
    part(L, 'hp' + i, 'kn' + i, 'thigh', 'thigh', -1, i);
    joint(L, 'kn' + i, 4.6);
    part(L, 'kn' + i, 'an' + i, 'shin', 'shin', -1, i);
    joint(L, 'an' + i, 2.6);
    part(L, 'he' + i, 'to' + i, 'foot', null, -1, i, 'shoe');
  };
  const arm = (L, i) => {
    // Schulter zuerst: der Oberarm liegt darüber, nur die Rundung des Deltamuskels bleibt sichtbar
    joint(L, 'sh' + i, front ? 6 : 6.4, ['delt'], i, false);
    part(L, 'sh' + i, 'el' + i, 'uarm', 'uarm', -1, i);
    joint(L, 'el' + i, 3.4);
    part(L, 'el' + i, 'wr' + i, 'farm', 'farm', -1, i);
    part(L, 'wr' + i, 'ha' + i, 'hand', null, -1, i);
  };

  if (front) {
    // Beine und Rumpf in einer Ebene: keine Umrisslinie quer über die Hüfte
    const torso = layer('fig-body');
    leg(torso, 1); leg(torso, 2);
    const fromBack = !!mus.backView;
    part(torso, 'hip', 'mid', 'torsoLowF', fromBack ? 'torsoLowB' : 'torsoLowF', 1);
    part(torso, 'mid', 'neck', 'torsoUpF', fromBack ? 'torsoUpB' : 'torsoUpF', 1);
    part(torso, 'neck', 'head', 'neck', null, 1);
    const arms = layer('fig-body');
    arm(arms, 1); arm(arms, 2);
  } else {
    const far = layer('fig-body fig-far');
    arm(far, 2); leg(far, 2);
    const torso = layer('fig-body');
    part(torso, 'pb', 'pel', 'pelvis', 'pelvis', 1);
    part(torso, 'pel', 'mid', 'torsoLow', 'torsoLow', 1);
    part(torso, 'mid', 'neck', 'torsoUp', 'torsoUp', 1);
    part(torso, 'neck', 'head', 'neck', null, 1);
    const near = layer('fig-body');
    leg(near, 1);
    // Becken noch einmal ohne Umriss über den Oberschenkel-Ansatz: keine Kante am Gesäß
    part(near, 'pb', 'pel', 'pelvis', 'pelvis', 1, 0, 'body', true);
    arm(layer('fig-body'), 1);
  }
  // Kopf mit Gesicht (Seitenansicht) bzw. Haaransatz und Ohren (Frontansicht)
  const headG = layer('fig-body');
  const backHead = front && !!mus.backView;
  const headShape = front ? HEAD_FRONT : HEAD_SIDE;
  const headParts = [
    { pts: headShape, nodes: [el('path', {}, headG.line), el('path', { class: 'body' }, headG.fill)] },
    { pts: front ? (backHead ? HAIR_BACK : HAIR_FRONT) : HAIR_SIDE, nodes: [el('path', { class: 'hair' }, headG.fill)] },
  ];
  if (!front) {
    headParts.push({ pts: EAR_SIDE, open: true, nodes: [el('path', { class: 'mdef' }, headG.fill)] });
    headParts.push({ pts: [[5.4, 2.6], [7.4, 2.4]], open: true, nodes: [el('path', { class: 'mdef eye' }, headG.fill)] });
  } else if (!backHead) {
    headParts.push({ pts: [[-3.6, 1.2], [-1.8, 1.4]], open: true, nodes: [el('path', { class: 'mdef eye' }, headG.fill)] });
    headParts.push({ pts: [[1.8, 1.4], [3.6, 1.2]], open: true, nodes: [el('path', { class: 'mdef eye' }, headG.fill)] });
    headParts.push({ pts: [[0, 0.5], [0.6, -2.6], [-0.4, -3.2]], open: true, nodes: [el('path', { class: 'mdef' }, headG.fill)] });
  }

  // Gewichte an Gelenken (vor der Figur)
  const weights = (def.props || []).filter((p) => p.w).map((p) => ({ at: p.w, node: el('circle', { class: 'prop weight', r: p.r || 6 }, svg) }));
  box.appendChild(svg);

  // Legende: welche Muskeln arbeiten bzw. werden gedehnt
  if (opts.legend !== false && active.length) {
    const names = [...new Set(active.map((m) => MUSCLE_NAMES[m.key]).filter(Boolean))];
    const cap = document.createElement('p');
    cap.className = 'anim-legend small';
    cap.innerHTML = `<span class="dot ${markCls}"></span>${stretch ? 'Dehnt' : 'Arbeitet'}: ${names.join(', ')}`;
    box.appendChild(cap);
  }

  const pt = (J, v) => (typeof v === 'string' ? J[v] : typeof v[0] === 'string' ? [J[v[0]][0] + v[1], J[v[0]][1] + v[2]] : v);
  const draw = (J) => {
    for (const s of shapes) {
      let d = null;
      if (s.kind === 'half') d = halfPath(J[s.a], J[s.b], s.prof, s.side, s.s);
      else if (s.kind === 'band') d = bandPath(J[s.a], J[s.b], s.prof, s.side, s.s, s.f0, s.f1);
      else if (s.kind === 'detail') d = detailPath(J[s.a], J[s.b], s.prof, s.side, s.s, s.pts);
      if (d) for (const n of s.nodes) n.setAttribute('d', d);
      else for (const n of s.nodes) { n.setAttribute('cx', f1(J[s.at][0])); n.setAttribute('cy', f1(J[s.at][1])); }
    }
    for (const h of headParts) {
      const d = headPath(J.head, J.neck, h.pts, !h.open);
      for (const n of h.nodes) n.setAttribute('d', d);
    }
    for (const w of weights) { w.node.setAttribute('cx', f1(J[w.at][0])); w.node.setAttribute('cy', f1(J[w.at][1])); }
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
