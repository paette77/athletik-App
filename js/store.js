// Datenhaltung im Browser (localStorage). Prototyp: Daten bleiben auf diesem Gerät.
// Aufbau ist so gewählt, dass er später 1:1 an einen Server übergeben werden kann.
const KEY = 'athletik.v1';

function load() {
  try {
    const s = JSON.parse(localStorage.getItem(KEY));
    if (s && Array.isArray(s.athletes)) return s;
  } catch (e) { /* leer oder gesperrt */ }
  return { version: 1, athletes: [], activeId: null };
}

let state = load();

export function save() {
  try { localStorage.setItem(KEY, JSON.stringify(state)); }
  catch (e) { console.warn('Speichern nicht möglich', e); }
}

export const newId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

export const athletes = () => state.athletes;
export const active = () => state.athletes.find((a) => a.id === state.activeId) || state.athletes[0] || null;

export function setActive(id) { state.activeId = id; save(); }

export function blankAthlete() {
  return {
    id: newId(), name: '', level: 1, sessionsPerWeek: 2, equipment: ['band'],
    raceName: '', raceDate: '', distance: 'olympisch', weakness: '', weakSpots: [], notes: '', sessionSetup: [],
    swaps: {}, logs: [], tests: [],
  };
}

export function upsertAthlete(a) {
  const i = state.athletes.findIndex((x) => x.id === a.id);
  if (i >= 0) state.athletes[i] = a; else state.athletes.push(a);
  if (!state.activeId) state.activeId = a.id;
  save();
}

export function deleteAthlete(id) {
  state.athletes = state.athletes.filter((a) => a.id !== id);
  if (state.activeId === id) state.activeId = state.athletes[0]?.id || null;
  save();
}

export function addLog(athlete, log) { athlete.logs.push(log); save(); }
export function addTest(athlete, entry) { athlete.tests.push(entry); save(); }
export function removeTest(athlete, id) { athlete.tests = athlete.tests.filter((t) => t.id !== id); save(); }

export function lastSetFor(athlete, exId) {
  for (let i = athlete.logs.length - 1; i >= 0; i--) {
    const it = athlete.logs[i].items.find((x) => x.exId === exId && x.sets.length);
    if (it) return it.sets.at(-1);
  }
  return null;
}

export function exportJson() {
  return JSON.stringify({ ...state, exportedAt: new Date().toISOString() }, null, 2);
}

export function importJson(text) {
  const s = JSON.parse(text);
  if (!s || !Array.isArray(s.athletes)) throw new Error('Keine gültige AthletikApp-Datei');
  // Vorhandene Athleten mit gleicher ID werden ersetzt, neue ergänzt
  for (const a of s.athletes) {
    if (!a.id || !a.name) continue;
    a.logs ||= []; a.tests ||= []; a.swaps ||= {}; a.equipment ||= []; a.weakSpots ||= []; a.sessionSetup ||= [];
    upsertAthlete(a);
  }
  save();
  return s.athletes.length;
}
