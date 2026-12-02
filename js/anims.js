// Bewegungsabläufe der Übungen für die Strichfigur-Animationen (siehe anim.js).
// hip: Hüftposition, t: Rumpfwinkel, h: Kopfneigung, n1/n2: Fußgelenk-Ziel, w1/w2: Hand-Ziel,
// a/e: Ober-/Unterarmwinkel, l/k: Ober-/Unterschenkelwinkel, f: Fußwinkel, kn/el: Knie/Ellbogen direkt,
// b/c: Beuge-Richtung von Knie/Ellbogen, dx/dy: Verschiebung (z. B. Sprung). 1 = nahe Seite, 2 = ferne Seite.

const FOOT = [112, 146];

export const ANIMS = {
  // ---------- Kniebeuge ----------
  squat_bw: { keys: [
    { hip: [106, 68], n1: FOOT },
    { hip: [82, 106], t: 140, h: 30, a1: 90, e1: 90, n1: FOOT },
  ] },
  goblet: { props: [{ w: 'wr1', r: 7 }], keys: [
    { hip: [106, 68], n1: FOOT, w1: [120, 30] },
    { hip: [84, 104], t: 152, h: 20, n1: FOOT, w1: [119, 70] },
  ] },
  back_squat: { props: [{ w: 'wr1', r: 11 }], keys: [
    { hip: [106, 68], n1: FOOT, a1: -50, e1: 170 },
    { hip: [82, 104], t: 138, h: 32, n1: FOOT, a1: -50, e1: 170 },
  ] },
  jump_squat: { dur: 1600, keys: [
    { hip: [96, 98], t: 150, h: 25, a1: -40, e1: -30, n1: [110, 146] },
    { hip: [108, 50], t: 180, a1: 130, e1: 140, n1: [110, 126], f1: 35 },
  ] },

  // ---------- Hüftstreckung ----------
  glute_bridge: { keys: [
    { hip: [100, 141], t: 270, a1: 88, e1: 88, n1: [140, 146] },
    { hip: [98, 118], t: 300, h: -30, a1: 88, e1: 88, n1: [140, 146] },
  ] },
  hip_thrust: { props: [{ box: [6, 110, 46, 40] }, { w: 'wr1', r: 9 }], keys: [
    { hip: [78, 140], t: 220, h: 40, n1: [138, 146], w1: [80, 136], c1: -1 },
    { hip: [94, 104], t: 268, h: 0, n1: [138, 146], w1: [94, 98], c1: -1 },
  ] },
  rdl: { props: [{ w: 'wr1', r: 7 }], keys: [
    { hip: [104, 68], n1: [110, 146], a1: 0, e1: 0 },
    { hip: [80, 74], t: 100, h: 25, n1: [110, 146], a1: 0, e1: 0 },
  ] },
  trapbar: { props: [{ w: 'wr1', r: 11 }], keys: [
    { hip: [86, 100], t: 132, h: 32, n1: FOOT, a1: 0, e1: 0 },
    { hip: [106, 68], n1: FOOT, a1: 0, e1: 0 },
  ] },

  // ---------- Einbeinig ----------
  split_squat: { keys: [
    { hip: [104, 80], n1: [142, 146], n2: [62, 140], f2: 40, a1: 0, e1: 0 },
    { hip: [102, 107], n1: [142, 146], n2: [62, 140], f2: 40, a1: 0, e1: 0 },
  ] },
  step_up: { props: [{ box: [122, 116, 56, 34] }], keys: [
    { hip: [100, 84], t: 165, h: 12, n1: [138, 112], n2: [96, 146], a1: -25, e1: -15, a2: 25, e2: 40 },
    { hip: [132, 40], n1: [138, 112], n2: [118, 104], f2: 60, a1: 20, e1: 30, a2: -20, e2: -10 },
  ] },
  bulgarian: { props: [{ box: [8, 110, 48, 40] }, { w: 'wr1', r: 7 }], keys: [
    { hip: [98, 80], n1: [134, 146], n2: [44, 104], f2: -95, a1: 0, e1: 0 },
    { hip: [94, 106], t: 172, n1: [134, 146], n2: [44, 104], f2: -95, a1: 0, e1: 0 },
  ] },
  sl_rdl: { props: [{ w: 'wr1', r: 7 }], keys: [
    { hip: [106, 68], n1: [110, 146], n2: [100, 138], f2: 60, a1: 0, e1: 0 },
    { hip: [94, 72], t: 94, h: 20, n1: [110, 146], n2: [22, 66], f2: 0, a1: 0, e1: 0 },
  ] },
  pistol_box: { props: [{ box: [44, 110, 40, 40] }], keys: [
    { hip: [106, 68], n1: FOOT, n2: [146, 128], f2: 90, a1: 85, e1: 90 },
    { hip: [78, 106], t: 142, h: 28, n1: FOOT, n2: [154, 104], f2: 100, a1: 92, e1: 95 },
  ] },

  // ---------- Waden ----------
  // Kniend, Fersen fixiert: Körper als gerade Linie ab dem Knie langsam nach vorn, mit den Händen abfangen
  nordic: { dur: 4800, props: [{ line: [[46, 137], [68, 137]], sw: 6 }], keys: [
    { hip: [96, 104], t: 180, kn1: [96, 144], kn2: [96, 144], n1: [58, 146], n2: [58, 146], f1: -95, f2: -95, w1: [110, 74], w2: [110, 74] },
    { hip: [119, 111], t: 145, kn1: [96, 144], kn2: [96, 144], n1: [58, 146], n2: [58, 146], f1: -95, f2: -95, w1: [146, 98], w2: [146, 98] },
    { hip: [131, 124], t: 120, h: -10, kn1: [96, 144], kn2: [96, 144], n1: [58, 146], n2: [58, 146], f1: -95, f2: -95, w1: [172, 146], w2: [168, 146] },
  ] },
  calf_sl: { dur: 2000, props: [{ box: [105, 134, 64, 16] }], keys: [
    { hip: [100, 54], n1: [100, 132], f1: 110, n2: [82, 106], f2: 0, a1: 40, e1: 60 },
    { hip: [104, 46], n1: [105, 124], f1: 30, n2: [86, 98], f2: 0, a1: 40, e1: 60 },
  ] },
  calf_weighted: { dur: 2000, props: [{ box: [105, 134, 64, 16] }, { w: 'wr1', r: 7 }], keys: [
    { hip: [100, 54], n1: [100, 132], f1: 110, n2: [82, 106], f2: 0, a1: 0, e1: 0 },
    { hip: [104, 46], n1: [105, 124], f1: 30, n2: [86, 98], f2: 0, a1: 0, e1: 0 },
  ] },
  soleus: { dur: 2000, props: [{ wall: 152 }], keys: [
    { hip: [96, 80], n1: [102, 146], f1: 90, w1: [148, 34] },
    { hip: [99, 69], n1: [105, 135], f1: 40, w1: [148, 34] },
  ] },

  // ---------- Hüftstabilität (Ansicht von vorn, Seitlage) ----------
  clamshell: { view: 'front', dur: 2200, props: [{ band: ['kn1', 'kn2'] }], keys: [
    { hip: [118, 128], t: 270, kn1: [146, 140], n1: [176, 142], kn2: [146, 130], n2: [176, 134], f1: 90, f2: 90, a1: -80, e1: 160, w2: [104, 146] },
    { hip: [118, 128], t: 270, kn1: [146, 140], n1: [176, 142], kn2: [140, 100], n2: [176, 134], f1: 90, f2: 90, a1: -80, e1: 160, w2: [104, 146] },
  ] },
  side_leg: { view: 'front', dur: 2200, keys: [
    { hip: [112, 128], t: 270, n1: [190, 142], n2: [190, 128], f1: 90, f2: 90, a1: -80, e1: 160, w2: [98, 146] },
    { hip: [112, 128], t: 270, n1: [190, 142], n2: [182, 92], f1: 90, f2: 120, a1: -80, e1: 160, w2: [98, 146] },
  ] },
  monster_walk: { view: 'front', dur: 1600, props: [{ band: ['kn1', 'kn2'] }], keys: [
    { hip: [110, 82], n1: [92, 146], n2: [128, 146], w1: [100, 84], w2: [120, 84] },
    { hip: [118, 82], n1: [92, 146], n2: [148, 146], w1: [108, 84], w2: [128, 84] },
  ] },
  copenhagen: { view: 'front', dur: 3000, props: [{ box: [150, 104, 60, 46] }], keys: [
    { hip: [112, 120], t: 252, n1: [184, 122], n2: [192, 100], f1: 90, f2: 90, a1: 0, e1: -90, a2: 180, e2: 180 },
    { hip: [112, 114], t: 254, n1: [184, 118], n2: [192, 100], f1: 90, f2: 90, a1: 0, e1: -90, a2: 180, e2: 180 },
  ] },

  // ---------- Zug ----------
  band_pulldown: { props: [{ band: ['wr1', [204, -26]] }], keys: [
    { hip: [92, 68], t: 162, h: 15, n1: [100, 146], n2: [86, 146], a1: 150, e1: 150 },
    { hip: [92, 68], t: 162, h: 15, n1: [100, 146], n2: [86, 146], a1: -12, e1: -12 },
  ] },
  inverted_row: { props: [{ box: [96, 54, 114, 8] }, { box: [196, 62, 6, 88] }], keys: [
    { hip: [95, 122], t: 106, h: -10, n1: [20, 142], f1: 160, w1: [136, 60], c1: -1 },
    { hip: [86, 102], t: 122, h: -10, n1: [20, 142], f1: 160, w1: [136, 60], c1: -1 },
  ] },
  row_kh: { props: [{ box: [140, 98, 64, 52] }, { w: 'wr1', r: 7 }], keys: [
    { hip: [82, 76], t: 100, h: 15, n1: [100, 146], n2: [66, 146], a1: 0, e1: 0, w2: [158, 98] },
    { hip: [82, 76], t: 100, h: 15, n1: [100, 146], n2: [66, 146], a1: -120, e1: 0, w2: [158, 98] },
  ] },
  pullup: { noFloor: true, dur: 2800, props: [{ line: [[116, -14], [150, -35]], sw: 3 }, { bar: [116, -14] }], keys: [
    { hip: [104, 86], t: 176, w1: [116, -14], n1: [84, 150], f1: 30 },
    { hip: [94, 42], t: 174, w1: [116, -14], n1: [76, 106], f1: 30 },
  ] },
  lat_pulldown: { props: [{ box: [70, 104, 46, 8] }, { box: [88, 112, 8, 38] }, { w: 'wr1', r: 4 }, { cable: ['wr1', [112, -35]] }], keys: [
    { hip: [94, 100], t: 178, n1: [134, 146], w1: [116, -24] },
    { hip: [94, 100], t: 170, h: 10, n1: [134, 146], w1: [110, 40] },
  ] },

  // ---------- Druck ----------
  pushup: { keys: [
    { hip: [111, 110], t: 110, n1: [38, 138], f1: 10, w1: [152, 146] },
    { hip: [116, 131], t: 94, n1: [38, 138], f1: 10, w1: [152, 146] },
  ] },
  kh_press: { props: [{ box: [44, 110, 104, 8] }, { box: [60, 118, 8, 32] }, { box: [124, 118, 8, 32] }, { w: 'wr1', r: 7 }], keys: [
    { hip: [120, 104], t: 270, n1: [164, 146], w1: [76, 54] },
    { hip: [120, 104], t: 270, n1: [164, 146], w1: [80, 88] },
  ] },

  // ---------- Schulter ----------
  external_rot: { view: 'front', dur: 2200, props: [{ band: ['wr1', [212, 72]] }], keys: [
    { n1: [100, 146], n2: [120, 146], a1: 2, e1: 80, a2: 4, e2: 4 },
    { n1: [100, 146], n2: [120, 146], a1: 2, e1: -70, a2: 4, e2: 4 },
  ] },
  pull_apart: { view: 'front', dur: 2000, props: [{ band: ['wr1', 'wr2'] }], keys: [
    { n1: [100, 146], n2: [120, 146], w1: [104, 40], w2: [116, 40] },
    { n1: [100, 146], n2: [120, 146], w1: [40, 24], w2: [180, 24] },
  ] },
  ytw: { view: 'front', noFloor: true, dur: 4200, props: [{ mat: [56, -32, 108, 190] }], keys: [
    { hip: [110, 72], n1: [104, 148], n2: [116, 148], f1: 0, f2: 0, w1: [62, -26], w2: [158, -26], c1: -1, c2: 1 },
    { hip: [110, 72], n1: [104, 148], n2: [116, 148], f1: 0, f2: 0, w1: [44, 26], w2: [176, 26], c1: -1, c2: 1 },
    { hip: [110, 72], n1: [104, 148], n2: [116, 148], f1: 0, f2: 0, w1: [76, 12], w2: [144, 12], c1: -1, c2: 1 },
  ] },
  band_dislocate: { dur: 4000, props: [{ w: 'wr1', r: 4 }], keys: [
    { hip: [106, 68], n1: [110, 146], a1: 25, e1: 25 },
    { hip: [106, 68], n1: [110, 146], a1: 180, e1: 180 },
    { hip: [106, 68], n1: [110, 146], a1: 310, e1: 310 },
    { hip: [106, 68], n1: [110, 146], a1: 180, e1: 180 },
  ] },

  // ---------- Rumpf ----------
  plank: { dur: 3000, keys: [
    { hip: [117, 124], t: 100, n1: [40, 138], f1: 10, a1: 0, e1: 90 },
    { hip: [117, 121], t: 101, n1: [40, 138], f1: 10, a1: 0, e1: 90 },
  ] },
  dead_bug: { dur: 2600, keys: [
    { hip: [124, 138], t: 270, a1: 180, e1: 180, a2: 180, e2: 180, l1: 180, k1: 90, l2: 180, k2: 90, f1: 180, f2: 180 },
    { hip: [124, 138], t: 270, a1: 262, e1: 262, a2: 180, e2: 180, l1: 180, k1: 90, l2: 96, k2: 96, f1: 180, f2: 100 },
  ] },
  hollow: { dur: 3000, keys: [
    { hip: [112, 136], t: 258, h: 5, a1: 255, e1: 255, l1: 100, k1: 100, f1: 100 },
    { hip: [112, 137], t: 262, h: 5, a1: 258, e1: 258, l1: 96, k1: 96, f1: 96 },
  ] },
  side_plank: { view: 'front', dur: 3000, keys: [
    { hip: [112, 118], t: 252, n1: [190, 140], n2: [190, 131], f1: 90, f2: 90, a1: 0, e1: -90, a2: 180, e2: 180 },
    { hip: [112, 113], t: 254, n1: [190, 140], n2: [190, 131], f1: 90, f2: 90, a1: 0, e1: -90, a2: 180, e2: 180 },
  ] },
  suitcase: { dur: 1400, props: [{ w: 'wr1', r: 8 }], keys: [
    { hip: [106, 71], n1: [124, 146], f1: 90, n2: [90, 142], f2: 60, a1: 0, e1: 0, a2: -20, e2: -10 },
    { hip: [106, 71], n1: [92, 142], f1: 60, n2: [124, 146], f2: 90, a1: 0, e1: 0, a2: 20, e2: 30 },
  ] },
  bird_dog: { dur: 3000, keys: [
    { hip: [80, 104], t: 90, h: 20, n1: [42, 146], n2: [42, 146], f1: -90, f2: -90, w1: [126, 146], w2: [126, 146] },
    { hip: [80, 104], t: 90, h: 20, n1: [42, 146], n2: [6, 98], f1: -90, f2: -90, w1: [178, 92], w2: [126, 146] },
  ] },
  pallof: { dur: 2400, props: [{ w: 'wr1', r: 4 }], keys: [
    { hip: [104, 72], n1: [118, 146], n2: [90, 146], w1: [118, 44] },
    { hip: [104, 72], n1: [118, 146], n2: [90, 146], w1: [152, 44] },
  ] },

  // ---------- Sprungkraft ----------
  pogo: { dur: 700, keys: [
    { hip: [106, 68], n1: [108, 146], f1: 80, a1: 15, e1: 30 },
    { hip: [106, 68], n1: [108, 146], f1: 30, a1: 15, e1: 30, dy: -14 },
  ] },
  skip: { dur: 1000, keys: [
    { hip: [104, 66], t: 178, n1: [136, 104], f1: 90, n2: [100, 144], f2: 70, a1: -40, e1: -60, a2: 40, e2: 130 },
    { hip: [104, 66], t: 178, n1: [100, 144], f1: 70, n2: [136, 104], f2: 90, a1: 40, e1: 130, a2: -40, e2: -60 },
  ] },
  lunge_jump: { dur: 2400, keys: [
    { hip: [102, 107], n1: [142, 146], f1: 90, n2: [62, 140], f2: 40, a1: -30, e1: -20, a2: 30, e2: 60 },
    { hip: [102, 62], n1: [112, 128], f1: 40, n2: [88, 130], f2: 40, a1: 20, e1: 60, a2: -20, e2: 0 },
    { hip: [102, 107], n1: [62, 140], f1: 40, n2: [142, 146], f2: 90, a1: 30, e1: 60, a2: -30, e2: -20 },
    { hip: [102, 62], n1: [112, 128], f1: 40, n2: [88, 130], f2: 40, a1: 20, e1: 60, a2: -20, e2: 0 },
  ] },
  sl_hop: { dur: 800, keys: [
    { hip: [106, 70], n1: [110, 146], f1: 85, n2: [78, 112], f2: 0, a1: -20, e1: 20, a2: 20, e2: 60 },
    { hip: [106, 70], n1: [110, 146], f1: 30, n2: [78, 112], f2: 0, a1: -20, e1: 20, a2: 20, e2: 60, dy: -14 },
  ] },

  // ---------- Beweglichkeit ----------
  // Einbeinstand, freies Bein angehoben, leichtes Ausbalancieren
  sl_balance: { dur: 3200, keys: [
    { hip: [108, 68], n2: [106, 146], f2: 90, l1: 50, k1: -14, f1: 70, w1: [118, 72], w2: [102, 72] },
    { hip: [106, 68], t: 177, n2: [106, 146], f2: 90, l1: 56, k1: -8, f1: 76, w1: [116, 72], w2: [100, 72] },
  ] },
  hip_flexor: { dur: 3000, keys: [
    { hip: [94, 106], n1: [142, 146], kn2: [80, 144], n2: [44, 146], f2: -95, a1: 40, e1: 70 },
    { hip: [106, 108], t: 184, h: -6, n1: [142, 146], kn2: [80, 144], n2: [44, 146], f2: -95, a1: 40, e1: 70 },
  ] },
  open_book: { noFloor: true, dur: 3600, props: [{ mat: [20, 36, 186, 100] }], keys: [
    { hip: [130, 70], t: 270, l1: 0, k1: 90, f1: 90, el1: [84, 96], w1: [84, 120], a2: 0, e2: 0 },
    { hip: [130, 70], t: 270, l1: 0, k1: 90, f1: 90, el1: [84, 44], w1: [84, 20], a2: 0, e2: 0 },
  ] },
  ankle_mob: { dur: 2400, props: [{ wall: 160 }], keys: [
    { hip: [108, 84], t: 176, n1: [140, 146], n2: [82, 146], f2: 70, w1: [156, 40] },
    { hip: [118, 94], t: 176, n1: [140, 146], n2: [82, 146], f2: 60, w1: [156, 40] },
  ] },
  wgs: { dur: 3600, keys: [
    { hip: [96, 108], t: 105, h: 20, n1: [146, 146], n2: [40, 140], f2: 40, w1: [130, 146], w2: [134, 146] },
    { hip: [96, 108], t: 112, h: 60, n1: [146, 146], n2: [40, 140], f2: 40, w1: [132, 146], w2: [130, 10] },
  ] },
  pigeon: { dur: 3600, keys: [
    { hip: [100, 134], t: 172, kn1: [140, 144], n1: [112, 146], f1: 90, n2: [22, 142], f2: -90, a1: 15, e1: 10 },
    { hip: [100, 134], t: 112, h: 20, kn1: [140, 144], n1: [112, 146], f1: 90, n2: [22, 142], f2: -90, a1: 70, e1: 90 },
  ] },
  cat_cow: { dur: 3600, keys: [
    { hip: [80, 99], t: 86, h: -50, n1: [42, 146], f1: -90, w1: [126, 146] },
    { hip: [80, 108], t: 95, h: 50, n1: [42, 146], f1: -90, w1: [126, 146] },
  ] },
  leg_swing: { dur: 1400, props: [{ wall: 40 }], keys: [
    { hip: [106, 68], n2: [104, 146], f2: 90, l1: 72, k1: 62, f1: 150, w2: [52, 40], a1: -25, e1: 0 },
    { hip: [106, 68], n2: [104, 146], f2: 90, l1: -32, k1: -44, f1: 40, w2: [52, 40], a1: 25, e1: 50 },
  ] },
  deep_squat: { dur: 3000, keys: [
    { hip: [88, 122], t: 158, h: 12, n1: FOOT, w1: [120, 98] },
    { hip: [92, 118], t: 166, h: 6, n1: FOOT, w1: [124, 94] },
  ] },
  // Auf der Box, Gewicht hängt senkrecht. Langsam Wirbel für Wirbel: erst Kopf, dann oberer,
  // dann unterer Rücken einrollen (je 2 s), unten 2 s halten, in umgekehrter Reihenfolge aufrollen.
  jefferson: { dur: 14000, props: [{ box: [70, 130, 46, 20] }, { w: 'wr1', r: 7 }], keys: [
    { hip: [94, 49], t: 180, n1: [100, 126], a1: 0, e1: 0 },
    { hip: [94, 49], t: 172, h: -45, n1: [100, 126], a1: 0, e1: 0 },
    { hip: [91, 50], t: 115, h: -45, n1: [100, 126], a1: 0, e1: 0 },
    { hip: [88, 52], t: 50, h: -45, n1: [100, 126], a1: 0, e1: 0 },
    { hip: [88, 52], t: 50, h: -45, n1: [100, 126], a1: 0, e1: 0 },
    { hip: [91, 50], t: 115, h: -45, n1: [100, 126], a1: 0, e1: 0 },
    { hip: [94, 49], t: 172, h: -45, n1: [100, 126], a1: 0, e1: 0 },
  ] },
  ham_stretch: { dur: 3600, keys: [
    { hip: [104, 82], t: 174, n1: [146, 146], f1: 165, n2: [96, 146], f2: 90, a1: -10, e1: 30 },
    { hip: [98, 84], t: 128, h: 25, n1: [146, 146], f1: 165, n2: [96, 146], f2: 90, w1: [132, 108] },
  ] },
  calf_stretch: { dur: 3600, props: [{ wall: 160 }], keys: [
    { hip: [104, 82], t: 165, h: 10, n1: [64, 146], f1: 90, n2: [128, 146], f2: 90, w1: [156, 44] },
    { hip: [110, 86], t: 160, h: 10, n1: [64, 146], f1: 90, n2: [128, 146], f2: 90, w1: [156, 44] },
  ] },
  child_pose: { dur: 3600, keys: [
    { hip: [84, 118], t: 80, h: -10, kn1: [112, 142], n1: [74, 146], f1: -90, w1: [174, 144] },
    { hip: [76, 128], t: 84, h: -14, kn1: [112, 142], n1: [74, 146], f1: -90, w1: [172, 144] },
  ] },
  quad_stretch: { dur: 3600, props: [{ wall: 160 }], keys: [
    { hip: [106, 68], n2: [108, 146], f2: 90, l1: -8, k1: -175, f1: -140, w1: [97, 71], w2: [154, 42] },
    { hip: [109, 68], n2: [108, 146], f2: 90, l1: -16, k1: -178, f1: -145, w1: [96, 70], w2: [154, 42] },
  ] },
  chest_stretch: { dur: 3600, props: [{ wall: 40 }], keys: [
    { hip: [92, 69], n1: [116, 146], f1: 90, n2: [84, 146], f2: 90, w1: [44, 28], a2: 0, e2: 10 },
    { hip: [96, 70], n1: [118, 146], f1: 90, n2: [86, 146], f2: 90, w1: [47, 28], a2: 0, e2: 10 },
  ] },
  side_stretch: { view: 'front', dur: 3600, keys: [
    { hip: [110, 68], n1: [100, 146], n2: [120, 146], w1: [98, -28], w2: [122, -28] },
    { hip: [106, 66], t: 164, n1: [100, 146], n2: [120, 146], w1: [140, -30], w2: [160, -12] },
  ] },
  band_row: { props: [{ band: ['wr1', [204, 40]] }, { w: 'wr1', r: 4 }], keys: [
    { hip: [102, 72], t: 172, n1: [116, 146], n2: [94, 146], a1: 80, e1: 86 },
    { hip: [102, 72], t: 176, n1: [116, 146], n2: [94, 146], a1: -40, e1: 84 },
  ] },

  // ---------- Studio: Langhantel und Geräte ----------
  leg_press: { dur: 2800, props: [{ box: [46, 124, 52, 26] }, { line: [[67, 124], [40, 86]], sw: 7 }, { line: [[96, 131], [178, 73]], sw: 2 },
    { line: [['an1', 7, 3], ['an1', -6, -15]], sw: 4 }], keys: [
    { hip: [74, 118], t: 215, h: 20, n1: [110, 94], f1: 215, w1: [86, 124] },
    { hip: [74, 118], t: 215, h: 20, n1: [134, 77], f1: 215, w1: [86, 124] },
  ] },
  bb_rdl: { props: [{ w: 'wr1', r: 11 }], keys: [
    { hip: [104, 68], n1: [110, 146], a1: 0, e1: 0 },
    { hip: [80, 74], t: 100, h: 25, n1: [110, 146], a1: 0, e1: 0 },
  ] },
  hip_thrust_bb: { props: [{ box: [6, 110, 46, 40] }, { w: 'wr1', r: 11 }], keys: [
    { hip: [78, 140], t: 220, h: 40, n1: [138, 146], w1: [80, 134], c1: -1 },
    { hip: [94, 104], t: 268, h: 0, n1: [138, 146], w1: [94, 96], c1: -1 },
  ] },
  split_squat_kh: { props: [{ w: 'wr1', r: 7 }], keys: [
    { hip: [104, 80], n1: [142, 146], n2: [62, 140], f2: 40, a1: 0, e1: 0 },
    { hip: [102, 107], n1: [142, 146], n2: [62, 140], f2: 40, a1: 0, e1: 0 },
  ] },
  calf_machine: { dur: 2000, props: [{ box: [105, 134, 64, 16] }, { w: 'wr1', r: 11 }], keys: [
    { hip: [100, 54], n1: [100, 132], n2: [96, 132], f1: 110, f2: 110, a1: -50, e1: 170 },
    { hip: [104, 46], n1: [105, 124], n2: [101, 124], f1: 30, f2: 30, a1: -50, e1: 170 },
  ] },
  cable_abduction: { view: 'front', dur: 2400, props: [{ line: [[176, -20], [176, 150]], sw: 6 }, { cable: ['an1', [176, 142]] }], keys: [
    { hip: [112, 68], n1: [102, 146], n2: [122, 146], w2: [170, 60], a1: -8, e1: -8 },
    { hip: [114, 68], n1: [72, 134], n2: [124, 146], w2: [170, 60], a1: -8, e1: -8 },
  ] },
  cable_row: { dur: 2800, props: [{ box: [44, 114, 64, 8] }, { box: [70, 122, 10, 28] }, { line: [[160, 104], [164, 146]], sw: 4 },
    { w: 'wr1', r: 3 }, { cable: ['wr1', [214, 96]] }], keys: [
    { hip: [74, 108], t: 156, h: 20, n1: [156, 122], f1: 175, w1: [134, 96] },
    { hip: [74, 108], t: 182, h: 0, n1: [156, 122], f1: 175, w1: [98, 100] },
  ] },
  bench_press: { props: [{ box: [44, 110, 104, 8] }, { box: [60, 118, 8, 32] }, { box: [124, 118, 8, 32] }, { w: 'wr1', r: 11 }], keys: [
    { hip: [120, 104], t: 270, n1: [164, 146], w1: [76, 54] },
    { hip: [120, 104], t: 270, n1: [164, 146], w1: [80, 88] },
  ] },
  chest_press: { dur: 2600, props: [{ box: [52, 112, 60, 8] }, { box: [76, 120, 10, 30] }, { line: [[58, 112], [62, 50]], sw: 7 }, { w: 'wr1', r: 3 }], keys: [
    { hip: [78, 108], t: 182, n1: [120, 146], w1: [96, 62] },
    { hip: [78, 108], t: 182, n1: [120, 146], w1: [124, 60] },
  ] },
  face_pull: { dur: 2600, props: [{ line: [[208, -30], [208, 150]], sw: 6 }, { w: 'wr1', r: 3 }, { cable: ['wr1', [204, 14]] }], keys: [
    { hip: [100, 68], t: 184, n1: [112, 146], n2: [90, 146], w1: [146, 18] },
    { hip: [100, 68], t: 186, n1: [112, 146], n2: [90, 146], el1: [92, 26], w1: [110, 9] },
  ] },
  ab_wheel: { dur: 3200, props: [{ w: 'wr1', r: 6 }], keys: [
    { hip: [88, 108], t: 125, h: 10, kn1: [90, 145], n1: [52, 146], f1: 300, w1: [120, 142] },
    { hip: [100, 128], t: 95, h: 15, kn1: [90, 145], n1: [52, 146], f1: 300, w1: [192, 140] },
  ] },
};

// Arbeitende (bzw. bei Mobility: gedehnte) Muskeln, farbig markiert. Namen siehe MUSCLE_NAMES in anim.js.
// Endung 1/2 = nur nahes/fernes Bein bzw. nahen/fernen Arm.
export const MUSCLES = {
  squat_bw: { work: ['quad', 'glute'] },
  goblet: { work: ['quad', 'glute', 'abs'] },
  back_squat: { work: ['quad', 'glute', 'lowback'] },
  jump_squat: { work: ['quad', 'glute', 'calf'] },
  glute_bridge: { work: ['glute', 'ham'] },
  rdl: { work: ['ham', 'glute', 'lowback'] },
  hip_thrust: { work: ['glute', 'ham'] },
  trapbar: { work: ['quad', 'glute', 'ham', 'back'] },
  split_squat: { work: ['quad', 'glute'] },
  step_up: { work: ['quad', 'glute'] },
  bulgarian: { work: ['quad', 'glute'] },
  sl_rdl: { work: ['ham', 'glute'] },
  nordic: { work: ['ham', 'glute'] },
  sl_balance: { work: ['calf2', 'gmed'] },
  pistol_box: { work: ['quad', 'glute'] },
  calf_sl: { work: ['calf'] },
  soleus: { work: ['calf'] },
  calf_weighted: { work: ['calf'] },
  clamshell: { work: ['gmed'] },
  monster_walk: { work: ['gmed'] },
  side_leg: { work: ['gmed'] },
  copenhagen: { work: ['add', 'abs'] },
  band_pulldown: { work: ['back', 'tri'] },
  inverted_row: { work: ['back', 'bic'] },
  row_kh: { work: ['back', 'bic'] },
  pullup: { work: ['back', 'bic', 'fore'] },
  lat_pulldown: { work: ['back', 'bic'] },
  pushup: { work: ['chest', 'tri', 'delt', 'abs'] },
  kh_press: { work: ['chest', 'tri', 'delt'] },
  external_rot: { work: ['delt'] },
  pull_apart: { work: ['delt', 'back'] },
  ytw: { work: ['delt', 'back'], backView: true },
  plank: { work: ['abs'] },
  dead_bug: { work: ['abs'] },
  hollow: { work: ['abs'] },
  side_plank: { work: ['abs', 'gmed'] },
  suitcase: { work: ['abs', 'fore'] },
  bird_dog: { work: ['abs', 'glute', 'lowback'] },
  pallof: { work: ['abs'] },
  pogo: { work: ['calf'] },
  skip: { work: ['calf', 'hipflex'] },
  lunge_jump: { work: ['quad', 'glute', 'calf'] },
  sl_hop: { work: ['calf', 'quad'] },
  hip_flexor: { stretch: true, work: ['hipflex2'] },
  open_book: { stretch: true, work: ['chest'] },
  ankle_mob: { stretch: true, work: ['calf1'] },
  wgs: { stretch: true, work: ['hipflex2', 'ham1'] },
  pigeon: { stretch: true, work: ['glute'] },
  band_dislocate: { stretch: true, work: ['chest', 'delt'] },
  cat_cow: { stretch: true, work: ['back', 'lowback'] },
  leg_swing: { stretch: true, work: ['ham1', 'hipflex1'] },
  deep_squat: { stretch: true, work: ['glute', 'calf', 'lowback'] },
  ham_stretch: { stretch: true, work: ['ham1', 'calf1'] },
  jefferson: { work: ['ham', 'lowback', 'back'] },
  calf_stretch: { stretch: true, work: ['calf1'] },
  child_pose: { stretch: true, work: ['back', 'lowback'] },
  band_row: { work: ['back', 'bic'] },
  quad_stretch: { stretch: true, work: ['quad1', 'hipflex1'] },
  chest_stretch: { stretch: true, work: ['chest', 'delt1'] },
  side_stretch: { stretch: true, work: ['back'], backView: true },
  leg_press: { work: ['quad', 'glute'] },
  bb_rdl: { work: ['ham', 'glute', 'lowback'] },
  hip_thrust_bb: { work: ['glute', 'ham'] },
  split_squat_kh: { work: ['quad', 'glute'] },
  calf_machine: { work: ['calf'] },
  cable_abduction: { work: ['gmed1'] },
  cable_row: { work: ['back', 'bic'] },
  bench_press: { work: ['chest', 'tri', 'delt'] },
  chest_press: { work: ['chest', 'tri', 'delt'] },
  face_pull: { work: ['delt', 'back'] },
  ab_wheel: { work: ['abs', 'back'] },
};
