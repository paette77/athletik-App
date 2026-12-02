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

export function addLog(athlete, log) {
  athlete.logs.push(log); save();
  // Browser bitten, die Daten nicht automatisch zu löschen (Safari/Chrome fragen nicht nach)
  try { navigator.storage?.persist?.().catch(() => {}); } catch (e) { /* */ }
}
export function updateLog(athlete, log) {
  const i = athlete.logs.findIndex((l) => l.id === log.id);
  if (i >= 0) athlete.logs[i] = log;
  athlete.logs.sort((x, y) => x.date.localeCompare(y.date)); save();
}
export function removeLog(athlete, id) { athlete.logs = athlete.logs.filter((l) => l.id !== id); save(); }
export function addTest(athlete, entry) { athlete.tests.push(entry); save(); }
export function removeTest(athlete, id) { athlete.tests = athlete.tests.filter((t) => t.id !== id); save(); }

// Letzte Einheit mit dieser Übung: Sätze und Anstrengung (RPE) der ganzen Einheit
export function lastItemFor(athlete, exId) {
  for (let i = athlete.logs.length - 1; i >= 0; i--) {
    const l = athlete.logs[i];
    const it = l.items.find((x) => x.exId === exId && x.sets.length);
    if (it) return { sets: it.sets, rpe: l.rpe, date: l.date };
  }
  return null;
}

export function lastSetFor(athlete, exId) {
  for (let i = athlete.logs.length - 1; i >= 0; i--) {
    const it = athlete.logs[i].items.find((x) => x.exId === exId && x.sets.length);
    if (it) return it.sets.at(-1);
  }
  return null;
}

export function exportJson() {
  const { lastExportAt, backupSnooze, ...data } = state;
  return JSON.stringify({ ...data, exportedAt: new Date().toISOString() }, null, 2);
}

// Datensicherung: wann zuletzt exportiert, und ob eine Erinnerung fällig ist
export const lastExport = () => state.lastExportAt || null;
export function markExported() { state.lastExportAt = new Date().toISOString(); state.backupSnooze = null; save(); }
export function snoozeBackup(days = 7) { state.backupSnooze = new Date(Date.now() + days * 864e5).toISOString(); save(); }
export function backupDue() {
  const stamps = state.athletes.flatMap((a) => [...a.logs.map((l) => l.date), ...a.tests.map((t) => t.date)]);
  if (!stamps.length) return null;
  if (state.backupSnooze && new Date(state.backupSnooze) > new Date()) return null;
  const newest = stamps.reduce((m, d) => (d > m ? d : m));
  const last = state.lastExportAt;
  if (!last) return { never: true };
  const days = Math.floor((Date.now() - new Date(last)) / 864e5);
  // Nur erinnern, wenn seit der Sicherung etwas Neues dazukam und sie älter als 30 Tage ist
  return days >= 30 && newest > last ? { days } : null;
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
  // Die Daten stammen aus einer Sicherung: ihr Datum gilt als letzte Sicherung (keine Erinnerung direkt nach dem Import)
  if (s.exportedAt && !(state.lastExportAt > s.exportedAt)) state.lastExportAt = s.exportedAt;
  save();
  return s.athletes.length;
}
