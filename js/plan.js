// Periodisierung und Einheiten-Erstellung.
import { EXERCISES, byId, TESTS, WEAK_SPOTS } from './data.js';

export const PHASES = {
  uebergang: {
    name: 'Übergang & Regeneration', short: 'Übergang', color: 'var(--ph-uebergang)',
    sets: 2, reps: 12, hold: 30, rest: 45, plyo: 0, maxSessions: 2,
    intensity: 'Leicht – Beweglichkeit und Rumpf, kein Muskelkater',
    desc: 'Nach dem Rennen erholen: Beweglichkeit, Rumpf und kleine Stabilitätsübungen. Ziel ist Wohlbefinden, nicht Leistung.',
  },
  grundlage: {
    name: 'Grundlage (Anatomische Anpassung)', short: 'Grundlage', color: 'var(--ph-grundlage)',
    sets: 3, reps: 12, hold: 40, rest: 60, plyo: 6, maxSessions: 3,
    intensity: 'Moderat – 2–3 Wiederholungen „im Tank" lassen',
    desc: 'Sehnen, Bänder und Rumpf an Belastung gewöhnen, saubere Technik lernen, Seitenunterschiede ausgleichen.',
  },
  kraft: {
    name: 'Maximalkraft', short: 'Kraft', color: 'var(--ph-kraft)',
    sets: 4, reps: 6, hold: 45, rest: 120, plyo: 6, maxSessions: 2,
    intensity: 'Schwer – 1–2 Wiederholungen Reserve, Technik geht vor Gewicht',
    desc: 'Schwere Grundübungen mit wenigen Wiederholungen verbessern Laufökonomie und Kraft am Rad, ohne viel Muskelmasse aufzubauen.',
  },
  erhalt: {
    name: 'Erhalt & Explosivität', short: 'Erhalt', color: 'var(--ph-erhalt)',
    sets: 2, reps: 5, hold: 40, rest: 90, plyo: 8, maxSessions: 2,
    intensity: 'Schwer, aber wenig Volumen – frisch bleiben',
    desc: 'Die aufgebaute Kraft halten und Sprungkraft ergänzen. Wenig Volumen, damit die Ausdauer-Schlüsseleinheiten Vorrang haben.',
  },
  taper: {
    name: 'Tapering', short: 'Taper', color: 'var(--ph-taper)',
    sets: 2, reps: 4, hold: 30, rest: 90, plyo: 5, maxSessions: 1,
    intensity: 'Leicht – nur aktivieren, nicht ermüden',
    desc: 'Eine kurze, knackige Einheit spätestens 5–7 Tage vor dem Rennen. In der Rennwoche danach nur noch Beweglichkeit.',
  },
};

// Reihenfolge der Bewegungsmuster je Einheit. Sprungkraft steht vorne, solange man frisch ist.
// Mobility wird davor (Aufwärmen) und danach (Dehnen) ergänzt, siehe MOBILITY.
const TEMPLATES = {
  uebergang: {
    A: ['core_anti_ext', 'hip', 'core_lat', 'shoulder'],
    B: ['core_rot', 'calf', 'core_anti_ext', 'hip'],
  },
  grundlage: {
    A: ['squat', 'pull', 'single_leg', 'push', 'core_anti_ext', 'calf'],
    B: ['hinge', 'shoulder', 'single_leg', 'pull', 'core_lat', 'hip'],
    C: ['single_leg', 'pull', 'hinge', 'core_rot', 'calf', 'push'],
  },
  kraft: {
    A: ['squat', 'pull', 'hinge', 'push', 'core_lat', 'calf'],
    B: ['plyo', 'single_leg', 'pull', 'hinge', 'shoulder', 'core_anti_ext', 'calf'],
  },
  erhalt: {
    A: ['plyo', 'squat', 'pull', 'single_leg', 'core_lat', 'calf'],
    B: ['plyo', 'hinge', 'pull', 'shoulder', 'core_rot', 'hip'],
  },
  taper: {
    A: ['plyo', 'single_leg', 'pull', 'core_anti_ext'],
  },
};

// Jede Einheit = Mobility zum Aufwärmen + Kraft/Stabi + Dehnen zum Abschluss: [Aufwärmen, Dehnen]
const MOBILITY = { uebergang: [3, 3], grundlage: [2, 2], kraft: [2, 2], erhalt: [2, 2], taper: [2, 1] };
export const BLOCKS = { warm: 'Mobility · Aufwärmen', act: 'Aktivieren', main: 'Kraft & Stabilität', cool: 'Dehnen · Abschluss' };
// Plan-Einheiten nach P.A.R.R.: Prepare – Activate – Reinforce – Recover (Quick Sessions: BLOCKS)
export const BLOCKS_PARR = { warm: 'Prepare · Vorbereiten', act: 'Activate · Aktivieren', main: 'Reinforce · Kräftigen', cool: 'Recover · Regenerieren' };
export const blockLabel = (part, items) => (items.some((x) => x.part === 'act') ? BLOCKS_PARR : BLOCKS)[part] || '';
// Anzahl Aktivierungsübungen je Phase (P.A.R.R.)
const ACT_COUNT = { uebergang: 2, grundlage: 2, kraft: 2, erhalt: 2, taper: 1 };

// Zusatzübung je nach schwächster Disziplin (erstes Muster, das noch nicht in der Einheit ist)
const FOCUS_EXTRA = { schwimmen: ['shoulder', 'pull'], rad: ['hip', 'hinge'], lauf: ['calf', 'hip'] };
// Schwachstellen mit klar belegter Schlüsselübung (siehe EVIDENZ.md): erst sie gilt im Hauptteil
// als „abgedeckt“, sonst kommt sie als Zusatzübung dazu. Übrige Schwachstellen: jede passende Übung.
const KEY_EX = {
  beinbeuger: ['nordic'], leiste: ['copenhagen'],
  achilles: ['calf_sl', 'soleus', 'calf_weighted', 'calf_machine'],
  schulter: ['external_rot', 'ytw', 'face_pull', 'pull_apart'],
  balance: ['sl_balance', 'sl_rdl', 'pistol_box', 'sl_hop'],
};
const covers = (e, k) => (KEY_EX[k] ? KEY_EX[k].includes(e.id) : e.targets.includes(k));
// Hauptübungen bekommen in schweren Phasen mehr Sätze und längere Pausen
const MAIN = new Set(['squat', 'hinge', 'single_leg']);

const DAY = 864e5;
export const startOfDay = (d) => { const x = new Date(d); x.setHours(0, 0, 0, 0); return x; };
export const parseDate = (s) => (s ? new Date(s + 'T00:00:00') : null);

export function isoWeek(date) {
  const d = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
  const day = d.getUTCDay() || 7;
  d.setUTCDate(d.getUTCDate() + 4 - day);
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  const week = Math.ceil(((d - yearStart) / DAY + 1) / 7);
  return `${d.getUTCFullYear()}-W${String(week).padStart(2, '0')}`;
}

export function phaseFor(athlete, today = new Date()) {
  const race = parseDate(athlete.raceDate);
  if (!race) return { key: 'grundlage', days: null, note: 'Kein Rennziel eingetragen – Grundlagen-Phase als Standard.' };
  const days = Math.round((race - startOfDay(today)) / DAY);
  if (days < -28) return { key: 'grundlage', days, note: 'Das Rennen liegt hinter dir. Trag ein neues Rennziel ein.' };
  if (days < 0) return { key: 'uebergang', days };
  if (days <= 14) return { key: 'taper', days };
  if (days <= 56) return { key: 'erhalt', days };
  if (days <= 112) return { key: 'kraft', days };
  return { key: 'grundlage', days };
}

// Phasengrenzen relativ zum Renntag (Tage vorher), für die Zeitleiste
export const PHASE_WINDOWS = [
  { key: 'grundlage', from: 168, to: 112 },
  { key: 'kraft', from: 112, to: 56 },
  { key: 'erhalt', from: 56, to: 14 },
  { key: 'taper', from: 14, to: 0 },
];

// Schwachstellen aus dem Profil plus Tests, deren letzter Wert unter dem Richtwert liegt
export function weakSpots(athlete) {
  const out = new Map();
  const add = (key, source) => {
    if (!WEAK_SPOTS[key]) return;
    if (!out.has(key)) out.set(key, { key, label: WEAK_SPOTS[key], sources: [] });
    out.get(key).sources.push(source);
  };
  for (const k of athlete.weakSpots || []) add(k, 'Profil');
  for (const t of TESTS) {
    const last = (athlete.tests || []).filter((e) => e.testId === t.id).sort((x, y) => x.date.localeCompare(y.date)).at(-1);
    if (last && last.value < t.ref) for (const k of t.weak) add(k, `Test ${t.short}: ${last.value} statt ≥ ${t.ref} ${t.unit}`);
  }
  return [...out.values()];
}

export const weakMatches = (ex, keys) => ex.targets.filter((k) => keys.includes(k));

// Im Studio gibt es auch Kurzhanteln, Klimmzugstange und Bänder
export function eqSet(list) {
  const s = new Set(['koerper', ...(list || [])]);
  if (s.has('gym')) ['band', 'kh', 'stange'].forEach((k) => s.add(k));
  return s;
}

export function availableEq(athlete) {
  return eqSet(athlete.equipment);
}

// Eigene Ausrüstung je Einheit (1., 2., 3. Einheit der Woche), z. B. montags Studio.
// null = Ausrüstung aus dem Profil.
export function ownEquipment(athlete, index) {
  const eq = athlete.sessionSetup?.[index]?.equipment;
  return Array.isArray(eq) ? eq : null;
}

export function sessionEquipment(athlete, index) {
  return ownEquipment(athlete, index) ?? athlete.equipment ?? [];
}

// Übungen mit gleichem Bewegungsmuster; exclude = Übungen, die schon in der Einheit stehen
export function alternatives(exId, athlete, equipment = athlete.equipment, exclude = []) {
  const ex = byId[exId];
  const eq = eqSet(equipment);
  return EXERCISES.filter((e) => e.pattern === ex.pattern && e.id !== exId && !exclude.includes(e.id)
    && eq.has(e.eq) && e.level <= athlete.level + 1);
}

// Austauschmöglichkeiten für einen Platz in der Einheit. Beim Schwachstellen-Platz zählt
// die Schwachstelle statt des Bewegungsmusters.
export function slotAlternatives(item, athlete, equipment, exclude = []) {
  const eq = eqSet(equipment);
  // Quick Session: jede Mobility-/Dehnübung ist eine mögliche Alternative
  if (item.anyMob) return EXERCISES.filter((e) => e.cat === 'mobility' && e.id !== item.exId && !exclude.includes(e.id) && eq.has(e.eq));
  // Aktivierung: jede andere Aktivierungsübung
  if (item.act) return EXERCISES.filter((e) => e.act && e.id !== item.exId && !exclude.includes(e.id)
    && eq.has(e.eq) && e.level <= athlete.level + 1);
  if (!item.weakKey) return alternatives(item.exId, athlete, equipment, exclude);
  return EXERCISES.filter((e) => e.targets.includes(item.weakKey) && e.id !== item.exId && !exclude.includes(e.id)
    && eq.has(e.eq) && e.level <= athlete.level + 1);
}

function pick(pattern, athlete, phaseKey, variant, used, weak = [], filter = (e) => e.pattern === pattern) {
  const eq = availableEq(athlete);
  if (pattern?.startsWith('mob_')) {
    // Mobility: alle passenden Übungen der Reihe nach durchwechseln (Schwachstellen und
    // schwächste Disziplin zuerst), schon verwendete überspringen
    const all = EXERCISES.filter((e) => filter(e) && eq.has(e.eq) && !e.libOnly);
    const ms = (e) => (weakMatches(e, weak).length ? 2 : 0) + (e.focus.includes(athlete.weakness) ? 1 : 0);
    all.sort((a, b) => ms(b) - ms(a) || a.id.localeCompare(b.id));
    for (let k = 0; k < all.length; k++) {
      const e = all[(variant + k) % all.length];
      if (!used.has(e.id)) return e;
    }
    return null;
  }
  const pool = EXERCISES.filter((e) => filter(e) && !used.has(e.id) && !e.libOnly);
  let c = pool.filter((e) => eq.has(e.eq) && e.level <= athlete.level);
  if (!c.length) c = pool.filter((e) => eq.has(e.eq));
  if (!c.length) return null;
  const heavy = phaseKey === 'kraft' || phaseKey === 'erhalt';
  // Im Studio: Langhantel und Geräte zuerst, dann Kurzhanteln/Stange – Band und Körpergewicht nur, wenn nichts anderes passt
  const studio = eq.has('gym');
  const eqBonus = (e) => (studio ? { gym: 6, kh: 4, stange: 4 }[e.eq] || 0
    : (e.eq !== 'koerper' ? 1 : 0) + (heavy && e.eq === 'kh' ? 3 : 0));
  const score = (e) => e.level * 2 + eqBonus(e) + (weakMatches(e, weak).length ? 3 : 0);
  c.sort((a, b) => score(b) - score(a) || a.id.localeCompare(b.id));
  // Nur die besten Kandidaten rotieren, damit die Einheiten zur Phase passen
  const best = score(c[0]);
  const top = c.filter((e) => score(e) >= best - 2).slice(0, 3);
  return top[variant % top.length];
}

export function prescribe(ex, phaseKey, athlete) {
  const p = PHASES[phaseKey];
  let sets = p.sets, reps = p.reps, time = null, rest = p.rest;
  if (ex.cat === 'mobility') {
    sets = 1; rest = 15;
    if (ex.type === 'time') time = 40; else reps = 8;
  } else if (ex.cat === 'plyo') {
    sets = Math.min(Math.max(p.sets, 2), 3); reps = p.plyo || 6; rest = 75;
  } else if (ex.cat === 'rumpf' || ex.cat === 'stabi') {
    sets = Math.min(p.sets, 3); rest = Math.min(p.rest, 60);
    if (ex.type === 'time') time = p.hold; else reps = Math.max(10, Math.min(p.reps * 2, 12));
  } else {
    if (ex.type === 'time') time = p.hold;
    // Ohne Zusatzgewicht lassen sich 4–6 schwere Wiederholungen kaum erreichen
    if (ex.eq === 'koerper' && (phaseKey === 'kraft' || phaseKey === 'erhalt')) reps = Math.max(reps, ex.level >= 3 ? 5 : 10);
    if (ex.eq === 'koerper' && phaseKey === 'taper') reps = Math.max(reps, 6);
    if (ex.pattern === 'calf') reps = Math.max(reps, phaseKey === 'kraft' ? 8 : reps);
    if (!MAIN.has(ex.pattern) && sets > 3) { sets = 3; rest = Math.min(rest, 90); }
  }
  if (athlete.level === 1 && sets > 3) sets = 3;
  // z. B. Nordic Curls: wenige, saubere exzentrische Wiederholungen reichen
  if (ex.maxReps && reps) { reps = Math.min(reps, ex.maxReps); sets = Math.min(sets, 3); }
  return { sets, reps: time ? null : reps, time, rest };
}

// Aktivieren (P.A.R.R.): leicht, ohne Ermüdung – eine Runde, kurze Pause (wie Teil 2 von FIFA 11+)
export function actDose(ex) {
  return ex.type === 'time' ? { sets: 1, reps: null, time: 30, rest: 15 } : { sets: 1, reps: 15, time: null, rest: 15 };
}

// Zwei Aktivierungsübungen: die erste für die wichtigste Schwachstelle (rotiert je Einheit),
// die zweite aus der anderen Körperregion, damit unten und oben/Rumpf wach sind.
function pickActivation(athlete, n, used, weak, sessionIndex, variant, mainItems) {
  const eq = availableEq(athlete);
  const pool = EXERCISES.filter((e) => e.act && eq.has(e.eq) && e.level <= athlete.level);
  const order = weak.map((_, i) => weak[(i + sessionIndex) % weak.length]);
  const mainEx = mainItems.map((it) => byId[it.exId]);
  const upperMain = mainEx.filter((e) => ['pull', 'push', 'shoulder'].includes(e.pattern)).length;
  const out = [];
  for (let k = 0; k < n; k++) {
    const region = out[0] ? (out[0].region === 'unten' ? 'oben' : 'unten')
      : (order[0] ? null : (athlete.weakness === 'schwimmen' || upperMain >= 3 ? 'oben' : 'unten'));
    const score = (e) => {
      const wi = order.findIndex((w) => e.targets.includes(w));
      // Schwachstellen zuerst, dann das Muster der schwächsten Disziplin (Schulter fürs Schwimmen, Hüfte für Rad/Lauf)
      return (wi < 0 ? 0 : 10 - wi * 2) + ((FOCUS_EXTRA[athlete.weakness] || []).includes(e.pattern) ? 2 : 0)
        + (e.focus.includes(athlete.weakness) ? 1 : 0) + (e.eq !== 'koerper' ? 0.5 : 0);
    };
    const c = pool.filter((e) => !used.has(e.id) && (!region || e.region === region))
      .sort((a, b) => score(b) - score(a) || a.id.localeCompare(b.id));
    if (!c.length) continue;
    const best = score(c[0]);
    const top = c.filter((e) => score(e) >= best - 1);
    const ex = top[(variant + k) % top.length];
    used.add(ex.id);
    out.push(ex);
  }
  return out;
}

export function buildSession(profile, phaseKey, key, sessionIndex, today = new Date()) {
  // Ausrüstung dieser Einheit (z. B. montags Studio, sonst nur Band)
  const equipment = sessionEquipment(profile, sessionIndex);
  const athlete = { ...profile, equipment };
  const eq = eqSet(equipment);
  const tpl = TEMPLATES[phaseKey][key];
  const patterns = [...tpl];
  // Aufbau nach P.A.R.R.: kleine Hüft-/Schulterarbeit der Disziplin steckt schon in „Aktivieren“
  const extra = (FOCUS_EXTRA[athlete.weakness] || []).find((p) => !tpl.includes(p));
  if (extra && phaseKey !== 'uebergang' && extra !== 'hip' && extra !== 'shoulder') patterns.push(extra);
  // Alle 4 Wochen wechseln die Übungsvarianten (Mesozyklus)
  const block = Math.floor(Number(isoWeek(today).slice(-2)) / 4);
  const weak = weakSpots(athlete).map((w) => w.key);
  const used = new Set();
  const items = [];
  const [nWarm, nCool] = MOBILITY[phaseKey];
  const slots = [
    ...Array.from({ length: nWarm }, (_, j) => ({ pattern: 'mob_dyn', slot: `mw${j}`, part: 'warm', v: (sessionIndex + block) * nWarm + j })),
    ...patterns.map((pattern, slot) => ({ pattern, slot, part: 'main', v: sessionIndex + block + slot })),
    ...Array.from({ length: nCool }, (_, j) => ({ pattern: 'mob_stretch', slot: `mc${j}`, part: 'cool', v: (sessionIndex + block) * nCool + j })),
  ];
  for (const { pattern, slot, part, v } of slots) {
    const swapKey = `${phaseKey}:${key}:${slot}`;
    // Getauschte Übung nur übernehmen, wenn sie noch zum Platz und zur Ausrüstung passt
    let ex = athlete.swaps?.[swapKey] ? byId[athlete.swaps[swapKey]] : null;
    if (!ex || ex.pattern !== pattern || used.has(ex.id) || !eq.has(ex.eq)) ex = pick(pattern, athlete, phaseKey, v, used, weak);
    if (!ex) continue;
    used.add(ex.id);
    items.push({ slot, swapKey, part, exId: ex.id, ...prescribe(ex, phaseKey, athlete) });
  }

  // P.A.R.R. (jede Einheit, auch im Studio): nach dem Vorbereiten gezielt aktivieren, dann kräftigen
  {
    const act = [];
    const n = ACT_COUNT[phaseKey];
    for (let j = 0; j < n; j++) {
      const swapKey = `${phaseKey}:${key}:a${j}`;
      const ex = athlete.swaps?.[swapKey] ? byId[athlete.swaps[swapKey]] : null;
      if (ex && ex.act && !used.has(ex.id) && eq.has(ex.eq)) { used.add(ex.id); act[j] = ex; }
    }
    const missing = act.filter(Boolean).length < n;
    const auto = missing ? pickActivation(athlete, n, new Set(used), weak, sessionIndex, sessionIndex + block, items.filter((it) => it.part === 'main')) : [];
    const actItems = [];
    for (let j = 0; j < n; j++) {
      const ex = act[j] || auto.find((e) => !used.has(e.id));
      if (!ex) continue;
      used.add(ex.id);
      actItems.push({ slot: `a${j}`, swapKey: `${phaseKey}:${key}:a${j}`, part: 'act', act: true, exId: ex.id, ...actDose(ex) });
    }
    const first = items.findIndex((it) => it.part !== 'warm');
    items.splice(first < 0 ? items.length : first, 0, ...actItems);
  }

  // Eine Zusatzübung zum Kräftigen für eine Schwachstelle, die im Hauptteil noch fehlt
  if (weak.length && phaseKey !== 'taper') {
    const order = weak.map((_, i) => weak[(i + sessionIndex) % weak.length]);
    for (const k of order) {
      if (items.some((it) => it.part === 'main' && covers(byId[it.exId], k))) continue;
      const swapKey = `${phaseKey}:${key}:w`;
      let ex = athlete.swaps?.[swapKey] ? byId[athlete.swaps[swapKey]] : null;
      if (!ex || used.has(ex.id) || !ex.targets.includes(k) || !eq.has(ex.eq)) {
        ex = pick(null, athlete, phaseKey, block, used, [k], (e) => covers(e, k) && e.level <= athlete.level + 1)
          || pick(null, athlete, phaseKey, block, used, [k], (e) => e.targets.includes(k));
      }
      if (!ex) continue;
      // vor das Dehnen am Ende
      const cool = items.findIndex((it) => it.part === 'cool');
      items.splice(cool < 0 ? items.length : cool, 0, { slot: 'w', swapKey, part: 'main', weakKey: k, exId: ex.id, ...prescribe(ex, phaseKey, athlete) });
      break;
    }
  }
  return { key, phaseKey, items, index: sessionIndex, equipment, ownEquipment: ownEquipment(profile, sessionIndex) != null };
}

export function buildWeek(athlete, today = new Date()) {
  const ph = phaseFor(athlete, today);
  const tpl = TEMPLATES[ph.key];
  const keys = Object.keys(tpl);
  const n = Math.max(1, Math.min(athlete.sessionsPerWeek || 2, PHASES[ph.key].maxSessions));
  const sessions = [];
  for (let i = 0; i < n; i++) sessions.push(buildSession(athlete, ph.key, keys[i % keys.length], i, today));
  return { phase: ph, week: isoWeek(today), sessions };
}

function itemSeconds(it) {
  const ex = byId[it.exId];
  const sides = ex.perSide ? 2 : 1;
  const work = it.time ? it.time * sides : it.reps * 3.5 * sides;
  return it.sets * (work + it.rest) + 30;
}

export function estimateMinutes(session) {
  // Quick Session: ohne Einlaufen, auf die Minute genau
  if (session.quick) return Math.max(1, Math.round(session.items.reduce((s, it) => s + itemSeconds(it), 0) / 60));
  let sec = 180; // lockeres Einlaufen/-radeln, die Mobility-Übungen zählen extra
  for (const it of session.items) sec += itemSeconds(it);
  return Math.round(sec / 60 / 5) * 5;
}

// ---------------------------------------------------------------- Quick Session
// Kurze Einheit für zwischendurch oder direkt nach dem Ausdauertraining.
export const QUICK_TYPES = {
  dehnen: { label: 'Dehnen', title: 'Dehnen',
    tip: 'Langsam in die Dehnung gehen, bis es leicht zieht – nicht wippen, ruhig weiteratmen.' },
  mobility: { label: 'Mobility', title: 'Mobility',
    tip: 'Fließende, kontrollierte Bewegungen. Die Bewegung darf mit jeder Wiederholung etwas größer werden.' },
  kraft: { label: 'Kraft', title: 'Kraft kurz',
    tip: 'Kurz und sauber statt lang und müde: Technik geht vor Gewicht, 2–3 Wiederholungen Reserve.' },
  rumpf: { label: 'Rumpf', title: 'Rumpf & Hüfte',
    tip: 'Bauch fest, Rücken neutral. Lieber kürzer halten als mit durchhängender Hüfte.' },
  studio: { label: 'Studio', title: 'Studio',
    tip: 'Aufbau nach P.A.R.R. mit Langhantel und Geräten, Dosierung der aktuellen Phase. Vorher 5–10 min locker einfahren; Gewicht so wählen, dass 1–2 Wiederholungen Reserve bleiben.' },
};
export const QUICK_WHEN = { lauf: 'Nach Laufen', rad: 'Nach Rad', schwimmen: 'Nach Schwimmen', frei: 'Einfach so' };
export const QUICK_MINUTES = [5, 10, 15, 20];
export const STUDIO_MINUTES = [30, 45, 60, 75, 90];
export const quickMinutes = (type) => (type === 'studio' ? STUDIO_MINUTES : QUICK_MINUTES);

// Studio: erst schwere Grundübungen, dann Ergänzung; die Liste wird so weit abgearbeitet, wie die Zeit reicht
const STUDIO_ORDER = ['squat', 'pull', 'hinge', 'push', 'single_leg', 'calf', 'core_anti_ext', 'shoulder', 'core_lat',
  'hip', 'core_rot', 'single_leg', 'pull', 'hinge', 'squat', 'shoulder', 'core_anti_ext', 'calf', 'push', 'core_lat'];

// Bewegungsmuster für Kraft/Rumpf je Anlass, der Reihe nach (wird bei Bedarf wiederholt)
const QUICK_PATTERNS = {
  kraft: {
    lauf: ['calf', 'hip', 'single_leg', 'core_lat', 'hinge', 'core_anti_ext'],
    rad: ['hinge', 'hip', 'core_anti_ext', 'single_leg', 'pull', 'core_lat'],
    schwimmen: ['shoulder', 'pull', 'core_rot', 'push', 'core_anti_ext', 'shoulder'],
    frei: ['squat', 'pull', 'single_leg', 'core_anti_ext', 'hinge', 'push', 'calf'],
  },
  rumpf: {
    lauf: ['core_lat', 'hip', 'core_anti_ext', 'core_rot', 'hip', 'core_lat'],
    rad: ['core_anti_ext', 'hip', 'core_lat', 'core_rot', 'core_anti_ext', 'hip'],
    schwimmen: ['core_rot', 'core_anti_ext', 'core_lat', 'shoulder', 'core_rot', 'core_anti_ext'],
    frei: ['core_anti_ext', 'core_lat', 'core_rot', 'hip', 'core_anti_ext', 'core_lat'],
  },
};

// Pseudozufall pro Übung, damit „Andere Übungen“ neu mischt, die Auswahl aber stabil bleibt
function jitter(seed, id) {
  let h = seed * 2654435761 >>> 0;
  for (const c of id) h = Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0;
  return (h % 1000) / 1000;
}

export function quickDose(ex, type, phaseKey, athlete) {
  if (ex.cat === 'mobility') {
    const d = { sets: 1, rest: 10, reps: null, time: null };
    if (ex.type === 'time') d.time = type === 'dehnen' && ex.pattern === 'mob_stretch' ? 45 : 40; else d.reps = 8;
    return d;
  }
  // Studio: volle Dosierung der Phase wie im Plan
  if (type === 'studio') return prescribe(ex, phaseKey, athlete);
  // Kraft/Rumpf: Dosierung der aktuellen Phase, aber höchstens 2 Sätze und kurze Pausen
  const p = prescribe(ex, phaseKey, athlete);
  return { ...p, sets: Math.min(p.sets, 2), rest: Math.min(p.rest, ex.cat === 'kraft' ? 60 : 30) };
}

// Studio-Einheit nach P.A.R.R. mit frei wählbarer Dauer (30–90 min)
function buildStudio(athlete, phaseKey, when, minutes, seed, weak) {
  const ath = { ...athlete, equipment: [...new Set([...(athlete.equipment || []), 'gym'])] };
  const used = new Set();
  const items = [];
  const total = () => items.reduce((s, it) => s + itemSeconds(it), 0);
  const item = (ex, part, extra = {}) => ({ slot: `q${items.length}`, part, exId: ex.id, ...extra });
  const mob = (pattern, part, n, out) => {
    for (let j = 0; j < n; j++) {
      const ex = pick(pattern, ath, phaseKey, seed * n + j, used, weak);
      if (!ex) break;
      used.add(ex.id);
      out.push(item(ex, part, { anyMob: true, ...quickDose(ex, 'studio', phaseKey, ath) }));
    }
  };
  // Prepare
  mob('mob_dyn', 'warm', minutes >= 60 ? 3 : 2, items);
  // Activate
  for (const ex of pickActivation(ath, minutes <= 30 ? 1 : 2, used, weak, seed, seed, [])) {
    items.push(item(ex, 'act', { act: true, ...actDose(ex) }));
  }
  // Recover schon jetzt auswählen, damit seine Zeit reserviert ist
  const cool = [];
  mob('mob_stretch', 'cool', minutes <= 30 ? 1 : minutes >= 75 ? 3 : 2, cool);
  const budget = minutes * 60 - cool.reduce((s, it) => s + itemSeconds(it), 0);
  // Reinforce: Sprünge nur ausgeruht (nicht nach dem Ausdauertraining) und nur in Phasen mit Sprungkraft
  const plyo = when === 'frei' && Object.values(TEMPLATES[phaseKey]).flat().includes('plyo');
  const order = [...(plyo ? ['plyo'] : []), ...STUDIO_ORDER];
  const tryAdd = (ex) => {
    if (!ex || used.has(ex.id)) return;
    const it = item(ex, 'main', prescribe(ex, phaseKey, ath));
    // Die erste Kraftübung immer, danach nur, was noch in die Zeit passt
    if (items.some((x) => x.part === 'main') && total() + itemSeconds(it) > budget + 60) return;
    used.add(ex.id);
    items.push(it);
  };
  order.forEach((pattern, k) => {
    // Nach den Grundübungen die Schlüsselübungen für noch offene Schwachstellen
    if (k === (plyo ? 5 : 4)) {
      for (const w of weak) {
        if (items.some((it) => it.part === 'main' && covers(byId[it.exId], w))) continue;
        tryAdd(pick(null, ath, phaseKey, seed, used, [w], (e) => e.cat !== 'mobility' && covers(e, w) && e.level <= ath.level + 1));
      }
    }
    tryAdd(pick(pattern, ath, phaseKey, seed + k, used, weak));
  });
  items.push(...cool.map((it, j) => ({ ...it, slot: `q${items.length + j}` })));
  return { items, equipment: ath.equipment };
}

export function buildQuick(athlete, { type = 'dehnen', when = 'frei', minutes = 10, seed = 0 } = {}, today = new Date()) {
  if (!QUICK_TYPES[type]) type = 'dehnen';
  // Dauer passend zur Art (Studio 30–90 min, sonst 5–20 min)
  if (!quickMinutes(type).includes(minutes)) minutes = type === 'studio' ? 60 : 10;
  const phaseKey = phaseFor(athlete, today).key;
  const eq = availableEq(athlete);
  const weak = weakSpots(athlete).map((w) => w.key);
  if (type === 'studio') {
    const st = buildStudio(athlete, phaseKey, when, minutes, seed, weak);
    return { quick: { type, when, minutes, seed }, key: 'Q', title: 'Quick · Studio', phaseKey, items: st.items, equipment: st.equipment };
  }
  const target = minutes * 60;
  const items = [];
  const used = new Set();
  const total = () => items.reduce((s, it) => s + itemSeconds(it), 0);
  const make = (ex, part) => ({ slot: `q${items.length}`, part, anyMob: ex.cat === 'mobility', exId: ex.id, ...quickDose(ex, type, phaseKey, athlete) });
  const push = (it) => { used.add(it.exId); items.push(it); };
  const add = (ex, part) => push(make(ex, part));
  // Passt zum Anlass (Disziplin) und zu den Schwachstellen? Dazu etwas Zufall für Abwechslung.
  const score = (e) => (when !== 'frei' && e.focus.includes(when) ? 3 : 0) + (weakMatches(e, weak).length ? 2 : 0)
    + (when === 'frei' && e.focus.includes(athlete.weakness) ? 1 : 0) + jitter(seed, e.id) * 2.5;
  const ranked = (filter) => EXERCISES.filter((e) => filter(e) && eq.has(e.eq) && !used.has(e.id) && !e.libOnly).sort((a, b) => score(b) - score(a));

  if (type === 'dehnen' || type === 'mobility') {
    const main = type === 'dehnen' ? 'mob_stretch' : 'mob_dyn';
    const pool = [...ranked((e) => e.pattern === main), ...ranked((e) => e.cat === 'mobility' && e.pattern !== main)];
    for (const ex of pool) { if (total() >= target - 45) break; add(ex, type === 'dehnen' ? 'cool' : 'warm'); }
    // Reicht die Auswahl nicht, gibt es eine zweite Runde
    for (let r = 2; total() < target - 45 && r <= 3; r++) items.forEach((it) => { it.sets = r; });
  } else {
    // Ohne vorheriges Ausdauertraining erst kurz mobilisieren
    if (when === 'frei' && minutes >= 10) { const w = ranked((e) => e.pattern === 'mob_dyn')[0]; if (w) add(w, 'warm'); }
    const patterns = QUICK_PATTERNS[type][when];
    const lvl = (e) => e.level <= athlete.level;
    const budget = target - (minutes >= 15 ? 120 : 0); // Platz für die Dehnung am Schluss
    for (let k = 0; total() < budget - 60 && k < patterns.length * 2; k++) {
      const pattern = patterns[k % patterns.length];
      const ex = ranked((e) => e.pattern === pattern && lvl(e))[0] || ranked((e) => e.pattern === pattern)[0];
      if (!ex) continue;
      const it = make(ex, 'main');
      if (minutes <= 5) it.sets = 1; // 5 Minuten: lieber mehr Übungen mit je einem Satz
      // Nur nehmen, was noch in die Zeit passt (die erste Kraftübung immer)
      if (items.some((x) => x.part === 'main') && total() + itemSeconds(it) > budget + 45) continue;
      push(it);
    }
    // Zum Schluss eine Dehnung, wenn die Zeit reicht
    if (minutes >= 15) { const c = ranked((e) => e.pattern === 'mob_stretch')[0]; if (c) add(c, 'cool'); }
  }
  const t = QUICK_TYPES[type];
  return { quick: { type, when, minutes, seed }, key: 'Q', title: `Quick · ${t.title}`, phaseKey, items, equipment: athlete.equipment || [] };
}
