// Muskelkarte: Figur von vorn und hinten, trainierte Muskeln einer Einheit eingefärbt.
// Orange = gearbeitet (je mehr Sätze, desto kräftiger), Blau = gedehnt. Daten aus MUSCLES (anims.js).
import { MUSCLES } from './anims.js';
import { MUSCLE_NAMES } from './anim.js';

// Sätze je Muskelgruppe (Endung 1/2 = nahes/fernes Bein bzw. Arm zählt für beide Seiten)
export function muscleLoad(items) {
  const work = {}, stretch = {};
  for (const it of items) {
    const m = MUSCLES[it.exId];
    const n = it.sets?.length || 0;
    if (!m || !n) continue;
    const keys = [...new Set((m.work || []).map((k) => k.replace(/[12]$/, '')))];
    for (const k of keys) { const t = m.stretch ? stretch : work; t[k] = (t[k] || 0) + n; }
  }
  return { work, stretch };
}

// Linke Körperhälfte (Figur 100 × 224, Mitte x = 50); rechte Hälfte wird gespiegelt.
// [Muskel oder null (= nur Körper), Pfad]
const ARM = [
  [null, 'M21,90 L28,90 L28,95 L20,95 Z'],
  ['fore', 'M20,95 C18,106 17,118 18,130 L23,130 C25,118 27,106 28,95 Z'],
];
const LEG_LOW = [
  [null, 'M35,163 L45,163 L45,170 L36,170 Z'],
  [null, 'M40,212 L45,212 L46,221 L35,221 C35,217 37,214 40,212 Z'],
];
const FRONT = [
  [null, 'M45,26 L50,26 L50,40 L36,39 C40,37 44,34 45,26 Z'],
  ['delt', 'M36,38 C27,36 21,41 21,50 L22,60 C25,55 29,50 33,47 Z'],
  ['chest', 'M50,40 L36,39 C31,43 30,52 32,62 C38,65 45,65 50,63 Z'],
  ['bic', 'M22,61 C20,70 20,80 21,90 L28,90 C29,80 30,66 31,52 C27,54 24,57 22,61 Z'],
  ...ARM,
  ['abs', 'M50,64 C44,66 38,65 32,63 C34,76 34,90 35,102 C40,106 45,108 50,109 Z'],
  ['gmed', 'M35,102 C31,106 30,112 30,121 C32,116 34,112 37,108 Z'],
  ['hipflex', 'M37,108 C41,111 45,115 48,122 L50,122 L50,109 C45,108 40,106 35,102 Z'],
  ['quad', 'M30,121 C30,135 32,150 35,163 L43,163 C44,150 45,138 46,127 C43,120 40,113 37,108 C33,112 31,116 30,121 Z'],
  ['add', 'M46,127 C45,138 44,150 43,163 L45,163 C47,150 49,136 48,122 Z'],
  [null, 'M36,170 C35,185 37,200 40,212 L45,212 C46,200 46,185 45,170 Z'],
  ['calf', 'M36,170 C34,180 35,190 37,198 C38,188 39,178 40,172 Z'],
  ...LEG_LOW,
];
const BACK = [
  [null, 'M45,26 L50,26 L50,30 L44,30 Z'],
  ['back', 'M44,28 C42,34 38,38 34,40 C31,48 31,58 33,68 C38,78 44,86 50,90 L50,28 Z'],
  ['delt', 'M36,38 C27,36 21,41 21,50 L22,60 C25,55 29,50 33,47 Z'],
  ['tri', 'M22,61 C20,70 20,80 21,90 L28,90 C29,80 30,66 31,52 C27,54 24,57 22,61 Z'],
  ...ARM,
  ['lowback', 'M50,90 C44,86 38,78 33,68 C34,80 34,92 35,102 C40,104 45,105 50,105 Z'],
  ['gmed', 'M35,102 C31,106 30,112 30,121 C33,118 36,113 38,106 Z'],
  ['glute', 'M38,105 C44,106 48,106 50,106 L50,129 C44,131 37,129 31,124 C31,115 34,109 38,105 Z'],
  ['ham', 'M31,124 C31,138 33,152 35,163 L45,163 C46,150 48,138 49,129 C44,131 37,130 31,124 Z'],
  ['calf', 'M36,170 C33,180 34,192 39,204 L45,204 C47,192 47,180 45,170 Z'],
  [null, 'M39,204 L45,204 L45,212 L40,212 Z'],
  ...LEG_LOW,
];

// Unterarm, Ellbogen und Oberarm etwas vom Rumpf abrücken, damit die Arme frei hängen
const ARM_KEYS = new Set(['bic', 'tri', 'fore']);
const shiftX = (d, dx) => d.replace(/(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)/g, (_, x, y) => `${+(+x + dx).toFixed(1)},${y}`);
const armed = (parts) => parts.map(([k, d]) => [k, ARM_KEYS.has(k) || d.startsWith('M21,90') ? shiftX(d, -2.5) : d]);

function figure(parts, load, max, label) {
  parts = armed(parts);
  const shape = ([k, d]) => {
    const w = k && load.work[k], s = k && load.stretch[k];
    if (w) return `<path class="mm-w" style="opacity:${(0.45 + 0.55 * Math.min(1, w / max)).toFixed(2)}" d="${d}"/>`;
    if (s) return `<path class="mm-s" d="${d}"/>`;
    return `<path class="mm-b" d="${d}"/>`;
  };
  const half = parts.map(shape).join('');
  return `<figure class="mm-fig"><svg viewBox="0 0 100 224" aria-hidden="true">
      <ellipse class="mm-b" cx="50" cy="15" rx="9.5" ry="11.5"/>
      <ellipse class="mm-b" cx="18" cy="136" rx="3.6" ry="6"/><ellipse class="mm-b" cx="82" cy="136" rx="3.6" ry="6"/>
      <g>${half}</g><g transform="translate(100 0) scale(-1 1)">${half}</g>
    </svg><figcaption>${label}</figcaption></figure>`;
}

// compact = nur Figuren (z. B. im Plan), sonst mit Liste der Muskelgruppen und Sätze
export function muscleMapHtml(items, { compact = false } = {}) {
  const load = muscleLoad(items);
  const workKeys = Object.keys(load.work).sort((a, b) => load.work[b] - load.work[a]);
  const stKeys = Object.keys(load.stretch).filter((k) => !load.work[k]);
  if (!workKeys.length && !stKeys.length) return '';
  const max = Math.max(1, ...Object.values(load.work));
  const figs = `<div class="mm-figs">${figure(FRONT, load, max, 'vorn')}${figure(BACK, load, max, 'hinten')}</div>`;
  if (compact) return `<div class="mm compact" role="img" aria-label="Trainierte Muskeln: ${workKeys.map((k) => MUSCLE_NAMES[k]).join(', ')}">${figs}</div>`;
  return `<div class="mm">${figs}
    <ul class="mm-list small">
      ${workKeys.map((k) => `<li><span class="dot mus" style="opacity:${(0.45 + 0.55 * Math.min(1, load.work[k] / max)).toFixed(2)}"></span><span>${MUSCLE_NAMES[k]}</span><span class="muted">${load.work[k]} ${load.work[k] === 1 ? 'Satz' : 'Sätze'}</span></li>`).join('')}
      ${stKeys.length ? `<li><span class="dot mus-st"></span><span class="mm-wide">Gedehnt: ${stKeys.map((k) => MUSCLE_NAMES[k]).join(', ')}</span></li>` : ''}
    </ul></div>`;
}
