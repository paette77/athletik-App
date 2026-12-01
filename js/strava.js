// Export einer gespeicherten Einheit für Strava – ohne Server:
// FIT-Datei (Sportart Krafttraining) + Beschreibungstext in der Zwischenablage.
// Hochladen macht der Athlet selbst auf strava.com/upload (die Strava-App kann keine Dateien importieren).
import { byId } from './data.js';

export const STRAVA_UPLOAD = 'https://www.strava.com/upload/select';

// ---------------------------------------------------------------- FIT-Kodierung
// Aufbau nach FIT-Protokoll (Garmin): Kopf (14 Byte) · Nachrichten · CRC-16
const CRC_T = [0x0000, 0xCC01, 0xD801, 0x1400, 0xF001, 0x3C00, 0x2800, 0xE401, 0xA001, 0x6C00, 0x7800, 0xB401, 0x5000, 0x9C01, 0x8801, 0x4400];
export function fitCrc(bytes, crc = 0) {
  for (const b of bytes) {
    let t = CRC_T[crc & 0xF];
    crc = ((crc >> 4) & 0x0FFF) ^ t ^ CRC_T[b & 0xF];
    t = CRC_T[crc & 0xF];
    crc = ((crc >> 4) & 0x0FFF) ^ t ^ CRC_T[(b >> 4) & 0xF];
  }
  return crc;
}

// Basistypen: [Code, Größe]
const T = { enum: [0x00, 1], uint8: [0x02, 1], uint16: [0x84, 2], uint32: [0x86, 4], uint32z: [0x8C, 4] };
const FIT_EPOCH = 631065600; // 1989-12-31T00:00:00Z in Unix-Sekunden
const fitTime = (ms) => Math.round(ms / 1000) - FIT_EPOCH;

// FIT-Werte (Profil): sport training = 10, sub_sport strength_training = 20 → in Strava „Krafttraining“
const SPORT = 10, SUB_SPORT = 20;

function encode(messages) {
  const out = [];
  const put = (v, size) => { for (let k = 0; k < size; k++) out.push((v >>> (8 * k)) & 0xFF); };
  for (const { num, fields } of messages) {
    // Definition (lokaler Typ 0 wird für jede Nachricht neu definiert, little endian)
    out.push(0x40, 0, 0); put(num, 2); out.push(fields.length);
    for (const [f, type] of fields) out.push(f, T[type][1], T[type][0]);
    // Daten
    out.push(0x00);
    for (const [, type, value] of fields) put(value, T[type][1]);
  }
  return out;
}

export function fitBytes(log) {
  const end = new Date(log.date).getTime();
  const secs = Math.max(60, Math.round((log.durationMin || 1) * 60));
  const start = end - secs * 1000;
  const t0 = fitTime(start), t1 = fitTime(end);
  const tz = -new Date(end).getTimezoneOffset() * 60;
  const ms = secs * 1000;
  const msgs = [
    { num: 0, fields: [[0, 'enum', 4], [1, 'uint16', 255], [2, 'uint16', 1], [3, 'uint32z', 1], [4, 'uint32', t0]] }, // file_id: Aktivität
    { num: 21, fields: [[253, 'uint32', t0], [0, 'enum', 0], [1, 'enum', 0], [4, 'uint8', 0]] }, // event: Timer Start
  ];
  // record je Minute, damit Strava Zeitpunkte hat (keine Herzfrequenz, kein GPS)
  for (let t = t0; t < t1; t += 60) msgs.push({ num: 20, fields: [[253, 'uint32', t]] });
  msgs.push(
    { num: 20, fields: [[253, 'uint32', t1]] },
    { num: 21, fields: [[253, 'uint32', t1], [0, 'enum', 0], [1, 'enum', 4], [4, 'uint8', 0]] }, // event: Timer Stop
    { num: 19, fields: [[253, 'uint32', t1], [2, 'uint32', t0], [7, 'uint32', ms], [8, 'uint32', ms], [0, 'enum', 9], [1, 'enum', 1], [25, 'enum', SPORT], [39, 'enum', SUB_SPORT], [254, 'uint16', 0]] }, // lap
    { num: 18, fields: [[253, 'uint32', t1], [2, 'uint32', t0], [7, 'uint32', ms], [8, 'uint32', ms], [5, 'enum', SPORT], [6, 'enum', SUB_SPORT], [25, 'uint16', 0], [26, 'uint16', 1], [0, 'enum', 8], [1, 'enum', 1], [254, 'uint16', 0]] }, // session
    { num: 34, fields: [[253, 'uint32', t1], [0, 'uint32', ms], [1, 'uint16', 1], [2, 'enum', 0], [3, 'enum', 26], [4, 'enum', 1], [5, 'uint32', t1 + tz]] }, // activity
  );
  const data = encode(msgs);
  const head = [14, 0x10, 0x5C, 0x08, ...[0, 8, 16, 24].map((s) => (data.length >>> s) & 0xFF), 0x2E, 0x46, 0x49, 0x54]; // Profil 21.40, ".FIT"
  const hc = fitCrc(head);
  const all = [...head, hc & 0xFF, hc >> 8, ...data];
  const c = fitCrc(all);
  all.push(c & 0xFF, c >> 8);
  return new Uint8Array(all);
}

// ---------------------------------------------------------------- Text für Titel/Beschreibung
const num = (v) => String(Math.round(v * 100) / 100).replace('.', ',');
const same = (arr) => arr.every((x) => x === arr[0]);

function itemLine(it) {
  const ex = byId[it.exId];
  const name = ex?.name || it.exId;
  const s = it.sets;
  if (s.some((x) => x.time != null)) {
    const times = s.map((x) => x.time || 0);
    return `${name}: ${same(times) ? `${s.length} × ${times[0]} s` : `${times.join('/')} s`}`;
  }
  const reps = s.map((x) => x.reps || 0);
  const w = s.map((x) => x.weight || 0);
  const repTxt = same(reps) ? `${s.length} × ${reps[0]}` : `${reps.join('/')} Wdh.`;
  const wTxt = w.some((x) => x > 0) ? ` · ${same(w) ? num(w[0]) : w.map(num).join('/')} kg` : '';
  return `${name}: ${repTxt}${wTxt}`;
}

export const stravaTitle = (log) => `Athletik: ${log.title || `Einheit ${log.sessionKey}`}`;

export function stravaText(log) {
  const sets = log.items.reduce((n, i) => n + i.sets.length, 0);
  return [
    stravaTitle(log),
    '',
    ...log.items.map((it) => `• ${itemLine(it)}`),
    '',
    `${sets} Sätze · ${log.durationMin} min · Anstrengung ${log.rpe}/10${log.phaseName ? ` · Phase ${log.phaseName}` : ''}`,
    ...(log.note ? [log.note] : []),
  ].join('\n');
}

// ---------------------------------------------------------------- Teilen
const fileName = (log) => `athletik-strava-${log.date.slice(0, 10)}-${log.id}.fit`;

// Text in die Zwischenablage (zuerst, solange der Klick noch als Nutzeraktion zählt), dann Datei teilen oder laden
export async function exportForStrava(log) {
  const text = stravaText(log);
  let copied = false;
  try { await navigator.clipboard.writeText(text); copied = true; } catch (_) { /* nicht erlaubt */ }
  const name = fileName(log);
  const blob = new Blob([fitBytes(log)], { type: 'application/octet-stream' });
  try {
    const file = new File([blob], name, { type: 'application/octet-stream' });
    if (navigator.canShare?.({ files: [file] })) {
      await navigator.share({ files: [file], title: stravaTitle(log) });
      return { copied, name, text };
    }
  } catch (err) {
    if (err?.name === 'AbortError') return null;
  }
  const url = URL.createObjectURL(blob);
  const link = Object.assign(document.createElement('a'), { href: url, download: name });
  document.body.append(link); link.click(); link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  return { copied, name, text };
}

// Anleitung nach dem Export
export function stravaHelpHtml(info, esc) {
  return `<div class="strava-help">
    <p style="margin:0 0 6px"><b>So kommt die Einheit zu Strava:</b></p>
    <ol class="small">
      <li>Die Datei <b>${esc(info.name)}</b> ${navigator.canShare ? 'sichern (z. B. „In Dateien sichern“) oder ' : ''}im Download-Ordner finden.</li>
      <li><a href="${STRAVA_UPLOAD}" target="_blank" rel="noopener">strava.com/upload</a> öffnen (am iPhone in Safari, nicht in der Strava-App) und die Datei auswählen.</li>
      <li>${info.copied ? 'Titel und Übungsliste sind kopiert – in Strava als Beschreibung einfügen.' : 'Titel und Übungsliste unten kopieren und in Strava als Beschreibung einfügen.'}</li>
    </ol>
    ${info.copied ? '' : `<textarea class="strava-text" readonly rows="6">${esc(info.text)}</textarea>`}
  </div>`;
}
