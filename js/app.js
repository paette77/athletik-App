import { EXERCISES, byId, EQUIPMENT, CATEGORIES, DISCIPLINES, LEVELS, TESTS, PATTERNS, WEAK_SPOTS, SOURCES, EVIDENCE_LEVELS } from './data.js';
import { PHASES, PHASE_WINDOWS, buildWeek, estimateMinutes, isoWeek, parseDate, eqSet, weakSpots, weakMatches, slotAlternatives, blockLabel,
  buildQuick, quickDose, quickMinutes, actDose, QUICK_TYPES, QUICK_WHEN } from './plan.js';
import { mountAnim } from './anim.js';
import { lineChart, barChart } from './charts.js';
import { startWorkout, resumeWorkout, pendingWorkout, discardPending, plannedWeight, STEP_UP, fmtNum, parseNum, WEIGHTED } from './workout.js';
import * as store from './store.js';
import { exportForStrava, stravaHelpHtml } from './strava.js';
import { muscleMapHtml } from './musclemap.js';

const $ = (s, el = document) => el.querySelector(s);
const view = $('#view');
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
// Kleine Ansichts-Einstellungen (z. B. Kasten aufgeklappt), getrennt von den Athletendaten
const uiGet = (k) => { try { return localStorage.getItem('athletik.ui.' + k); } catch { return null; } };
const uiSet = (k, v) => { try { localStorage.setItem('athletik.ui.' + k, v); } catch { /* egal */ } };
// Evidenz einer Übung: Stufe als Punkte, kurze Einordnung, Quellen mit DOI-Link
const evidenceHtml = (e) => {
  const ev = e.evidence;
  if (!ev) return '';
  return `<div class="evidence"><p style="margin:0"><b>Evidenz:</b> <span class="ev-dots ev-${ev.g}" aria-hidden="true">${'●'.repeat(ev.g)}${'○'.repeat(3 - ev.g)}</span> ${EVIDENCE_LEVELS[ev.g]} – ${esc(ev.note)}</p>
    <ul class="small muted">${ev.src.map((k) => SOURCES[k]).filter(Boolean).map((s) => `<li>${esc(s.cite)} · <a href="https://doi.org/${esc(s.doi)}" target="_blank" rel="noopener">DOI ${esc(s.doi)}</a></li>`).join('')}</ul></div>`;
};
const fmtDate = (d, opts = { day: '2-digit', month: '2-digit', year: 'numeric' }) => new Date(d).toLocaleDateString('de-DE', opts);
const todayStr = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
const initials = (n) => n.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0].toUpperCase()).join('') || '?';
const DISTANCES = { sprint: 'Sprintdistanz', olympisch: 'Olympische Distanz', mittel: 'Mitteldistanz (70.3)', lang: 'Langdistanz' };

// Datensicherung: am iPhone über „Teilen“ (z. B. in Dateien/iCloud sichern), sonst als Download
async function exportData() {
  const name = `athletik-${todayStr()}.json`;
  const text = store.exportJson();
  try {
    const file = new File([text], name, { type: 'application/json' });
    if (navigator.canShare?.({ files: [file] })) {
      await navigator.share({ files: [file], title: 'AthletikApp-Sicherung' });
      store.markExported(); return true;
    }
  } catch (err) {
    if (err?.name === 'AbortError') return false; // Teilen abgebrochen
  }
  const url = URL.createObjectURL(new Blob([text], { type: 'application/json' }));
  const link = Object.assign(document.createElement('a'), { href: url, download: name });
  document.body.append(link); link.click(); link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  store.markExported(); return true;
}
const sinceText = (iso) => {
  const d = Math.floor((Date.now() - new Date(iso)) / 864e5);
  return d <= 0 ? 'heute' : d === 1 ? 'gestern' : `vor ${d} Tagen`;
};

// ---------------------------------------------------------------- Router
function route() {
  const [, tab = 'plan', sub] = (location.hash || '#/plan').split('/');
  const a = store.active();
  updateChrome(a, tab);
  if (!a && !(tab === 'athleten' && sub)) return renderWelcome();
  ({ plan: renderPlan, uebungen: renderLibrary, fortschritt: renderProgress, athleten: renderAthletes }[tab] || renderPlan)(a, sub);
  view.focus({ preventScroll: true });
  window.scrollTo(0, 0);
}

function updateChrome(a, tab) {
  document.querySelectorAll('.tabbar a').forEach((el) => el.classList.toggle('active', el.dataset.tab === tab));
  const chip = $('#athleteChip');
  chip.textContent = a ? a.name : 'Kein Athlet';
  chip.hidden = !a;
}

$('#athleteChip').onclick = () => { location.hash = '#/athleten'; };
window.addEventListener('hashchange', route);
// Beim Neuladen oben anfangen, damit Hinweise (unterbrochene Einheit, Sicherung) sichtbar sind
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';

// ---------------------------------------------------------------- Willkommen
function renderWelcome() {
  view.innerHTML = `<div class="card empty">
      <h1>Athletik für Triathleten</h1>
      <p class="muted">Kraft-, Stabi- und Mobility-Training, das sich nach deinem Rennkalender richtet – mit Workout-Begleiter am Handy und Athletik-Tests.</p>
      <a class="btn big" href="#/athleten/neu">Ersten Athleten anlegen</a>
    </div>
    <div class="card">
      <h2>Schon Daten gesichert?</h2>
      <p class="small muted">Sicherungsdatei (athletik-….json) aus „Dateien“ bzw. iCloud wählen – Athleten, Einheiten und Tests sind sofort wieder da.</p>
      <label class="btn secondary" style="cursor:pointer">Sicherung importieren<input type="file" id="welcomeImport" accept="application/json,.json" hidden></label>
    </div>
    <div class="card small muted">Tipp: Am iPhone in Safari „Teilen → Zum Home-Bildschirm" – dann startet die App wie eine normale App.</div>`;
  $('#welcomeImport').onchange = (e) => importFile(e.target, '#/plan');
}

// Sicherung (JSON) einlesen; danach optional zu einer Seite springen
async function importFile(input, goTo) {
  const file = input.files[0]; if (!file) return;
  try {
    const n = store.importJson(await file.text());
    alert(`${n} Athlet(en) importiert.`);
    if (goTo && location.hash !== goTo) location.hash = goTo; else route();
  } catch (err) { alert('Import fehlgeschlagen: ' + err.message); }
  input.value = '';
}

// ---------------------------------------------------------------- Übungsvorschau (Plan, Quick Session)
let openPrev = null; // Übung (Ref), deren Vorschau offen ist
const nameBtn = (ex, ref) => `<button type="button" class="ex-name" data-prev="${ref}" aria-expanded="${openPrev === ref}">${esc(ex.name)}</button>`;
function previewPanel(ex, ref) {
  if (openPrev !== ref) return '';
  const ev = ex.evidence;
  return `<li class="swap-panel ex-preview"><div>
    <div class="anim-box" data-ex="${ex.id}" aria-label="Animation: ${esc(ex.name)}"></div>
    <p class="small"><b>Ausführung:</b> ${esc(ex.cue)}</p>
    <p class="small"><b>Nutzen:</b> ${esc(ex.why)}</p>
    <p class="small muted" style="margin:0">${esc(EQUIPMENT[ex.eq])}${ex.perSide ? ' · pro Seite' : ''}${ev ? ` · Evidenz <span class="ev-dots ev-${ev.g}" aria-label="${EVIDENCE_LEVELS[ev.g]}">${'●'.repeat(ev.g)}${'○'.repeat(3 - ev.g)}</span>` : ''}
      · <a href="#/uebungen" data-libex="${ex.id}">In der Bibliothek</a></p>
  </div></li>`;
}
function bindPreview(rerender) {
  view.querySelectorAll('[data-prev]').forEach((b) => {
    b.onclick = () => { openPrev = openPrev === b.dataset.prev ? null : b.dataset.prev; rerender(); };
  });
  const box = view.querySelector('.ex-preview .anim-box');
  if (box) mountAnim(box, box.dataset.ex);
  view.querySelectorAll('[data-libex]').forEach((l) => { l.onclick = () => { lib.q = byId[l.dataset.libex].name; lib.cat = ''; lib.disc = ''; }; });
}

// ---------------------------------------------------------------- Gewicht von Hand (Plan, Quick Session)
let openWt = null; // Übung (Ref), deren Gewichtsfeld offen ist
// Knopf neben der Dosierung und – wenn offen – Eingabezeile darunter
function weightUi(a, it, ex, ref) {
  const pw = plannedWeight(a, it, ex);
  if (!pw) return { btn: '', panel: '' };
  const isOpen = openWt === ref;
  const label = pw.weight != null ? `${fmtNum(pw.weight)} kg` : '+ kg';
  const btn = `<button class="wt-btn${pw.manual ? ' manual' : ''}" data-wt="${ref}" aria-expanded="${isOpen}" aria-label="Gewicht für ${esc(ex.name)} eintragen" title="Gewicht eintragen">${label}</button>`;
  if (!isOpen) return { btn, panel: '' };
  const step = STEP_UP[ex.eq] || 1;
  const panel = `<li class="swap-panel wt-panel"><div>
    <p class="small muted" style="margin:0 0 6px">${ex.eq === 'stange' ? 'Zusatzgewicht' : 'Gewicht'} für <b>${esc(ex.name)}</b> beim nächsten Training. Danach schlägt die App wieder anhand deiner Sätze vor.</p>
    ${pw.prog?.text ? `<p class="small prog-hint" style="margin:0 0 8px">${pw.prog.text}</p>` : ''}
    <div class="row wt-edit">
      <div class="stepper"><button type="button" data-wtstep="${-step}" aria-label="weniger">−</button>
        <input id="wtInput" type="text" inputmode="decimal" enterkeyhint="done" autocomplete="off" value="${pw.weight != null ? fmtNum(pw.weight) : ''}" placeholder="kg" aria-label="Gewicht in kg">
        <button type="button" data-wtstep="${step}" aria-label="mehr">+</button></div>
      <button class="btn" data-wtsave="${ex.id}">Übernehmen</button>
    </div>
    ${pw.manual ? `<button class="btn ghost small" data-wtreset="${ex.id}" style="margin-top:6px">Vorschlag der App verwenden</button>` : ''}
  </div></li>`;
  return { btn, panel };
}
function bindWeight(a, rerender) {
  view.querySelectorAll('[data-wt]').forEach((b) => {
    b.onclick = () => { openWt = openWt === b.dataset.wt ? null : b.dataset.wt; rerender(); if (openWt) $('#wtInput')?.focus(); };
  });
  const inp = $('#wtInput');
  if (!inp) return;
  inp.onfocus = () => setTimeout(() => inp.setSelectionRange(0, inp.value.length), 0);
  inp.onkeydown = (ev) => { if (ev.key === 'Enter') $('[data-wtsave]')?.click(); };
  view.querySelectorAll('[data-wtstep]').forEach((b) => {
    b.onclick = () => { inp.value = fmtNum(Math.max(0, Math.round((parseNum(inp.value) + Number(b.dataset.wtstep)) * 10) / 10)); };
  });
  $('[data-wtsave]').onclick = (ev) => {
    a.weights ||= {};
    a.weights[ev.currentTarget.dataset.wtsave] = { kg: parseNum(inp.value), at: new Date().toISOString() };
    openWt = null; store.upsertAthlete(a); rerender();
  };
  $('[data-wtreset]')?.addEventListener('click', (ev) => {
    delete a.weights[ev.currentTarget.dataset.wtreset];
    openWt = null; store.upsertAthlete(a); rerender();
  });
}

// ---------------------------------------------------------------- Plan
function timeline(a, days) {
  if (days == null || days < 0) return '';
  const total = 168;
  const pos = Math.min(1, Math.max(0, (total - days) / total));
  const segs = PHASE_WINDOWS.map((w) => `<div style="width:${((w.from - w.to) / total) * 100}%;background:${PHASES[w.key].color}"></div>`).join('');
  const labels = PHASE_WINDOWS.map((w) => `<span style="width:${((w.from - w.to) / total) * 100}%">${PHASES[w.key].short}</span>`).join('');
  return `<div class="timeline-wrap"><div class="timeline">${segs}</div>
      <div class="timeline-marker" style="left:${pos * 100}%" title="Heute"></div></div>
    <div class="timeline-labels">${labels}</div>
    ${days > total ? `<p class="small muted" style="margin-top:6px">Die Phasen starten 24 Wochen vor dem Rennen, also in ${Math.ceil((days - total) / 7)} Wochen. Bis dahin: Grundlage.</p>` : ''}`;
}

function countdownText(a, days) {
  if (days == null) return '';
  const race = esc(a.raceName || 'Rennen');
  if (days < 0) return `${race} war vor ${-days} Tagen`;
  if (days === 0) return `Heute ist ${race} – viel Erfolg!`;
  const w = Math.floor(days / 7), d = days % 7;
  return `Noch ${w ? `${w} ${w === 1 ? 'Woche' : 'Wochen'}` : ''}${w && d ? ' und ' : ''}${d ? `${d} ${d === 1 ? 'Tag' : 'Tage'}` : ''} bis ${race}`;
}

function renderPlan(a, sub) {
  if (sub === 'quick') return renderQuick(a);
  const wk = buildWeek(a);
  const ph = PHASES[wk.phase.key];
  const weekLogs = a.logs.filter((l) => l.week === wk.week);
  const doneBy = Object.fromEntries(weekLogs.map((l) => [l.sessionKey, l]));
  const allDone = wk.sessions.every((s) => doneBy[s.key]);

  let taperNote = '';
  if (wk.phase.key === 'taper' && a.raceDate) {
    const last = parseDate(a.raceDate); last.setDate(last.getDate() - 6);
    taperNote = `<p class="small"><b>Letzte Krafteinheit bis ${fmtDate(last, { weekday: 'long', day: '2-digit', month: '2-digit' })}</b></p>`;
  }

  const weak = weakSpots(a);
  const weakKeys = weak.map((w) => w.key);
  const weakTag = (ex) => {
    const m = weakMatches(ex, weakKeys);
    return m.length ? `<span class="weak-tag">★ ${m.map((k) => esc(WEAK_SPOTS[k])).join(', ')}</span>` : '';
  };

  const eqNames = (list) => (list.length ? list.map((k) => EQ_SHORT[k] || EQUIPMENT[k]).join(', ') : 'nur Körpergewicht');
  const sessionsHtml = wk.sessions.map((s, idx) => {
    const done = doneBy[s.key];
    const setupOpen = openSetup === idx;
    return `<div class="card session ${done ? 'done' : ''}">
      <div class="session-head">
        <div class="row"><div class="session-letter">${esc(s.key)}</div>
          <div><h3 style="margin:0">Einheit ${esc(s.key)}</h3>
          <div class="small muted">ca. ${estimateMinutes(s)} min · ${s.items.length} Übungen</div></div></div>
        ${done ? `<span class="badge ok">✓ ${fmtDate(done.date, { weekday: 'short', day: '2-digit', month: '2-digit' })}</span>` : ''}
      </div>
      <details class="setup" data-setup="${idx}" ${setupOpen ? 'open' : ''}>
        <summary><span class="small">🏋 ${esc(eqNames(s.equipment))}${s.ownEquipment ? '' : ' <span class="muted">(Profil)</span>'}</span><span class="small link">Ausrüstung ändern</span></summary>
        <div class="setup-body">
          <div class="seg">
            <label><input type="radio" name="eqmode${idx}" value="profil" data-eqmode="${idx}" ${s.ownEquipment ? '' : 'checked'}>Wie im Profil</label>
            <label><input type="radio" name="eqmode${idx}" value="eigen" data-eqmode="${idx}" ${s.ownEquipment ? 'checked' : ''}>Eigene Ausrüstung</label>
          </div>
          ${s.ownEquipment ? `<div class="checks" style="margin-top:8px">${Object.entries(EQUIPMENT).filter(([k]) => k !== 'koerper').map(([k, v]) =>
            `<label><input type="checkbox" data-eq="${idx}" value="${k}" ${s.equipment.includes(k) ? 'checked' : ''}>${v}</label>`).join('')}</div>
            <p class="small muted" style="margin:6px 0 0">Studio schließt Kurzhanteln, Stange und Band mit ein. Die Übungen dieser Einheit werden sofort angepasst.</p>` : ''}
        </div>
      </details>
      <ul class="exlist">${s.items.map((it, j) => {
        const ex = byId[it.exId];
        const dose = it.time ? `${it.sets} × ${it.time} s` : `${it.sets} × ${it.reps}`;
        const head = it.part && it.part !== s.items[j - 1]?.part ? `<li class="part-head">${esc(blockLabel(it.part, s.items))}</li>` : '';
        const isOpen = openSwap === `${idx}:${j}`;
        const wt = weightUi(a, it, ex, `p${idx}:${j}`);
        const swapped = a.swaps?.[it.swapKey] === it.exId;
        let panel = '';
        if (isOpen) {
          const alts = slotAlternatives(it, a, s.equipment, s.items.map((x) => x.exId));
          panel = `<li class="swap-panel"><div>
            <p class="small muted" style="margin:0 0 6px">Statt <b>${esc(ex.name)}</b> – ${it.act ? 'andere Aktivierungsübung' : it.weakKey ? 'arbeitet an derselben Schwachstelle' : 'gleiches Bewegungsmuster'}. Gilt auch für die nächsten Wochen.</p>
            ${alts.length ? alts.map((x) => `<button class="swap-opt" data-swapto="${idx}:${j}" data-id="${x.id}"><b>${esc(x.name)}</b>${weakTag(x)}<span class="small muted">${esc(EQUIPMENT[x.eq])} · Stufe ${x.level}</span></button>`).join('')
              : '<p class="small muted" style="margin:0">Keine Alternative mit der Ausrüstung dieser Einheit. Tipp: oben „Ausrüstung ändern“.</p>'}
            ${swapped ? `<button class="btn ghost small" data-swapreset="${idx}:${j}">Zurück zum Vorschlag</button>` : ''}
          </div></li>`;
        }
        const prev = previewPanel(ex, `p${idx}:${j}`);
        return `${head}<li class="${isOpen || wt.panel || prev ? 'open' : ''}"><span>${nameBtn(ex, `p${idx}:${j}`)}${weakTag(ex)}</span>
          <span class="ex-right"><span class="dose">${dose}${ex.perSide ? ' /Seite' : ''}</span>${wt.btn}
          <button class="swap-btn" data-swap="${idx}:${j}" aria-expanded="${isOpen}" aria-label="${esc(ex.name)} austauschen" title="Austauschen">⇄</button></span></li>${prev}${wt.panel}${panel}`;
      }).join('')}</ul>
      ${done ? `<a class="mm-link" href="#/fortschritt/einheit/${esc(done.id)}">${muscleMapHtml(done.items, { compact: true })}<span class="small">Trainierte Muskeln ›</span></a>` : ''}
      <button class="btn block ${done ? 'secondary' : ''}" style="margin-top:12px" data-start="${idx}">${done ? 'Nochmal trainieren' : 'Einheit starten'}</button>
    </div>`;
  }).join('');

  const recent = a.logs.slice(-4).reverse();
  const paused = pendingWorkout();
  const resumeCard = paused && paused.athleteId === a.id ? `<div class="card notice" id="resumeCard">
      <p style="margin:0"><b>Unterbrochene Einheit:</b> ${esc(paused.title)} · ${paused.done} von ${paused.total} Sätzen · ${sinceText(new Date(paused.savedAt).toISOString())}</p>
      <div class="row wrap" style="margin-top:10px"><button class="btn" data-resume>Fortsetzen</button><button class="btn secondary" data-dropwo>Verwerfen</button></div>
    </div>` : '';
  const due = store.backupDue();
  const backupCard = due ? `<div class="card notice" id="backupCard">
      <p style="margin:0"><b>💾 Daten sichern:</b> ${due.never ? 'Deine Einheiten und Tests liegen nur auf diesem Gerät und wurden noch nie gesichert.' : `Letzte Sicherung ${sinceText(store.lastExport())}, seitdem ist Neues dazugekommen.`}</p>
      <div class="row wrap" style="margin-top:10px"><button class="btn" data-backup>Jetzt sichern</button><button class="btn ghost" data-snooze>Später</button></div>
    </div>` : '';

  view.innerHTML = `
    ${resumeCard}${backupCard}
    <details class="card fold" id="phaseCard" ${uiGet('phaseOpen') === '1' ? 'open' : ''}>
      <summary>
        <span class="fold-sum"><span class="phase-pill" style="--pc:${ph.color}">${esc(ph.short)}</span> <span class="badge">KW ${wk.week.slice(-2)}</span>
          <span class="fold-preview small muted">${wk.phase.days != null ? `${countdownText(a, wk.phase.days)}${a.raceDate ? ' · ' + fmtDate(a.raceDate) : ''}` : 'Kein Rennziel – Grundlage als Standard'}</span></span>
        <span class="small link" aria-hidden="true">▾</span>
      </summary>
      <p style="margin:10px 0 0"><b>${esc(ph.name)}</b></p>
      ${timeline(a, wk.phase.days)}
      <p style="margin-top:12px">${esc(ph.desc)}</p>
      <p class="small muted" style="margin:0"><b>Intensität:</b> ${esc(ph.intensity)}</p>
      ${wk.phase.note ? `<p class="small" style="margin:8px 0 0">${esc(wk.phase.note)} <a href="#/athleten/${a.id}">Rennziel eintragen</a></p>` : ''}
    </details>
    ${taperNote ? `<div class="card fold-note">${taperNote}</div>` : ''}

    ${weak.length ? `<details class="card fold" id="weakCard" ${uiGet('weakOpen') === '1' ? 'open' : ''}>
      <summary>
        <span class="fold-sum"><b>Deine Schwachstellen</b> <span class="badge weak-count">${weak.length}</span>
          <span class="fold-preview small muted">${weak.map((w) => esc(w.label)).join(' · ')}</span></span>
        <span class="small link" aria-hidden="true">▾</span>
      </summary>
      <div class="weak-chips">${weak.map((w) => `<span class="weak-tag">★ ${esc(w.label)}</span>`).join('')}</div>
      ${weak.some((w) => w.sources.some((s) => s !== 'Profil')) ? `<ul class="weak-tests small muted">${weak.flatMap((w) => w.sources.filter((s) => s !== 'Profil')).map((s) => `<li>${esc(s)}</li>`).join('')}</ul>` : ''}
      <p class="small muted" style="margin:8px 0 0">Übungen mit ★ arbeiten gezielt daran; jede Einheit enthält mindestens eine davon. Bei akuten Schmerzen erst ärztlich abklären und nur schmerzfrei trainieren. <a href="#/athleten/${a.id}">Ändern</a></p>
    </details>` : `<p class="small muted">Tipp: Trag im <a href="#/athleten/${a.id}">Profil</a> deine Schwachstellen ein oder mach die <a href="#/fortschritt">Athletik-Tests</a> – dann bekommt jede Einheit gezielte Übungen dafür.</p>`}

    <a class="card quick-card" href="#/plan/quick">
      <span class="quick-icon" aria-hidden="true">⚡</span>
      <span><b>Quick Session</b><br><span class="small muted">Kurz dehnen, mobilisieren, Kraft oder Studio – nach dem Training oder einfach so, 5–90 min.</span></span>
      <span class="quick-go" aria-hidden="true">›</span>
    </a>

    <div class="section-title">Diese Woche · ${wk.sessions.length} ${wk.sessions.length === 1 ? 'Einheit' : 'Einheiten'}${allDone ? ' · alles erledigt 🎉' : ''}</div>
    ${sessionsHtml}

    <div class="card small">
      <h3>So passt Athletik in die Triathlon-Woche</h3>
      <p>• Kraft an <b>harten Tagen</b> machen – direkt nach der Ausdauereinheit oder mit mindestens 6 Stunden Abstand. So bleiben lockere Tage wirklich locker.</p>
      <p>• Nicht am Tag vor einer Schlüsseleinheit (langer Lauf, harte Intervalle).</p>
      <p>• 5–10 Minuten aufwärmen (locker radeln oder laufen, dann Mobility).</p>
      <p style="margin:0">• <b>Schmerz ist kein Trainingsreiz:</b> Übung abbrechen oder tauschen. Bei anhaltenden Beschwerden Arzt oder Physio fragen.</p>
    </div>

    ${recent.length ? `<div class="section-title">Zuletzt trainiert</div>
      <div class="card"><ul class="exlist">${recent.map((l) => `<li><a class="log-link" href="#/fortschritt/einheit/${esc(l.id)}">${fmtDate(l.date, { weekday: 'short', day: '2-digit', month: '2-digit' })} · ${esc(l.title || `Einheit ${l.sessionKey}`)} <span class="muted small">(${esc(l.phaseName || '')})</span></a>
        <span class="ex-right"><span class="dose">${l.items.reduce((n, i) => n + i.sets.length, 0)} Sätze · RPE ${l.rpe}</span>
        <button class="wt-btn" data-strava="${esc(l.id)}" title="Für Strava exportieren" aria-label="Einheit vom ${fmtDate(l.date)} für Strava exportieren">Strava</button></span></li>
        ${stravaInfo?.logId === l.id ? `<li class="swap-panel">${stravaHelpHtml(stravaInfo, esc)}</li>` : ''}`).join('')}</ul></div>` : ''}
  `;

  view.querySelectorAll('[data-start]').forEach((b) => {
    b.onclick = () => {
      if (paused && paused.done && !confirm('Die unterbrochene Einheit wird damit verworfen. Neue Einheit starten?')) return;
      startWorkout(a, wk.sessions[Number(b.dataset.start)], route);
    };
  });
  $('[data-resume]')?.addEventListener('click', () => { if (!resumeWorkout(a, route)) route(); });
  $('[data-dropwo]')?.addEventListener('click', () => {
    if (!paused.done || confirm('Unterbrochene Einheit verwerfen? Die erfassten Sätze gehen verloren.')) { discardPending(); route(); }
  });
  $('[data-backup]')?.addEventListener('click', async () => { if (await exportData()) route(); });
  $('[data-snooze]')?.addEventListener('click', () => { store.snoozeBackup(7); route(); });
  view.querySelectorAll('[data-strava]').forEach((b) => {
    b.onclick = async () => {
      const log = a.logs.find((l) => l.id === b.dataset.strava);
      const info = log && await exportForStrava(log);
      if (info) { stravaInfo = { ...info, logId: log.id }; renderPlan(a); }
    };
  });

  // Übungen austauschen
  const slotOf = (ref) => { const [i, j] = ref.split(':').map(Number); return wk.sessions[i].items[j]; };
  view.querySelectorAll('[data-swap]').forEach((b) => {
    b.onclick = () => { openSwap = openSwap === b.dataset.swap ? null : b.dataset.swap; openWt = null; openPrev = null; renderPlan(a); };
  });
  bindWeight(a, () => { openSwap = null; openPrev = null; renderPlan(a); });
  bindPreview(() => { openSwap = null; openWt = null; renderPlan(a); });
  // Schwachstellen-Kasten: auf- oder zugeklappt merken (nur dieses Gerät)
  $('#weakCard')?.addEventListener('toggle', (ev) => uiSet('weakOpen', ev.target.open ? '1' : '0'));
  $('#phaseCard')?.addEventListener('toggle', (ev) => uiSet('phaseOpen', ev.target.open ? '1' : '0'));
  view.querySelectorAll('[data-swapto]').forEach((b) => {
    b.onclick = () => {
      a.swaps ||= {};
      a.swaps[slotOf(b.dataset.swapto).swapKey] = b.dataset.id;
      openSwap = null; store.upsertAthlete(a); renderPlan(a);
    };
  });
  view.querySelectorAll('[data-swapreset]').forEach((b) => {
    b.onclick = () => {
      delete a.swaps[slotOf(b.dataset.swapreset).swapKey];
      openSwap = null; store.upsertAthlete(a); renderPlan(a);
    };
  });

  // Ausrüstung je Einheit
  const setup = (i) => {
    a.sessionSetup ||= [];
    a.sessionSetup[i] ||= {};
    return a.sessionSetup[i];
  };
  const apply = (i) => { openSetup = i; store.upsertAthlete(a); renderPlan(a); };
  view.querySelectorAll('details.setup').forEach((d) => {
    d.ontoggle = () => { const i = Number(d.dataset.setup); if (d.open) openSetup = i; else if (openSetup === i) openSetup = null; };
  });
  view.querySelectorAll('[data-eqmode]').forEach((r) => {
    r.onchange = () => {
      const i = Number(r.dataset.eqmode);
      // Beim Umschalten auf "eigene" mit der Profil-Ausrüstung starten
      setup(i).equipment = r.value === 'eigen' ? [...(a.equipment || [])] : null;
      apply(i);
    };
  });
  view.querySelectorAll('[data-eq]').forEach((c) => {
    c.onchange = () => {
      const i = Number(c.dataset.eq);
      setup(i).equipment = [...view.querySelectorAll(`[data-eq="${i}"]:checked`)].map((x) => x.value);
      apply(i);
    };
  });
}
let openSetup = null;
let stravaInfo = null; // Anleitung nach dem Strava-Export (Zuletzt trainiert)
let openSwap = null; // "Einheit:Übung", deren Tauschliste offen ist
const EQ_SHORT = { band: 'Band', kh: 'Kurzhanteln', stange: 'Klimmzugstange', gym: 'Studio' };

// ---------------------------------------------------------------- Quick Session
let quick = null; // { athleteId, session, openSwap }

function renderQuick(a) {
  const prefs = { type: 'dehnen', when: 'frei', minutes: 10, ...(a.quickPrefs || {}) };
  // Jeden Tag eine etwas andere Auswahl, „Andere Übungen“ mischt neu
  if (!quick || quick.athleteId !== a.id) quick = { athleteId: a.id, session: buildQuick(a, { ...prefs, seed: Math.floor(Date.now() / 864e5) }), openSwap: null };
  const s = quick.session, o = s.quick;
  const seg = (name, map, val) => `<div class="seg">${Object.entries(map).map(([k, v]) =>
    `<label><input type="radio" name="${name}" value="${k}" ${String(val) === String(k) ? 'checked' : ''}>${v}</label>`).join('')}</div>`;
  const multiPart = new Set(s.items.map((it) => it.part)).size > 1;
  const weakKeys = weakSpots(a).map((w) => w.key);
  const eqList = a.equipment?.length ? a.equipment.map((k) => EQ_SHORT[k] || EQUIPMENT[k]).join(', ') : 'nur Körpergewicht';

  const list = s.items.map((it, j) => {
    const ex = byId[it.exId];
    const amount = it.time ? `${it.time} s` : `${it.reps}`;
    const dose = `${it.sets > 1 ? `${it.sets} × ` : ''}${amount}${ex.perSide ? ' /Seite' : ''}`;
    const head = multiPart && it.part !== s.items[j - 1]?.part ? `<li class="part-head">${esc(blockLabel(it.part, s.items))}</li>` : '';
    const m = weakMatches(ex, weakKeys);
    const tag = m.length ? `<span class="weak-tag">★ ${m.map((k) => esc(WEAK_SPOTS[k])).join(', ')}</span>` : '';
    const isOpen = quick.openSwap === j;
    const wt = weightUi(a, it, ex, `q${j}`);
    let panel = '';
    if (isOpen) {
      const alts = slotAlternatives(it, a, s.equipment || a.equipment, s.items.map((x) => x.exId));
      panel = `<li class="swap-panel"><div>
        <p class="small muted" style="margin:0 0 6px">Statt <b>${esc(ex.name)}</b> – ${it.act ? 'andere Aktivierungsübung' : it.anyMob ? 'andere Mobility- und Dehnübungen' : 'gleiches Bewegungsmuster'}.</p>
        ${alts.length ? alts.map((x) => `<button class="swap-opt" data-qswapto="${j}" data-id="${x.id}"><b>${esc(x.name)}</b><span class="small muted">${esc(EQUIPMENT[x.eq])}${x.cat === 'mobility' ? ` · ${esc(PATTERNS[x.pattern])}` : ` · Stufe ${x.level}`}</span></button>`).join('')
          : '<p class="small muted" style="margin:0">Keine Alternative mit deiner Ausrüstung.</p>'}
      </div></li>`;
    }
    const prev = previewPanel(ex, `q${j}`);
    return `${head}<li class="${isOpen || wt.panel || prev ? 'open' : ''}"><span>${nameBtn(ex, `q${j}`)}${tag}</span>
      <span class="ex-right"><span class="dose">${dose}</span>${wt.btn}
      <button class="swap-btn" data-qswap="${j}" aria-expanded="${isOpen}" aria-label="${esc(ex.name)} austauschen" title="Austauschen">⇄</button></span></li>${prev}${wt.panel}${panel}`;
  }).join('');

  view.innerHTML = `
    <p class="small" style="margin:0 0 6px"><a href="#/plan">‹ Zurück zum Plan</a></p>
    <h1>⚡ Quick Session</h1>
    <div class="card">
      <div class="field"><span class="small muted" style="font-weight:600">Was möchtest du machen?</span>${seg('qtype', Object.fromEntries(Object.entries(QUICK_TYPES).map(([k, v]) => [k, v.label])), o.type)}</div>
      <div class="field" style="margin-top:12px"><span class="small muted" style="font-weight:600">Wann?</span>${seg('qwhen', QUICK_WHEN, o.when)}</div>
      <div class="field" style="margin-top:12px"><span class="small muted" style="font-weight:600">Dauer</span>${seg('qmin', Object.fromEntries(quickMinutes(o.type).map((m) => [m, `${m} min`])), o.minutes)}</div>
    </div>

    <div class="card session">
      <div class="session-head">
        <div class="row"><div class="session-letter">⚡</div>
          <div><h3 style="margin:0">${esc(s.title)}</h3>
          <div class="small muted">ca. ${estimateMinutes(s)} min · ${s.items.length} Übungen${{ lauf: ' · nach dem Laufen', rad: ' · nach dem Radfahren', schwimmen: ' · nach dem Schwimmen' }[o.when] || ''}</div></div></div>
      </div>
      <p class="small muted" style="margin:8px 0 0">${esc(QUICK_TYPES[o.type].tip)}${o.type === 'studio' ? ' · 🏋 Studio' : (o.type === 'kraft' || o.type === 'rumpf') ? ` · 🏋 ${esc(eqList)}` : ''}</p>
      ${s.items.length ? `<ul class="exlist">${list}</ul>` : '<p class="muted">Mit deiner Ausrüstung passt hier leider keine Übung. Ergänze sie im Profil.</p>'}
      <div class="row wrap" style="margin-top:12px">
        <button class="btn block" data-qstart ${s.items.length ? '' : 'disabled'}>Quick Session starten</button>
        <button class="btn block secondary" data-qreroll>Andere Übungen</button>
      </div>
    </div>
    <p class="small muted">Die Quick Session zählt nicht zu deinen geplanten Einheiten der Woche, wird aber im Verlauf gespeichert.</p>`;

  const rebuild = (seed = o.seed) => { quick.session = buildQuick(a, { ...a.quickPrefs, seed }); quick.openSwap = null; renderQuick(a); };
  view.querySelectorAll('input[name^="q"]').forEach((r) => {
    r.onchange = () => {
      const key = { qtype: 'type', qwhen: 'when', qmin: 'minutes' }[r.name];
      a.quickPrefs = { ...prefs, [key]: key === 'minutes' ? Number(r.value) : r.value };
      // Dauer passend zur Art: Studio 30–90 min, sonst 5–20 min
      if (key === 'type' && !quickMinutes(r.value).includes(a.quickPrefs.minutes)) a.quickPrefs.minutes = r.value === 'studio' ? 60 : 10;
      store.upsertAthlete(a);
      rebuild();
    };
  });
  view.querySelector('[data-qreroll]').onclick = () => { a.quickPrefs = prefs; rebuild(o.seed + 1); };
  view.querySelectorAll('[data-qswap]').forEach((b) => {
    b.onclick = () => { const j = Number(b.dataset.qswap); quick.openSwap = quick.openSwap === j ? null : j; openWt = null; openPrev = null; renderQuick(a); };
  });
  bindWeight(a, () => { quick.openSwap = null; openPrev = null; renderQuick(a); });
  bindPreview(() => { quick.openSwap = null; openWt = null; renderQuick(a); });
  view.querySelectorAll('[data-qswapto]').forEach((b) => {
    b.onclick = () => {
      const j = Number(b.dataset.qswapto), ex = byId[b.dataset.id], it = s.items[j];
      s.items[j] = { ...it, anyMob: ex.cat === 'mobility', exId: ex.id, ...(it.act ? actDose(ex) : { ...quickDose(ex, o.type, s.phaseKey, a), sets: it.sets }) };
      quick.openSwap = null; renderQuick(a);
    };
  });
  view.querySelector('[data-qstart]').onclick = () => {
    const before = a.logs.length;
    startWorkout(a, s, () => {
      // Gespeichert → zurück zum Plan (dort unter „Zuletzt trainiert“), sonst hier bleiben
      if (a.logs.length > before) { quick = null; location.hash = '#/plan'; } else route();
    });
  };
}

// ---------------------------------------------------------------- Übungen
const lib = { cat: '', disc: '', q: '', onlyAvail: false, onlyWeak: false };

function renderLibrary(a) {
  const chips = (group, opts, labelAll) => `<div class="filters" role="group">
    <button data-f="${group}" data-v="" aria-pressed="${!lib[group]}">${labelAll}</button>
    ${Object.entries(opts).map(([k, v]) => `<button data-f="${group}" data-v="${k}" aria-pressed="${lib[group] === k}">${v}</button>`).join('')}</div>`;
  view.innerHTML = `
    <h1>Übungen</h1>
    <input class="search" type="search" id="q" placeholder="Übung suchen …" value="${esc(lib.q)}" aria-label="Übung suchen">
    ${chips('cat', CATEGORIES, 'Alle')}
    ${chips('disc', DISCIPLINES, 'Alle Disziplinen')}
    <div class="row wrap small" style="margin:4px 0 12px;gap:6px 16px">
      <label class="row"><input type="checkbox" id="onlyAvail" ${lib.onlyAvail ? 'checked' : ''}> Nur mit meiner Ausrüstung</label>
      <label class="row"><input type="checkbox" id="onlyWeak" ${lib.onlyWeak ? 'checked' : ''}> ★ Nur für meine Schwachstellen</label>
    </div>
    <div id="exList"></div>`;
  const weakKeys = weakSpots(a).map((w) => w.key);
  const list = () => {
    // Profil plus alles, was bei einzelnen Einheiten eingestellt ist (z. B. montags Studio)
    const eq = eqSet([...(a.equipment || []), ...(a.sessionSetup || []).flatMap((s) => s?.equipment || [])]);
    const q = lib.q.trim().toLowerCase();
    const items = EXERCISES.filter((e) => (!lib.cat || e.cat === lib.cat) && (!lib.disc || e.focus.includes(lib.disc))
      && (!q || (e.name + ' ' + e.cue + ' ' + e.why).toLowerCase().includes(q)) && (!lib.onlyAvail || eq.has(e.eq))
      && (!lib.onlyWeak || weakMatches(e, weakKeys).length));
    const none = lib.onlyWeak && !weakKeys.length
      ? `<p class="muted">Noch keine Schwachstellen hinterlegt. Trag sie im <a href="#/athleten/${a.id}">Profil</a> ein oder mach die Athletik-Tests.</p>`
      : '<p class="muted">Keine passende Übung.</p>';
    $('#exList').innerHTML = items.length ? `<p class="small muted">${items.length} Übungen</p>` + items.map((e) => {
      const avail = eq.has(e.eq);
      const mine = weakMatches(e, weakKeys);
      return `<details class="ex ${avail ? '' : 'unavailable'}" data-ex="${e.id}"><summary>
          <span><span class="name"><b>${esc(e.name)}</b></span><br><span class="small muted">${CATEGORIES[e.cat]} · ${PATTERNS[e.pattern]} · Stufe ${e.level}</span>
          ${mine.length ? `<br><span class="weak-tag" style="margin:0">★ ${mine.map((k) => esc(WEAK_SPOTS[k])).join(', ')}</span>` : ''}</span>
          <span class="row" style="gap:4px;flex-wrap:wrap;justify-content:flex-end">${e.focus.map((f) => `<span class="badge d-${f}">${DISCIPLINES[f]}</span>`).join('')}</span>
        </summary><div class="body">
          <div class="anim-box" aria-label="Animation: ${esc(e.name)}"></div>
          <p><b>Ausführung:</b> ${esc(e.cue)}</p>
          <p><b>Nutzen:</b> ${esc(e.why)}</p>
          ${evidenceHtml(e)}
          ${e.targets.length ? `<p><b>Hilft bei:</b> ${e.targets.map((k) => mine.includes(k) ? `<b class="weak-inline">★ ${esc(WEAK_SPOTS[k])}</b>` : esc(WEAK_SPOTS[k])).join(', ')}</p>` : ''}
          <p class="small muted" style="margin:0">${esc(EQUIPMENT[e.eq])} · ${e.type === 'time' ? 'auf Zeit' : 'Wiederholungen'}${e.perSide ? ' · pro Seite' : ''}
          ${avail ? '' : ' · <span style="color:var(--warn)">Ausrüstung fehlt im Profil</span>'}</p>
        </div></details>`;
    }).join('') : none;
    // Animation erst beim Aufklappen starten
    $('#exList').querySelectorAll('details[data-ex]').forEach((d) => {
      d.addEventListener('toggle', () => {
        const box = d.querySelector('.anim-box');
        if (d.open && !box.firstChild) mountAnim(box, d.dataset.ex);
        else if (!d.open) box.replaceChildren();
      });
    });
  };
  list();
  $('#q').oninput = (e) => { lib.q = e.target.value; list(); };
  $('#onlyAvail').onchange = (e) => { lib.onlyAvail = e.target.checked; list(); };
  $('#onlyWeak').onchange = (e) => { lib.onlyWeak = e.target.checked; list(); };
  view.querySelectorAll('[data-f]').forEach((b) => {
    b.onclick = () => {
      lib[b.dataset.f] = b.dataset.v;
      view.querySelectorAll(`[data-f="${b.dataset.f}"]`).forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      list();
    };
  });
}

// ---------------------------------------------------------------- Fortschritt
let progressEx = null;

function renderProgress(a, sub) {
  if (sub === 'einheit') return renderLogEdit(a, location.hash.split('/')[3]);
  const now = new Date();
  const weeks = [];
  for (let k = 11; k >= 0; k--) { const d = new Date(now); d.setDate(d.getDate() - k * 7); weeks.push(isoWeek(d)); }
  // Quick Sessions zählen nicht zu den geplanten Einheiten
  const perWeek = weeks.map((w) => ({ label: w.slice(-2), value: a.logs.filter((l) => l.week === w && !l.quick).length }));
  const quickCount = a.logs.filter((l) => l.quick).length;
  const cutoff = Date.now() - 28 * 864e5;
  const recent = a.logs.filter((l) => +new Date(l.date) >= cutoff);
  const avgRpe = recent.length ? (recent.reduce((s, l) => s + l.rpe, 0) / recent.length).toFixed(1) : '–';

  // Kraftwerte je Übung (nur Übungen mit Gewicht)
  const strength = {};
  for (const l of a.logs) for (const it of l.items) {
    const w = Math.max(0, ...it.sets.map((s) => s.weight || 0));
    if (!w) continue;
    (strength[it.exId] ||= []).push({ x: new Date(l.date), y: w });
  }
  const strengthIds = Object.keys(strength).sort((x, y) => strength[y].length - strength[x].length);
  if (!strengthIds.includes(progressEx)) progressEx = strengthIds[0] || null;

  const testsHtml = TESTS.map((t) => {
    const entries = a.tests.filter((e) => e.testId === t.id).sort((x, y) => x.date.localeCompare(y.date));
    const last = entries.at(-1);
    const badge = last ? `<span class="badge ${last.value >= t.ref ? 'ok' : 'warn'}">${last.value} ${t.unit}</span>` : '<span class="badge">noch kein Wert</span>';
    return `<details class="ex"><summary><span><b>${esc(t.name)}</b><br><span class="small muted">Richtwert ≥ ${t.ref} ${t.unit}</span></span>${badge}</summary>
      <div class="body">
        <p class="small">${esc(t.how)}</p>
        ${last && last.value < t.ref ? `<p class="small weak-inline">★ Unter dem Richtwert – wird als Schwachstelle gewertet: ${t.weak.map((k) => esc(WEAK_SPOTS[k])).join(', ')}. Dein Plan enthält dafür gezielte Übungen.</p>` : ''}
        ${entries.length > 1 ? lineChart(entries.map((e) => ({ x: parseDate(e.date), y: e.value })), { unit: t.unit, ref: t.ref }) : ''}
        <form class="row wrap" data-test="${t.id}" style="margin-top:10px">
          <input type="number" name="value" inputmode="decimal" step="any" min="0" placeholder="${t.unit}" required style="flex:1;min-width:90px">
          <input type="date" name="date" value="${todayStr()}" required style="flex:1;min-width:140px">
          <button class="btn" type="submit">Eintragen</button>
        </form>
        ${entries.length ? `<ul class="exlist small" style="margin-top:10px">${entries.slice(-5).reverse().map((e) => `<li><span>${fmtDate(e.date)}</span><span class="row"><b>${e.value} ${t.unit}</b><button class="btn ghost" data-del-test="${e.id}" aria-label="Eintrag löschen">✕</button></span></li>`).join('')}</ul>` : ''}
      </div></details>`;
  }).join('');

  view.innerHTML = `
    <h1>Fortschritt</h1>
    <div class="kpis">
      <div class="kpi"><b>${a.logs.length}</b><span>Einheiten gesamt</span></div>
      <div class="kpi"><b>${perWeek.at(-1).value}/${a.sessionsPerWeek}</b><span>diese Woche</span></div>
      <div class="kpi"><b>${avgRpe}</b><span>Ø Anstrengung (4 Wo.)</span></div>
    </div>
    <div class="card"><h3>Einheiten pro Woche</h3>${barChart(perWeek, { target: a.sessionsPerWeek })}
      <p class="small muted" style="margin:6px 0 0">Beschriftung = Kalenderwoche. Regelmäßigkeit zählt mehr als einzelne harte Einheiten.${quickCount ? ` Dazu ${quickCount} Quick ${quickCount === 1 ? 'Session' : 'Sessions'} (nicht im Diagramm).` : ''}</p></div>

    ${a.logs.length ? `<div class="section-title">Deine Einheiten</div>
    <div class="card"><ul class="exlist">${a.logs.slice().reverse().slice(0, showAllLogs ? undefined : 8).map((l) => `<li><a class="log-link" href="#/fortschritt/einheit/${esc(l.id)}">${fmtDate(l.date, { weekday: 'short', day: '2-digit', month: '2-digit', year: '2-digit' })} · ${esc(l.title || `Einheit ${l.sessionKey}`)}</a>
      <span class="dose">${l.items.reduce((n, i) => n + i.sets.length, 0)} Sätze · RPE ${l.rpe} ›</span></li>`).join('')}</ul>
      ${a.logs.length > 8 && !showAllLogs ? `<button class="btn ghost" data-alllogs>Alle ${a.logs.length} anzeigen</button>` : ''}
      <p class="small muted" style="margin:6px 0 0">Antippen zum Bearbeiten, Löschen oder Exportieren für Strava.</p></div>` : ''}

    <div class="section-title">Athletik-Tests</div>
    <p class="small muted">Alle 4–6 Wochen wiederholen, am besten ausgeruht. Richtwerte sind grobe Orientierung für Ausdauersportler, keine Norm.</p>
    ${testsHtml}

    <div class="section-title">Kraftwerte</div>
    <div class="card">${strengthIds.length ? `
      <label class="field"><span>Übung</span><select id="exSel">${strengthIds.map((id) => `<option value="${id}" ${id === progressEx ? 'selected' : ''}>${esc(byId[id].name)}</option>`).join('')}</select></label>
      ${lineChart(strength[progressEx], { unit: 'kg' })}
      <p class="small muted" style="margin:6px 0 0">Höchstes Gewicht pro Einheit. Bestwert: <b>${Math.max(...strength[progressEx].map((p) => p.y))} kg</b></p>`
      : '<p class="muted small" style="margin:0">Sobald du Übungen mit Gewicht trainierst, erscheinen hier deine Kraftwerte.</p>'}</div>
  `;

  view.querySelectorAll('form[data-test]').forEach((f) => {
    f.onsubmit = (e) => {
      e.preventDefault();
      const fd = new FormData(f);
      store.addTest(a, { id: store.newId(), testId: f.dataset.test, value: Number(fd.get('value')), date: fd.get('date') });
      renderProgress(a);
      view.querySelectorAll('details.ex')[TESTS.findIndex((t) => t.id === f.dataset.test)]?.setAttribute('open', '');
    };
  });
  view.querySelectorAll('[data-del-test]').forEach((b) => {
    b.onclick = () => {
      const idx = TESTS.findIndex((t) => t.id === a.tests.find((x) => x.id === b.dataset.delTest)?.testId);
      store.removeTest(a, b.dataset.delTest); renderProgress(a);
      view.querySelectorAll('details.ex')[idx]?.setAttribute('open', '');
    };
  });
  const sel = $('#exSel'); if (sel) sel.onchange = () => { progressEx = sel.value; renderProgress(a); };
  $('[data-alllogs]')?.addEventListener('click', () => { showAllLogs = true; renderProgress(a); });
}
let showAllLogs = false;

// ---------------------------------------------------------------- Einheit bearbeiten
let logDraft = null; // Arbeitskopie, bis „Speichern“ gedrückt wird
const pad2 = (n) => String(n).padStart(2, '0');
const localDate = (iso) => { const d = new Date(iso); return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`; };

function renderLogEdit(a, id) {
  const orig = a.logs.find((l) => l.id === id);
  if (!orig) { view.innerHTML = `<p class="small"><a href="#/fortschritt">‹ Zurück</a></p><div class="card muted">Diese Einheit gibt es nicht mehr.</div>`; return; }
  if (logDraft?.id !== id) logDraft = structuredClone(orig);
  const l = logDraft;
  const field = (i, k, key, val, label) => `<input class="set-in" type="text" inputmode="decimal" autocomplete="off" data-i="${i}" data-k="${k}" data-key="${key}" value="${fmtNum(val ?? 0)}" aria-label="${label}">`;
  const items = l.items.map((it, i) => {
    const ex = byId[it.exId];
    const isTime = it.sets.some((s) => s.time != null);
    const hasW = !isTime && (WEIGHTED.has(ex?.eq) || it.sets.some((s) => s.weight));
    return `<div class="log-item"><b>${esc(ex?.name || it.exId)}</b>
      ${it.sets.length ? `<div class="set-rows">${it.sets.map((s, k) => `<div class="set-row"><span class="small muted">Satz ${k + 1}</span>
        ${isTime ? `${field(i, k, 'time', s.time, 'Sekunden')}<span class="small muted">s</span>`
          : `${field(i, k, 'reps', s.reps, 'Wiederholungen')}<span class="small muted">Wdh.</span>${hasW ? `${field(i, k, 'weight', s.weight, 'Gewicht')}<span class="small muted">kg</span>` : ''}`}
        <button class="btn ghost" data-delset="${i}:${k}" aria-label="Satz ${k + 1} löschen">✕</button></div>`).join('')}</div>`
        : '<p class="small muted" style="margin:4px 0 0">Keine Sätze – die Übung wird beim Speichern entfernt.</p>'}
    </div>`;
  }).join('');
  view.innerHTML = `
    <p class="small" style="margin:0 0 6px"><a href="#/fortschritt">‹ Zurück</a></p>
    <h1>${esc(l.title || `Einheit ${l.sessionKey}`)}</h1>
    ${muscleMapHtml(l.items) ? `<div class="card">${muscleMapHtml(l.items)}</div>` : ''}
    <div class="card">
      <div class="row wrap" style="gap:12px">
        <label class="field" style="flex:1;min-width:140px"><span>Datum</span><input type="date" id="logDate" value="${localDate(l.date)}"></label>
        <label class="field" style="flex:1;min-width:110px"><span>Dauer (min)</span><input type="text" inputmode="numeric" id="logMin" value="${l.durationMin ?? ''}"></label>
      </div>
      <label class="field" style="margin-top:10px"><span>Anstrengung (1–10) <b id="logRpeVal">${l.rpe}</b></span><input type="range" id="logRpe" min="1" max="10" value="${l.rpe}"></label>
      <label class="field" style="margin-top:10px"><span>Notiz</span><textarea id="logNote">${esc(l.note || '')}</textarea></label>
    </div>
    <div class="section-title">Übungen und Sätze</div>
    <div class="card">${items}</div>
    ${stravaInfo?.logId === l.id ? `<div class="card">${stravaHelpHtml(stravaInfo, esc)}</div>` : ''}
    <div class="row wrap" style="margin-top:4px">
      <button class="btn block" data-logsave>Änderungen speichern</button>
      <button class="btn block secondary" data-logstrava>Für Strava exportieren</button>
      <button class="btn block danger" data-logdel>Einheit löschen</button>
    </div>`;

  // Eingaben gleich in die Arbeitskopie übernehmen
  view.querySelectorAll('.set-in').forEach((inp) => {
    inp.onfocus = () => setTimeout(() => inp.setSelectionRange(0, inp.value.length), 0);
    inp.oninput = () => { l.items[inp.dataset.i].sets[inp.dataset.k][inp.dataset.key] = parseNum(inp.value); };
  });
  $('#logDate').onchange = (e) => {
    if (!e.target.value) return;
    const [y, m, d] = e.target.value.split('-').map(Number);
    const dt = new Date(l.date); dt.setFullYear(y, m - 1, d);
    l.date = dt.toISOString(); l.week = isoWeek(dt);
  };
  $('#logMin').oninput = (e) => { const n = Math.round(parseNum(e.target.value)); if (n > 0) l.durationMin = n; };
  $('#logRpe').oninput = (e) => { l.rpe = Number(e.target.value); $('#logRpeVal').textContent = e.target.value; };
  $('#logNote').oninput = (e) => { l.note = e.target.value; };
  view.querySelectorAll('[data-delset]').forEach((b) => {
    b.onclick = () => { const [i, k] = b.dataset.delset.split(':').map(Number); l.items[i].sets.splice(k, 1); renderLogEdit(a, id); };
  });
  const clean = () => ({ ...l, note: (l.note || '').trim(), items: l.items.filter((it) => it.sets.length) });
  $('[data-logsave]').onclick = () => {
    const c = clean();
    if (!c.items.length && !confirm('Die Einheit hat keine Sätze mehr. Ganz löschen?')) return;
    if (!c.items.length) store.removeLog(a, id); else store.updateLog(a, c);
    logDraft = null; location.hash = '#/fortschritt';
  };
  $('[data-logstrava]').onclick = async () => {
    const info = await exportForStrava(clean());
    if (info) { stravaInfo = { ...info, logId: id }; renderLogEdit(a, id); }
  };
  $('[data-logdel]').onclick = () => {
    if (!confirm(`Einheit vom ${fmtDate(l.date)} wirklich löschen? Das lässt sich nicht rückgängig machen.`)) return;
    store.removeLog(a, id); logDraft = null; location.hash = '#/fortschritt';
  };
}

// ---------------------------------------------------------------- Athleten
function renderAthletes(a, sub) {
  if (sub) return renderAthleteForm(sub === 'neu' ? store.blankAthlete() : store.athletes().find((x) => x.id === sub), sub === 'neu');
  const list = store.athletes();
  view.innerHTML = `
    <div class="spread"><h1>Athleten</h1><a class="btn" href="#/athleten/neu">+ Neu</a></div>
    <p class="small muted">Tippe auf einen Athleten, um seinen Plan zu öffnen.</p>
    ${list.map((x) => {
      const ph = PHASES[buildWeek(x).phase.key];
      return `<div class="card athlete ${x.id === a?.id ? 'current' : ''}" data-pick="${x.id}" role="button" tabindex="0" style="cursor:pointer">
        <div class="avatar">${esc(initials(x.name))}</div>
        <div style="flex:1;min-width:0"><b>${esc(x.name)}</b>
          <div class="small muted">${x.raceDate ? `${esc(x.raceName || DISTANCES[x.distance])} · ${fmtDate(x.raceDate)}` : 'kein Rennziel'}</div>
          <div class="small"><span class="phase-pill" style="--pc:${ph.color};font-weight:600">${ph.short}</span> · ${LEVELS[x.level]} · ${x.logs.length} Einheiten</div></div>
        <a class="btn ghost" href="#/athleten/${x.id}" data-stop>Bearbeiten</a>
      </div>`;
    }).join('')}

    <div class="section-title">Daten</div>
    <div class="card">
      <p class="small">Prototyp: Alle Daten liegen nur in diesem Browser. Mit Export/Import kannst du sie sichern oder auf ein anderes Gerät bzw. an einen Trainer weitergeben.
        Am iPhone öffnet „Exportieren“ das Teilen-Menü – dort z. B. „In Dateien sichern“ (iCloud) wählen.</p>
      <p class="small muted">Letzte Sicherung: ${store.lastExport() ? `${fmtDate(store.lastExport())} (${sinceText(store.lastExport())})` : 'noch nie'}</p>
      <div class="row wrap">
        <button class="btn secondary" id="exportBtn">Exportieren (JSON)</button>
        <label class="btn secondary" style="cursor:pointer">Importieren<input type="file" id="importFile" accept="application/json,.json" hidden></label>
      </div>
    </div>`;

  view.querySelectorAll('[data-pick]').forEach((el) => {
    const pick = (e) => {
      if (e.target.closest('[data-stop]')) return;
      store.setActive(el.dataset.pick); location.hash = '#/plan';
    };
    el.onclick = pick;
    el.onkeydown = (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(e); } };
  });
  $('#exportBtn').onclick = async () => { if (await exportData()) renderAthletes(a); };
  $('#importFile').onchange = (e) => importFile(e.target);
}

function renderAthleteForm(a, isNew) {
  if (!a) { location.hash = '#/athleten'; return; }
  const seg = (name, opts, val) => `<div class="seg">${Object.entries(opts).map(([k, v]) =>
    `<label><input type="radio" name="${name}" value="${k}" ${String(val) === k ? 'checked' : ''}>${v}</label>`).join('')}</div>`;
  view.innerHTML = `
    <h1>${isNew ? 'Neuer Athlet' : 'Profil bearbeiten'}</h1>
    <form id="af" class="card" novalidate>
      <label class="field"><span>Name *</span><input type="text" name="name" value="${esc(a.name)}" required autocomplete="off"></label>
      <div class="field"><span class="small muted" style="font-weight:600">Erfahrung im Krafttraining</span>${seg('level', LEVELS, a.level)}</div>
      <div class="field" style="margin-top:12px"><span class="small muted" style="font-weight:600">Athletik-Einheiten pro Woche</span>${seg('sessionsPerWeek', { 1: '1', 2: '2', 3: '3' }, a.sessionsPerWeek)}
        <p class="small muted" style="margin:4px 0 0">In Kraft-, Erhalt- und Taperphase wird automatisch reduziert.</p></div>
      <div class="field" style="margin-top:12px"><span class="small muted" style="font-weight:600">Ausrüstung (Standard für alle Einheiten)</span>
        <div class="checks">${Object.entries(EQUIPMENT).filter(([k]) => k !== 'koerper').map(([k, v]) =>
          `<label><input type="checkbox" name="equipment" value="${k}" ${a.equipment.includes(k) ? 'checked' : ''}>${v}</label>`).join('')}</div>
        <p class="small muted" style="margin:4px 0 0">Hast du an einem Tag mehr zur Verfügung (z. B. montags Studio)? Im Plan bei der Einheit unter „Ausrüstung ändern“ einstellen.</p></div>

      <h2 style="margin-top:18px">Rennziel</h2>
      <label class="field"><span>Rennen</span><input type="text" name="raceName" value="${esc(a.raceName)}" placeholder="z. B. Challenge Roth"></label>
      <div class="grid2">
        <label class="field"><span>Datum</span><input type="date" name="raceDate" value="${esc(a.raceDate)}"></label>
        <label class="field"><span>Distanz</span><select name="distance">${Object.entries(DISTANCES).map(([k, v]) => `<option value="${k}" ${a.distance === k ? 'selected' : ''}>${v}</option>`).join('')}</select></label>
      </div>
      <div class="field"><span class="small muted" style="font-weight:600">Schwächste Disziplin (bekommt eine Zusatzübung)</span>${seg('weakness', { '': 'keine', ...DISCIPLINES }, a.weakness || '')}</div>
      <div class="field" style="margin-top:12px"><span class="small muted" style="font-weight:600">Schwachstellen &amp; Beschwerden</span>
        <div class="checks">${Object.entries(WEAK_SPOTS).map(([k, v]) =>
          `<label><input type="checkbox" name="weakSpots" value="${k}" ${(a.weakSpots || []).includes(k) ? 'checked' : ''}>${v}</label>`).join('')}</div>
        <p class="small muted" style="margin:4px 0 0">Der Plan baut gezielt Übungen dafür ein. Tests unter dem Richtwert zählen automatisch dazu.</p></div>
      <label class="field" style="margin-top:12px"><span>Weitere Hinweise</span><textarea name="notes" placeholder="z. B. Achillessehne links empfindlich">${esc(a.notes)}</textarea></label>
      <p id="formErr" class="small" style="color:var(--danger)" hidden>Bitte einen Namen eingeben.</p>
      <div class="row wrap">
        <button class="btn" type="submit">Speichern</button>
        <a class="btn secondary" href="#/athleten">Abbrechen</a>
        ${isNew ? '' : '<button class="btn danger" type="button" id="delBtn" style="margin-left:auto">Löschen</button>'}
      </div>
    </form>
    ${isNew ? '' : '<p class="small muted">Übungstausch zurücksetzen: <button class="btn ghost" id="resetSwaps" type="button">Alle getauschten Übungen zurücksetzen</button></p>'}`;

  $('#af').onsubmit = (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const name = String(fd.get('name')).trim();
    if (!name) { $('#formErr').hidden = false; return; }
    Object.assign(a, {
      name, level: Number(fd.get('level')), sessionsPerWeek: Number(fd.get('sessionsPerWeek')),
      equipment: fd.getAll('equipment'), raceName: String(fd.get('raceName')).trim(), raceDate: fd.get('raceDate') || '',
      distance: fd.get('distance'), weakness: fd.get('weakness') || '', weakSpots: fd.getAll('weakSpots'), notes: String(fd.get('notes')).trim(),
    });
    store.upsertAthlete(a);
    if (isNew) store.setActive(a.id);
    location.hash = isNew ? '#/plan' : '#/athleten';
  };
  const del = $('#delBtn');
  if (del) del.onclick = () => {
    if (confirm(`${a.name} mit allen Einheiten und Tests löschen? Das lässt sich nicht rückgängig machen.`)) {
      store.deleteAthlete(a.id); location.hash = '#/athleten';
    }
  };
  const rs = $('#resetSwaps');
  if (rs) rs.onclick = () => { a.swaps = {}; store.save(); rs.textContent = 'Zurückgesetzt ✓'; rs.disabled = true; };
}

// ---------------------------------------------------------------- Start
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
  navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).catch(() => {});
}
route();
