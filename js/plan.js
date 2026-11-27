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
const TEMPLATES = {
  uebergang: {
    A: ['mobility', 'core_anti_ext', 'hip', 'mobility', 'core_lat', 'shoulder', 'mobility'],
    B: ['mobility', 'core_rot', 'calf', 'mobility', 'core_anti_ext', 'hip', 'mobility'],
  },
  grundlage: {
    A: ['squat', 'pull', 'single_leg', 'push', 'core_anti_ext', 'calf', 'mobility'],
    B: ['hinge', 'shoulder', 'single_leg', 'pull', 'core_lat', 'hip', 'mobility'],
    C: ['single_leg', 'pull', 'hinge', 'core_rot', 'calf', 'push', 'mobility'],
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
    A: ['plyo', 'single_leg', 'pull', 'core_anti_ext', 'mobility'],
  },
};

// Zusatzübung je nach schwächster Disziplin (erstes Muster, das noch nicht in der Einheit ist)
const FOCUS_EXTRA = { schwimmen: ['shoulder', 'pull'], rad: ['hip', 'hinge'], lauf: ['calf', 'hip'] };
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

export function alternatives(exId, athlete, equipment = athlete.equipment) {
  const ex = byId[exId];
  const eq = eqSet(equipment);
  return EXERCISES.filter((e) => e.pattern === ex.pattern && e.id !== exId && eq.has(e.eq) && e.level <= athlete.level + 1);
}

function pick(pattern, athlete, phaseKey, variant, used, weak = [], filter = (e) => e.pattern === pattern) {
  const eq = availableEq(athlete);
  const pool = EXERCISES.filter((e) => filter(e) && !used.has(e.id));
  let c = pool.filter((e) => eq.has(e.eq) && e.level <= athlete.level);
  if (!c.length) c = pool.filter((e) => eq.has(e.eq));
  if (!c.length) return null;
  const heavy = phaseKey === 'kraft' || phaseKey === 'erhalt';
  const score = (e) => e.level * 2 + (e.eq !== 'koerper' ? 1 : 0) + (heavy && (e.eq === 'gym' || e.eq === 'kh') ? 3 : 0)
    + (weakMatches(e, weak).length ? 3 : 0);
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
  return { sets, reps: time ? null : reps, time, rest };
}

export function buildSession(profile, phaseKey, key, sessionIndex, today = new Date()) {
  // Ausrüstung dieser Einheit (z. B. montags Studio, sonst nur Band)
  const equipment = sessionEquipment(profile, sessionIndex);
  const athlete = { ...profile, equipment };
  const eq = eqSet(equipment);
  const tpl = TEMPLATES[phaseKey][key];
  const patterns = [...tpl];
  const extra = (FOCUS_EXTRA[athlete.weakness] || []).find((p) => !tpl.includes(p));
  if (extra && phaseKey !== 'uebergang') patterns.splice(patterns.length - (patterns.at(-1) === 'mobility' ? 1 : 0), 0, extra);
  // Alle 4 Wochen wechseln die Übungsvarianten (Mesozyklus)
  const block = Math.floor(Number(isoWeek(today).slice(-2)) / 4);
  const weak = weakSpots(athlete).map((w) => w.key);
  const used = new Set();
  const items = [];
  patterns.forEach((pattern, slot) => {
    const swapKey = `${phaseKey}:${key}:${slot}`;
    let ex = athlete.swaps?.[swapKey] ? byId[athlete.swaps[swapKey]] : null;
    if (!ex || used.has(ex.id) || !eq.has(ex.eq)) ex = pick(pattern, athlete, phaseKey, sessionIndex + block + slot, used, weak);
    if (!ex) return;
    used.add(ex.id);
    items.push({ slot, swapKey, exId: ex.id, ...prescribe(ex, phaseKey, athlete) });
  });

  // Eine Zusatzübung für eine Schwachstelle, die in dieser Einheit noch nicht abgedeckt ist
  if (weak.length && phaseKey !== 'taper') {
    const order = weak.map((_, i) => weak[(i + sessionIndex) % weak.length]);
    for (const k of order) {
      if (items.some((it) => byId[it.exId].targets.includes(k))) continue;
      const swapKey = `${phaseKey}:${key}:w`;
      let ex = athlete.swaps?.[swapKey] ? byId[athlete.swaps[swapKey]] : null;
      if (!ex || used.has(ex.id) || !ex.targets.includes(k) || !eq.has(ex.eq)) ex = pick(null, athlete, phaseKey, block, used, [k], (e) => e.targets.includes(k));
      if (!ex) continue;
      const at = items.length && byId[items.at(-1).exId].cat === 'mobility' ? items.length - 1 : items.length;
      items.splice(at, 0, { slot: 'w', swapKey, exId: ex.id, ...prescribe(ex, phaseKey, athlete) });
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

export function estimateMinutes(session) {
  let sec = 300; // Aufwärmen
  for (const it of session.items) {
    const ex = byId[it.exId];
    const sides = ex.perSide ? 2 : 1;
    const work = it.time ? it.time * sides : it.reps * 3.5 * sides;
    sec += it.sets * (work + it.rest) + 30;
  }
  return Math.round(sec / 60 / 5) * 5;
}
