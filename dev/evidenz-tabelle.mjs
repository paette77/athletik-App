// Erzeugt die Übungstabelle für EVIDENZ.md aus js/data.js: node dev/evidenz-tabelle.mjs
const base = new URL('../js/', import.meta.url).href;
const { EXERCISES, SOURCES, PATTERNS, EVIDENCE_LEVELS } = await import(base + 'data.js');
const keys = Object.keys(SOURCES);
let out = '| Übung | Muster | Evidenz | Einordnung | Quellen |\n|---|---|---|---|---|\n';
for (const p of Object.keys(PATTERNS)) for (const e of EXERCISES.filter((x) => x.pattern === p)) {
  const ev = e.evidence;
  out += `| ${e.name}${e.act ? ' (A)' : ''} | ${PATTERNS[p]} | ${'●'.repeat(ev.g)}${'○'.repeat(3 - ev.g)} ${EVIDENCE_LEVELS[ev.g]} | ${ev.note} | ${ev.src.map((k) => '[' + (keys.indexOf(k) + 1) + ']').join(' ')} |\n`;
}
out += '\n## Quellen\n\n';
keys.forEach((k, i) => { out += `${i + 1}. ${SOURCES[k].cite}. https://doi.org/${SOURCES[k].doi}\n`; });
process.stdout.write(out);
