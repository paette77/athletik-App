// Workout-Begleiter: führt Schritt für Schritt durch eine Einheit.
import { byId, EQUIPMENT, WEAK_SPOTS, EVIDENCE_LEVELS } from './data.js';
import { slotAlternatives, prescribe, actDose, quickDose, isoWeek, PHASES, weakSpots, weakMatches, blockLabel } from './plan.js';
import { mountAnim } from './anim.js';
import * as store from './store.js';
import { exportForStrava, stravaHelpHtml } from './strava.js';
import { muscleMapHtml } from './musclemap.js';

const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const mmss = (sec) => { sec = Math.max(0, Math.ceil(sec)); return `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')}`; };
export const WEIGHTED = new Set(['kh', 'gym', 'stange']);

let wo = null;
let tick = null;
let audio = null;
let wakeLock = null;
const overlay = () => document.getElementById('overlay');

function beep(times = 1) {
  try {
    audio ||= new (window.AudioContext || window.webkitAudioContext)();
    for (let k = 0; k < times; k++) {
      const o = audio.createOscillator(), g = audio.createGain();
      const t = audio.currentTime + k * 0.25;
      o.frequency.value = 880; o.connect(g); g.connect(audio.destination);
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.35, t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.18);
      o.start(t); o.stop(t + 0.2);
    }
  } catch (e) { /* kein Ton verfügbar */ }
  try { navigator.vibrate?.(times > 1 ? [150, 80, 150] : 150); } catch (e) { /* */ }
}

async function keepAwake(on) {
  try {
    if (on && 'wakeLock' in navigator) wakeLock = await navigator.wakeLock.request('screen');
    else if (!on && wakeLock) { await wakeLock.release(); wakeLock = null; }
  } catch (e) { /* nicht unterstützt */ }
}
// Der Browser gibt die Bildschirmsperre beim Wechsel in eine andere App frei → zurück = neu anfordern
document.addEventListener('visibilitychange', () => { if (wo && document.visibilityState === 'visible') keepAwake(true); });

// Laufende Einheit wird nach jedem Schritt gesichert: Schließt iOS die App im Hintergrund
// oder lädt die Seite neu, kann man im Plan dort weitermachen (gilt 48 Stunden).
const WO_KEY = 'athletik.workout';
const WO_MAX_AGE = 48 * 3600e3;

function persist() {
  if (!wo || wo.mode === 'saved') return;
  const { athlete, onDone, timer, ...rest } = wo;
  try { localStorage.setItem(WO_KEY, JSON.stringify({ ...rest, athleteId: athlete.id, savedAt: Date.now() })); } catch (e) { /* voll oder gesperrt */ }
}

export function discardPending() { try { localStorage.removeItem(WO_KEY); } catch (e) { /* */ } }

export function pendingWorkout() {
  let s = null;
  try { s = JSON.parse(localStorage.getItem(WO_KEY)); } catch (e) { /* */ }
  if (!s || !Array.isArray(s.items) || !Array.isArray(s.results)) return null;
  // Zu alt oder Übung gibt es nicht mehr (App-Update) → verwerfen
  if (Date.now() - s.savedAt > WO_MAX_AGE || s.items.some((it) => !byId[it.exId])) { discardPending(); return null; }
  return { ...s, done: s.results.reduce((n, r) => n + r.sets.length, 0), total: s.items.reduce((n, it) => n + it.sets, 0) };
}

export function resumeWorkout(athlete, onDone) {
  const s = pendingWorkout();
  if (!s || s.athleteId !== athlete.id) return false;
  const { done, total, savedAt, athleteId, ...rest } = s;
  // Unterbrechung zählt nicht zur Trainingsdauer
  wo = { ...rest, athlete, onDone, timer: null, showCue: false, startedAt: Date.now() - (savedAt - s.startedAt) };
  // Pause oder Tauschliste waren offen → direkt beim nächsten Satz weitermachen
  if (wo.mode === 'rest' && wo.pending) { wo.i = wo.pending.i; wo.set = wo.pending.set; }
  if (wo.mode !== 'finish') wo.mode = 'work';
  wo.pending = null;
  openOverlay();
  return true;
}

function openOverlay() {
  const ov = overlay();
  ov.hidden = false;
  document.body.style.overflow = 'hidden';
  ov.onclick = onClick;
  keepAwake(true);
  render();
}

export function startWorkout(athlete, session, onDone) {
  wo = {
    athlete, onDone, phaseKey: session.phaseKey, key: session.key, equipment: session.equipment || athlete.equipment,
    quick: session.quick || null, title: session.title || `Einheit ${session.key}`,
    items: session.items.map((it) => ({ ...it })),
    results: session.items.map((it) => ({ exId: it.exId, sets: [] })),
    i: 0, set: 0, mode: 'work', pending: null, timer: null, showCue: false,
    startedAt: Date.now(),
  };
  openOverlay();
}

function close() {
  clearInterval(tick); tick = null;
  keepAwake(false);
  const ov = overlay();
  ov.hidden = true; ov.innerHTML = ''; ov.onclick = null;
  document.body.style.overflow = '';
  discardPending();
  const done = wo?.onDone; wo = null;
  done?.();
}

const cur = () => wo.items[wo.i];
const curEx = () => byId[cur().exId];
const totalSets = () => wo.items.reduce((s, it) => s + it.sets, 0);
const doneSets = () => wo.results.reduce((s, r) => s + r.sets.length, 0);

function nextPos() {
  if (wo.set + 1 < cur().sets) return { i: wo.i, set: wo.set + 1 };
  if (wo.i + 1 < wo.items.length) return { i: wo.i + 1, set: 0 };
  return null;
}

// auto = nach der Pause: Übungen auf Zeit starten ihren Timer direkt (Wiederholungen brauchen eine Eingabe)
function goTo(pos, auto = false) {
  stopTimer();
  if (!pos) { wo.mode = 'finish'; render(); return; }
  wo.i = pos.i; wo.set = pos.set; wo.mode = 'work'; wo.showCue = false;
  if (auto && cur().time) startWork();
  render();
}

function startWork() {
  const it = cur(), ex = curEx();
  const segs = ex.perSide
    ? [{ label: 'Linke Seite', sec: it.time }, { label: 'Seite wechseln', sec: 5 }, { label: 'Rechte Seite', sec: it.time }]
    : [{ label: 'Halten', sec: it.time }];
  startTimer(segs, 'work', () => { beep(2); recordSet({ time: it.time }); });
}

// Pause-Knopf: hält den laufenden Timer an (Pause zwischen den Sätzen oder Halten)
function togglePause() {
  const t = wo.timer; if (!t) return;
  if (t.paused) {
    const gap = Date.now() - t.paused;
    t.end += gap; t.startedAt += gap; t.paused = null;
  } else t.paused = Date.now();
  render();
}

function recordSet(entry) {
  wo.results[wo.i].sets.push(entry);
  const pos = nextPos();
  if (!pos) { goTo(null); return; }
  wo.pending = pos;
  wo.mode = 'rest';
  startTimer([{ label: 'Pause', sec: cur().rest }], 'rest', () => { beep(2); goTo(wo.pending, true); });
  render();
}

// ---------- Timer ----------
function startTimer(segments, kind, onEnd) {
  stopTimer();
  wo.timer = { segments, seg: 0, end: Date.now() + segments[0].sec * 1000, kind, onEnd, startedAt: Date.now() };
  tick = setInterval(updateClock, 200);
}
function stopTimer() { clearInterval(tick); tick = null; if (wo) wo.timer = null; }

function updateClock() {
  const t = wo?.timer; if (!t) return;
  let left = ((t.paused || Date.now()) - t.end) / -1000;
  if (left <= 0) {
    if (t.seg + 1 < t.segments.length) {
      t.seg++; t.end = Date.now() + t.segments[t.seg].sec * 1000; beep(1); left = t.segments[t.seg].sec;
    } else { const fn = t.onEnd; stopTimer(); fn(); return; }
  }
  const el = document.getElementById('clock'); if (el) el.textContent = mmss(left);
  const lb = document.getElementById('clockLabel'); if (lb) lb.textContent = t.segments[t.seg].label;
}

// ---------- Darstellung ----------
function targetText(it, ex) {
  const side = ex.perSide ? ' pro Seite' : '';
  return it.time ? `<b>${it.time} s</b>${side}` : `<b>${it.reps} Wdh.</b>${side}`;
}

function header() {
  const pct = Math.round((doneSets() / totalSets()) * 100);
  return `<div class="wo-top">
      <span class="muted small">${esc(wo.title)} · Übung ${Math.min(wo.i + 1, wo.items.length)}/${wo.items.length}</span>
      <button class="btn ghost" data-act="quit" aria-label="Einheit beenden">Beenden</button>
    </div>
    <div class="progress"><div style="width:${pct}%"></div></div>`;
}

function setDots() {
  const n = cur().sets, d = wo.results[wo.i].sets.length;
  return `<div class="setdots">${Array.from({ length: n }, (_, k) => `<span class="${k < d ? 'done' : k === wo.set && wo.mode === 'work' ? 'now' : ''}"></span>`).join('')}</div>`;
}

// Zahlen mit Komma: type="text" statt "number", weil iOS mit deutscher Tastatur sonst „22,5“ verwirft
export const fmtNum = (v) => String(Math.round((Number(v) || 0) * 100) / 100).replace('.', ',');
export const parseNum = (v) => { const n = parseFloat(String(v ?? '').replace(',', '.')); return Number.isFinite(n) && n >= 0 ? n : 0; };

function stepper(id, value, step, label) {
  return `<label><span class="muted small">${label}</span>
    <div class="stepper"><button type="button" data-act="dec" data-for="${id}" data-step="${step}" aria-label="weniger">−</button>
    <input id="${id}" type="text" inputmode="decimal" enterkeyhint="done" autocomplete="off" value="${fmtNum(value)}">
    <button type="button" data-act="inc" data-for="${id}" data-step="${step}" aria-label="mehr">+</button></div></label>`;
}
// Schnellknöpfe für größere Gewichtssprünge
const BIG_STEP = { gym: 5, stange: 5, kh: 2 };
function weightChips(eq) {
  const b = BIG_STEP[eq];
  return `<div class="wt-chips">${[-2 * b, -b, b, 2 * b].map((d) => `<button type="button" data-act="${d < 0 ? 'dec' : 'inc'}" data-for="inWeight" data-step="${Math.abs(d)}">${d > 0 ? '+' : '−'}${fmtNum(Math.abs(d))}</button>`).join('')}</div>`;
}

// Doppelte Progression (siehe EVIDENZ.md): erst alle Sätze mit der Ziel-Wiederholungszahl schaffen,
// dann bei moderater Anstrengung (RPE ≤ 8) das Gewicht erhöhen. Deutlich verfehlt → etwas leichter.
export const STEP_UP = { gym: 2.5, stange: 2.5, kh: 2 };
const kg = (v) => `${Number(v).toLocaleString('de-DE')} kg`;

// Von Hand im Plan eingetragenes Gewicht (athlete.weights[exId] = { kg, at }).
// Gilt bis zum nächsten gespeicherten Training mit dieser Übung, danach schlägt die App wieder anhand der Sätze vor.
export function manualWeight(athlete, exId) {
  const m = athlete.weights?.[exId];
  if (!m) return null;
  const last = store.lastItemFor(athlete, exId);
  return last && last.date > m.at ? null : m.kg;
}

// Startgewicht für eine Übung: von Hand eingetragen > Steigerungsvorschlag > letztes Gewicht
export function plannedWeight(athlete, it, ex) {
  if (!WEIGHTED.has(ex.eq) || it.time) return null;
  const manual = manualWeight(athlete, ex.id);
  const prog = progression(athlete, it, ex);
  const last = store.lastSetFor(athlete, ex.id);
  return { weight: manual ?? prog?.weight ?? last?.weight ?? null, manual: manual != null, prog };
}

export function progression(athlete, it, ex) {
  if (it.time || it.act || ex.cat === 'mobility') return null;
  const last = store.lastItemFor(athlete, ex.id);
  if (!last) return null;
  const reps = last.sets.map((x) => x.reps || 0);
  const allReached = last.sets.length >= it.sets && reps.every((r) => r >= it.reps);
  const missedBig = reps.some((r) => r <= it.reps - 3);
  const easy = last.rpe <= 8;
  const was = `${last.sets.length} × ${Math.min(...reps)}${reps.some((r) => r !== reps[0]) ? '+' : ''}`;
  if (WEIGHTED.has(ex.eq)) {
    const w = Math.max(0, ...last.sets.map((x) => x.weight || 0));
    const step = STEP_UP[ex.eq];
    const before = `Letztes Mal: ${was} Wdh. mit ${kg(w)} (Anstrengung ${last.rpe}/10)`;
    if (!w) return { weight: 0, text: `${before}. Mit einem leichten Gewicht beginnen.` };
    if (allReached && easy) return { weight: w + step, text: `${before} → <b>heute ${kg(w + step)}</b>` };
    if (allReached) return { weight: w, text: `${before} → alles geschafft, aber anstrengend: <b>Gewicht halten</b>` };
    if (missedBig && w > step) return { weight: w - step, text: `${before} → deutlich unter ${it.reps} Wdh.: <b>heute ${kg(w - step)}</b>` };
    return { weight: w, text: `${before} → <b>Gewicht halten</b>, Ziel: alle Sätze mit ${it.reps} Wdh.` };
  }
  if (allReached && easy) return { text: `Letztes Mal alles geschafft (Anstrengung ${last.rpe}/10) → <b>heute langsamer ausführen oder schwerere Variante</b> (⇄ Übung tauschen)` };
  return null;
}

function renderWork() {
  const it = cur(), ex = curEx();
  const last = store.lastSetFor(wo.athlete, ex.id);
  const prevThis = wo.results[wo.i].sets.at(-1);
  const pw = plannedWeight(wo.athlete, it, ex);
  const prog = pw ? pw.prog : progression(wo.athlete, it, ex);
  let body;
  if (it.time) {
    const running = wo.timer?.kind === 'work';
    body = `<div class="clock${wo.timer?.paused ? ' paused' : ''}" id="clock">${mmss(it.time)}</div>
      <div class="clock-sub" id="clockLabel">${ex.perSide ? 'Erst links, nach dem Ton rechts' : 'Halten'}</div>
      <div class="wo-actions">
        ${running
          ? `${pauseBtn()}
             <button class="btn block secondary" data-act="timeEarly">Vorzeitig beendet</button>`
          : `<button class="btn big block" data-act="timeStart">Start</button>
             <button class="btn block secondary" data-act="timeManual">Ohne Timer abhaken</button>`}
        ${links()}
      </div>`;
  } else {
    const reps = prevThis?.reps ?? it.reps;
    const weight = prevThis?.weight ?? pw?.weight ?? 0;
    const manualHint = pw?.manual && !prevThis ? `<p class="small prog-hint">Dein Gewicht aus dem Plan: <b>${kg(pw.weight)}</b>${prog?.weight != null && prog.weight !== pw.weight ? ` (Vorschlag wäre ${kg(prog.weight)})` : ''}</p>` : '';
    body = `<div class="inputs">
        ${stepper('inReps', reps, 1, 'Wiederholungen')}
        ${WEIGHTED.has(ex.eq) ? stepper('inWeight', weight, ex.eq === 'gym' ? 2.5 : 1, ex.eq === 'stange' ? 'Zusatzgewicht kg' : 'Gewicht kg') : `<div class="muted small" style="align-self:end;padding-bottom:12px">${esc(EQUIPMENT[ex.eq])}</div>`}
      </div>
      ${WEIGHTED.has(ex.eq) ? weightChips(ex.eq) : ''}
      ${manualHint || (prog ? `<p class="small prog-hint">${prog.text}</p>` : last && WEIGHTED.has(ex.eq) ? `<p class="muted small">Letztes Mal: ${last.reps} Wdh. × ${kg(last.weight || 0)}</p>` : '')}
      <div class="wo-actions">
        <button class="btn big block" data-act="setDone">Satz ${wo.set + 1} geschafft</button>
        ${links()}
      </div>`;
  }
  const weak = weakMatches(ex, weakSpots(wo.athlete).map((w) => w.key));
  return `${header()}
    ${it.part && new Set(wo.items.map((x) => x.part)).size > 1 ? `<div class="wo-part">${esc(blockLabel(it.part, wo.items))}</div>` : ''}
    <div class="wo-name">${esc(ex.name)}</div>
    ${weak.length ? `<div class="weak-tag" style="margin:0 0 6px">★ Arbeitet an deiner Schwachstelle: ${weak.map((k) => esc(WEAK_SPOTS[k])).join(', ')}</div>` : ''}
    <div class="anim-box wo-anim" data-ex="${ex.id}"></div>
    <div class="wo-target">Satz ${wo.set + 1} von ${it.sets} · ${targetText(it, ex)} · Pause ${it.rest} s</div>
    ${setDots()}
    ${wo.showCue
      ? `<div class="cue"><p>${esc(ex.cue)}</p><p class="muted small" style="margin:0">${esc(ex.why)}</p>
        ${ex.evidence ? `<p class="muted small" style="margin:6px 0 0">Evidenz: <span class="ev-dots ev-${ex.evidence.g}">${'●'.repeat(ex.evidence.g)}${'○'.repeat(3 - ex.evidence.g)}</span> ${EVIDENCE_LEVELS[ex.evidence.g]} – ${esc(ex.evidence.note)}</p>` : ''}</div>`
      : `<button class="btn ghost" data-act="cue" style="align-self:flex-start;margin:-6px 0 6px -10px">Ausführung anzeigen</button>`}
    ${body}`;
}

function links() {
  return `<div class="wo-links">
    <button class="btn ghost" data-act="swap">Übung tauschen</button>
    <button class="btn ghost" data-act="skip">Übung überspringen</button></div>`;
}

function pauseBtn() {
  const p = wo.timer?.paused;
  return `<button class="btn big block ${p ? '' : 'secondary'}" data-act="pause">${p ? '▶ Fortsetzen' : '❚❚ Pause'}</button>`;
}

function renderRest() {
  const nx = wo.pending, nIt = wo.items[nx.i], nEx = byId[nIt.exId];
  const paused = !!wo.timer?.paused;
  return `${header()}
    <div class="wo-name">Pause</div>
    <div class="clock rest${paused ? ' paused' : ''}" id="clock">${mmss(cur().rest)}</div>
    <div class="clock-sub" id="clockLabel">Pause</div>
    <div class="card"><div class="muted small">Als Nächstes${nIt.time ? ' · startet automatisch' : ''}</div>
      <b>${esc(nEx.name)}</b><div class="small">Satz ${nx.set + 1} von ${nIt.sets} · ${targetText(nIt, nEx)}</div>
      ${nx.i !== wo.i ? `<div class="anim-box wo-anim small-anim" data-ex="${nEx.id}"></div>` : ''}</div>
    <div class="wo-actions">
      ${pauseBtn()}
      <div class="grid2">
        <button class="btn block secondary" data-act="restPlus">+15 s</button>
        <button class="btn block" data-act="restSkip">Weiter</button>
      </div>
    </div>`;
}

function renderSwap() {
  const alts = slotAlternatives(cur(), wo.athlete, wo.equipment, wo.items.map((x) => x.exId));
  return `${header()}
    <div class="wo-name">Übung tauschen</div>
    <p class="muted">Statt <b>${esc(curEx().name)}</b> – ${cur().anyMob ? 'andere Mobility- und Dehnübungen' : cur().act ? 'andere Aktivierungsübung' : cur().weakKey ? 'arbeitet an derselben Schwachstelle' : 'gleiches Bewegungsmuster'}, passend zu deiner Ausrüstung.${wo.quick ? '' : ' Der Tausch gilt auch für künftige Einheiten.'}</p>
    <div class="swaplist">${alts.length ? alts.map((a) => `<button data-act="swapTo" data-id="${a.id}"><b>${esc(a.name)}</b><br><span class="muted small">${esc(EQUIPMENT[a.eq])} · Stufe ${a.level}</span></button>`).join('') : '<p class="muted">Keine Alternative mit deiner Ausrüstung.</p>'}</div>
    <div class="wo-actions"><button class="btn block secondary" data-act="swapCancel">Zurück</button></div>`;
}

function renderFinish() {
  const min = Math.max(1, Math.round((Date.now() - wo.startedAt) / 60000));
  const n = doneSets();
  return `<div class="wo-top"><span class="muted small">${esc(wo.title)}</span></div>
    <div class="wo-name">${n ? 'Stark gemacht! 💪' : 'Einheit beenden'}</div>
    <div class="kpis">
      <div class="kpi"><b>${n}</b><span>Sätze</span></div>
      <div class="kpi"><b>${wo.results.filter((r) => r.sets.length).length}</b><span>Übungen</span></div>
      <div class="kpi"><b>${min}</b><span>Minuten</span></div>
    </div>
    <label class="field"><span>Wie anstrengend war die Einheit? (1 = sehr leicht, 10 = maximal) <b id="rpeVal">6</b></span>
      <input type="range" id="rpe" min="1" max="10" value="6"></label>
    <label class="field"><span>Notiz (z. B. Beschwerden, Gefühl)</span><textarea id="note"></textarea></label>
    <div class="wo-actions">
      <button class="btn big block" data-act="save" ${n ? '' : 'disabled'}>Speichern</button>
      <button class="btn block danger" data-act="discard">Verwerfen</button>
      ${n < totalSets() ? '<button class="btn block secondary" data-act="resume">Weiter trainieren</button>' : ''}
    </div>`;
}

// Nach dem Speichern: Zusammenfassung und Export für Strava
function renderSaved() {
  const l = wo.savedLog;
  const info = wo.stravaInfo;
  return `<div class="wo-top"><span class="muted small">${esc(wo.title)}</span></div>
    <div class="wo-name">Gespeichert ✓</div>
    <div class="kpis">
      <div class="kpi"><b>${l.items.reduce((n, i) => n + i.sets.length, 0)}</b><span>Sätze</span></div>
      <div class="kpi"><b>${l.items.length}</b><span>Übungen</span></div>
      <div class="kpi"><b>${l.durationMin}</b><span>Minuten</span></div>
    </div>
    ${muscleMapHtml(l.items) ? `<div class="card">${muscleMapHtml(l.items)}</div>` : ''}
    <div class="card strava-card">
      <p style="margin:0 0 8px"><b>Auf Strava teilen</b><br><span class="small muted">Als Krafttraining mit Dauer, die Übungen kommen in die Beschreibung.</span></p>
      ${info ? stravaHelpHtml(info, esc) : ''}
      <button class="btn block ${info ? 'secondary' : ''}" data-act="strava">${info ? 'Nochmal exportieren' : 'Für Strava exportieren'}</button>
    </div>
    <div class="wo-actions"><button class="btn big block" data-act="done">Fertig</button></div>`;
}

function render() {
  const html = { work: renderWork, rest: renderRest, swap: renderSwap, finish: renderFinish, saved: renderSaved }[wo.mode]();
  overlay().innerHTML = `<div class="wo">${html}</div>`;
  persist();
  // Beim Antippen alles markieren, damit man die Zahl direkt überschreibt
  overlay().querySelectorAll('.stepper input').forEach((inp) => {
    inp.onfocus = () => setTimeout(() => inp.setSelectionRange(0, inp.value.length), 0);
    inp.onkeydown = (ev) => { if (ev.key === 'Enter') inp.blur(); };
  });
  const box = overlay().querySelector('.anim-box[data-ex]');
  if (box) mountAnim(box, box.dataset.ex);
  if (wo.mode === 'finish') {
    const r = document.getElementById('rpe');
    r.oninput = () => { document.getElementById('rpeVal').textContent = r.value; };
  }
  updateClock();
}

// ---------- Bedienung ----------
function num(id) { return parseNum(document.getElementById(id)?.value); }

function onClick(e) {
  const b = e.target.closest('[data-act]'); if (!b || !wo) return;
  const act = b.dataset.act;
  // AudioContext braucht eine Nutzeraktion, deshalb hier vorbereiten
  try { audio ||= new (window.AudioContext || window.webkitAudioContext)(); audio.resume?.(); } catch (_) { /* */ }
  const it = wo.mode !== 'finish' && wo.mode !== 'saved' ? cur() : null;

  switch (act) {
    case 'inc': case 'dec': {
      const inp = document.getElementById(b.dataset.for);
      const step = parseFloat(b.dataset.step);
      inp.value = fmtNum(Math.max(0, Math.round((parseNum(inp.value) + (act === 'inc' ? step : -step)) * 10) / 10));
      break;
    }
    case 'cue': wo.showCue = true; render(); break;
    case 'setDone': {
      const entry = { reps: num('inReps') };
      if (document.getElementById('inWeight')) entry.weight = num('inWeight');
      recordSet(entry); break;
    }
    case 'timeStart': startWork(); render(); break;
    case 'pause': togglePause(); break;
    case 'timeEarly': {
      const t = wo.timer;
      const elapsed = Math.round(((t.paused || Date.now()) - t.startedAt) / 1000);
      // Bei Übungen pro Seite zählt die Zeit der gerade laufenden Seite
      const per = Math.min(it.time, Math.max(0,
        t.seg === 0 ? elapsed : t.seg === 1 ? it.time : elapsed - it.time - 5));
      stopTimer(); recordSet({ time: per }); break;
    }
    case 'timeManual': recordSet({ time: it.time }); break;
    case 'restSkip': goTo(wo.pending, true); break;
    case 'restPlus': if (wo.timer) wo.timer.end += 15000; updateClock(); break;
    case 'skip': {
      const pos = wo.i + 1 < wo.items.length ? { i: wo.i + 1, set: 0 } : null;
      goTo(pos); break;
    }
    case 'swap': stopTimer(); wo.mode = 'swap'; render(); break;
    case 'swapCancel': wo.mode = 'work'; render(); break;
    case 'swapTo': {
      const ex = byId[b.dataset.id];
      const dose = it.act ? actDose(ex)
        : wo.quick ? { ...quickDose(ex, wo.quick.type, wo.phaseKey, wo.athlete), sets: it.sets } : prescribe(ex, wo.phaseKey, wo.athlete);
      wo.items[wo.i] = { ...it, exId: ex.id, ...dose };
      wo.results[wo.i] = { exId: ex.id, sets: [] };
      wo.set = 0;
      // Nur Plan-Einheiten merken sich den Tausch für die nächsten Wochen
      if (it.swapKey) {
        wo.athlete.swaps ||= {};
        wo.athlete.swaps[it.swapKey] = ex.id;
        store.save();
      }
      wo.mode = 'work'; render(); break;
    }
    case 'quit': stopTimer(); wo.mode = 'finish'; render(); break;
    case 'resume': {
      // zur ersten unvollständigen Übung zurück
      const i = wo.items.findIndex((x, k) => wo.results[k].sets.length < x.sets);
      wo.i = Math.max(0, i); wo.set = wo.results[wo.i].sets.length; wo.mode = 'work'; render(); break;
    }
    case 'discard':
      if (!doneSets() || confirm('Einheit verwerfen? Die erfassten Sätze gehen verloren.')) close();
      break;
    case 'save': {
      const now = new Date();
      const log = {
        id: store.newId(), date: now.toISOString(), week: isoWeek(now),
        sessionKey: wo.key, phase: wo.phaseKey, phaseName: PHASES[wo.phaseKey].short,
        ...(wo.quick ? { quick: wo.quick.type, title: wo.title } : {}),
        durationMin: Math.max(1, Math.round((Date.now() - wo.startedAt) / 60000)),
        rpe: Number(document.getElementById('rpe').value),
        note: document.getElementById('note').value.trim(),
        items: wo.results.filter((r) => r.sets.length),
      };
      store.addLog(wo.athlete, log);
      discardPending(); stopTimer(); keepAwake(false);
      wo.savedLog = log; wo.mode = 'saved'; render(); break;
    }
    case 'done': close(); break;
    case 'strava':
      exportForStrava(wo.savedLog).then((info) => { if (info && wo?.mode === 'saved') { wo.stravaInfo = info; render(); } });
      break;
  }
}
