// Small SVG chart builders. No library: every bar, line and slice is drawn
// from the numbers in data.js, so the charts always agree with the tables.

const INK = '#0f3d3e';
const TEAL = '#147d7a';
const AMBER = '#e8a33d';
const SOFT = '#cfe6e3';
const GRID = '#d9e4e3';

function esc(text) {
  return String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

// Horizontal bars: label on the left, value on the right.
export function barChart(rows, { width = 640, rowHeight = 34, maxLabel = 130 } = {}) {
  const max = Math.max(...rows.map((r) => r.value));
  const height = rows.length * rowHeight + 8;
  const barX = maxLabel + 8;
  const barW = width - barX - 64;
  let out = `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Diagram batang">`;
  rows.forEach((row, i) => {
    const y = 8 + i * rowHeight;
    const w = Math.max(2, (row.value / max) * barW);
    const fill = i === 0 ? AMBER : TEAL;
    out += `<text x="${maxLabel}" y="${y + 15}" text-anchor="end" font-size="13" fill="${INK}">${esc(row.label)}</text>`;
    out += `<rect x="${barX}" y="${y + 2}" width="${w.toFixed(1)}" height="18" rx="3" fill="${fill}"/>`;
    out += `<text x="${barX + w + 8}" y="${y + 15}" font-size="13" fill="${INK}">${esc(row.text)}</text>`;
  });
  return `${out}</svg>`;
}

// Line chart with points and year labels; zero line drawn when values cross it.
export function lineChart(points, { width = 640, height = 260, format = (v) => String(v) } = {}) {
  const padL = 52;
  const padR = 16;
  const padT = 18;
  const padB = 30;
  const values = points.map((p) => p.value);
  let lo = Math.min(0, ...values);
  let hi = Math.max(...values);
  if (hi - lo < 1) { hi += 0.5; lo -= 0.5; }
  const innerW = width - padL - padR;
  const innerH = height - padT - padB;
  const x = (i) => padL + (i / (points.length - 1)) * innerW;
  const y = (v) => padT + ((hi - v) / (hi - lo)) * innerH;
  let out = `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Diagram garis">`;
  // gridlines at 0 and at the bottom of the range only: the top label would
  // collide with the first point's value label, which sits at the left edge.
  [lo, 0].forEach((g) => {
    if (g < lo || g > hi) return;
    out += `<line x1="${padL}" y1="${y(g).toFixed(1)}" x2="${width - padR}" y2="${y(g).toFixed(1)}" stroke="${GRID}" stroke-width="1"/>`;
    out += `<text x="${padL - 8}" y="${(y(g) + 4).toFixed(1)}" text-anchor="end" font-size="12" fill="${INK}">${format(g)}</text>`;
  });
  if (lo < 0 && hi > 0) {
    out += `<line x1="${padL}" y1="${y(0).toFixed(1)}" x2="${width - padR}" y2="${y(0).toFixed(1)}" stroke="${INK}" stroke-width="1.2"/>`;
  }
  const path = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${x(i).toFixed(1)},${y(p.value).toFixed(1)}`).join(' ');
  out += `<path d="${path}" fill="none" stroke="${TEAL}" stroke-width="2.5" stroke-linejoin="round"/>`;
  points.forEach((p, i) => {
    out += `<circle cx="${x(i).toFixed(1)}" cy="${y(p.value).toFixed(1)}" r="4" fill="${AMBER}" stroke="#fff" stroke-width="1.5"/>`;
    out += `<text x="${x(i).toFixed(1)}" y="${(y(p.value) - 10).toFixed(1)}" text-anchor="middle" font-size="12" font-weight="bold" fill="${INK}">${format(p.value)}</text>`;
    out += `<text x="${x(i).toFixed(1)}" y="${height - 8}" text-anchor="middle" font-size="12" fill="${INK}">${p.year}</text>`;
  });
  return `${out}</svg>`;
}

// Donut chart with a legend; slices labelled with their share.
export function donutChart(slices, { size = 260 } = {}) {
  const cx = size / 2;
  const cy = size / 2;
  const r = size / 2 - 14;
  const inner = r - 34;
  const total = slices.reduce((sum, s) => sum + s.value, 0);
  const colors = [TEAL, AMBER, '#2a9d8f', '#7fb3ae', '#5b7f7c'];
  let out = `<svg viewBox="0 0 ${size} ${size}" role="img" aria-label="Diagram lingkaran">`;
  let angle = -Math.PI / 2;
  slices.forEach((slice, i) => {
    const frac = slice.value / total;
    const a0 = angle;
    const a1 = angle + frac * Math.PI * 2;
    angle = a1;
    const large = frac > 0.5 ? 1 : 0;
    const x0 = cx + r * Math.cos(a0);
    const y0 = cy + r * Math.sin(a0);
    const x1 = cx + r * Math.cos(a1);
    const y1 = cy + r * Math.sin(a1);
    const xi1 = cx + inner * Math.cos(a1);
    const yi1 = cy + inner * Math.sin(a1);
    const xi0 = cx + inner * Math.cos(a0);
    const yi0 = cy + inner * Math.sin(a0);
    out += `<path d="M${x0.toFixed(1)},${y0.toFixed(1)} A${r},${r} 0 ${large} 1 ${x1.toFixed(1)},${y1.toFixed(1)} L${xi1.toFixed(1)},${yi1.toFixed(1)} A${inner},${inner} 0 ${large} 0 ${xi0.toFixed(1)},${yi0.toFixed(1)} Z" fill="${colors[i % colors.length]}"/>`;
    const mid = (a0 + a1) / 2;
    const lx = cx + ((r + inner) / 2) * Math.cos(mid);
    const ly = cy + ((r + inner) / 2) * Math.sin(mid);
    if (frac > 0.08) {
      out += `<text x="${lx.toFixed(1)}" y="${(ly + 4).toFixed(1)}" text-anchor="middle" font-size="12" font-weight="bold" fill="#fff">${slice.value}%</text>`;
    }
  });
  out += `<text x="${cx}" y="${cy - 4}" text-anchor="middle" font-size="15" font-weight="bold" fill="${INK}">${total}%</text>`;
  out += `<text x="${cx}" y="${cy + 14}" text-anchor="middle" font-size="11" fill="${INK}">pekerja</text>`;
  return `${out}</svg>`;
}

// Legend rows for the donut, drawn as HTML by the caller.
export function donutLegend(slices) {
  const colors = [TEAL, AMBER, '#2a9d8f', '#7fb3ae', '#5b7f7c'];
  return slices
    .map((s, i) => `<li><span class="swatch" style="background:${colors[i % colors.length]}"></span>${esc(s.name)} — <strong>${s.value}%</strong></li>`)
    .join('');
}

export { SOFT };
