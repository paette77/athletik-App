// Kleine SVG-Diagramme ohne Bibliothek.
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

export function lineChart(points, { unit = '', ref = null, height = 160 } = {}) {
  // points: [{x: Date, y: number}]
  if (!points.length) return '<p class="muted small">Noch keine Werte.</p>';
  const W = 320, H = height, L = 34, R = 10, T = 12, B = 22;
  const ys = points.map((p) => p.y).concat(ref != null ? [ref] : []);
  let min = Math.min(...ys), max = Math.max(...ys);
  if (min === max) { min = min * 0.8; max = max * 1.2 || 1; }
  const pad = (max - min) * 0.12; min = Math.max(0, min - pad); max += pad;
  const xs = points.map((p) => +p.x);
  const x0 = Math.min(...xs), x1 = Math.max(...xs);
  const sx = (x) => (x1 === x0 ? L + (W - L - R) / 2 : L + ((x - x0) / (x1 - x0)) * (W - L - R));
  const sy = (y) => T + (1 - (y - min) / (max - min)) * (H - T - B);
  const fmt = (d) => d.toLocaleDateString('de-DE', { day: '2-digit', month: '2-digit' });
  const path = points.map((p, i) => `${i ? 'L' : 'M'}${sx(+p.x).toFixed(1)},${sy(p.y).toFixed(1)}`).join('');
  const refLine = ref != null
    ? `<line class="ref" x1="${L}" x2="${W - R}" y1="${sy(ref)}" y2="${sy(ref)}"/><text class="lbl" x="${W - R}" y="${sy(ref) - 4}" text-anchor="end">Richtwert ${ref} ${esc(unit)}</text>`
    : '';
  const dots = points.map((p) => `<circle class="dot" cx="${sx(+p.x)}" cy="${sy(p.y)}" r="3.5"><title>${fmt(p.x)}: ${p.y} ${esc(unit)}</title></circle>`).join('');
  return `<div class="chart"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Verlauf">
    <line class="axis" x1="${L}" x2="${W - R}" y1="${H - B}" y2="${H - B}"/>
    <text class="lbl" x="${L - 6}" y="${sy(max) + 4}" text-anchor="end">${Math.round(max)}</text>
    <text class="lbl" x="${L - 6}" y="${sy(min) + 4}" text-anchor="end">${Math.round(min)}</text>
    <text class="lbl" x="${sx(x0)}" y="${H - 6}" text-anchor="${x1 === x0 ? 'middle' : 'start'}">${fmt(new Date(x0))}</text>
    ${x1 !== x0 ? `<text class="lbl" x="${sx(x1)}" y="${H - 6}" text-anchor="end">${fmt(new Date(x1))}</text>` : ''}
    ${refLine}<path class="line" d="${path}"/>${dots}
  </svg></div>`;
}

export function barChart(bars, { height = 130, target = null } = {}) {
  // bars: [{label, value}]
  const W = 320, H = height, L = 8, R = 8, T = 14, B = 20;
  const max = Math.max(1, target || 0, ...bars.map((b) => b.value));
  const bw = (W - L - R) / bars.length;
  const sy = (v) => T + (1 - v / max) * (H - T - B);
  const rects = bars.map((b, i) => {
    const x = L + i * bw + bw * 0.18, w = bw * 0.64;
    const h = Math.max(2, H - B - sy(b.value));
    return `<rect class="bar${b.value ? '' : ' zero'}" x="${x.toFixed(1)}" y="${(H - B - h).toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" rx="3"><title>${esc(b.label)}: ${b.value}</title></rect>`
      + (i % 2 === bars.length % 2 ? '' : `<text class="lbl" x="${(x + w / 2).toFixed(1)}" y="${H - 6}" text-anchor="middle">${esc(b.label)}</text>`);
  }).join('');
  const tgt = target ? `<line class="ref" x1="${L}" x2="${W - R}" y1="${sy(target)}" y2="${sy(target)}"/><text class="lbl" x="${W - R}" y="${sy(target) - 4}" text-anchor="end">Ziel ${target}/Woche</text>` : '';
  return `<div class="chart"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Einheiten pro Woche">${tgt}${rects}</svg></div>`;
}
