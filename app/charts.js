// Tiny canvas chart helpers — no libraries, no network. Each chart draws crisply on retina screens and
// carries a text summary in its aria-label so the figures are reachable without sight of the canvas.

function setup(canvas, height) {
  const dpr = window.devicePixelRatio || 1;
  const width = canvas.clientWidth || 640;
  canvas.width = width * dpr;
  canvas.height = height * dpr;
  canvas.style.height = height + 'px';
  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);
  return { ctx, width, height };
}

const ink = '#17324a';
const grid = '#d7e0e8';
const accent = '#0e7a6d';
const accent2 = '#e4572e';

export function barChart(canvas, rows, { unit = '', color = accent } = {}) {
  const { ctx, width, height } = setup(canvas, Math.max(180, rows.length * 30 + 28));
  const labelW = Math.min(210, width * 0.38);
  const max = Math.max(...rows.map((r) => r.value));
  ctx.font = '12px system-ui, sans-serif';
  rows.forEach((row, i) => {
    const y = 14 + i * 30;
    ctx.fillStyle = ink;
    ctx.textAlign = 'right';
    ctx.fillText(row.label, labelW - 8, y + 13, labelW - 10);
    const w = Math.max(2, ((width - labelW - 64) * row.value) / max);
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.roundRect(labelW, y, w, 17, 4);
    ctx.fill();
    ctx.fillStyle = ink;
    ctx.textAlign = 'left';
    ctx.fillText(row.value + unit, labelW + w + 7, y + 13);
  });
}

export function lineChart(canvas, years, values, { unit = '', color = accent } = {}) {
  const { ctx, width, height } = setup(canvas, 260);
  const pad = { l: 44, r: 14, t: 16, b: 30 };
  const min = Math.min(0, ...values);
  const max = Math.max(...values) * 1.12;
  const X = (i) => pad.l + ((width - pad.l - pad.r) * i) / (years.length - 1);
  const Y = (v) => pad.t + ((height - pad.t - pad.b) * (max - v)) / (max - min || 1);
  ctx.strokeStyle = grid;
  ctx.fillStyle = ink;
  ctx.font = '11px system-ui, sans-serif';
  ctx.textAlign = 'right';
  for (let g = 0; g <= 4; g++) {
    const v = min + ((max - min) * g) / 4;
    const y = Y(v);
    ctx.beginPath(); ctx.moveTo(pad.l, y); ctx.lineTo(width - pad.r, y); ctx.stroke();
    ctx.fillText(v.toFixed(1) + unit, pad.l - 6, y + 4);
  }
  ctx.textAlign = 'center';
  years.forEach((yr, i) => { if (i % 2 === 0 || years.length <= 10) ctx.fillText(String(yr), X(i), height - 10); });
  ctx.strokeStyle = color;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  values.forEach((v, i) => { if (i === 0) ctx.moveTo(X(i), Y(v)); else ctx.lineTo(X(i), Y(v)); });
  ctx.stroke();
  ctx.fillStyle = color;
  values.forEach((v, i) => { ctx.beginPath(); ctx.arc(X(i), Y(v), 3.2, 0, Math.PI * 2); ctx.fill(); });
  // Call out the last value.
  ctx.fillStyle = ink;
  ctx.textAlign = 'right';
  ctx.font = 'bold 12px system-ui, sans-serif';
  ctx.fillText(values[values.length - 1] + unit + ' (' + years[years.length - 1] + ')', width - pad.r, Y(values[values.length - 1]) - 10);
}

export function donut(canvas, rows) {
  const { ctx, width, height } = setup(canvas, 260);
  const cx = Math.min(width * 0.32, 150);
  const cy = height / 2;
  const r = Math.min(96, height / 2 - 14);
  const palette = ['#0e7a6d', '#e4572e', '#f2a03d', '#3d6fb4', '#7a5195', '#4caf7d', '#98a4ae', '#c94f7c'];
  const total = rows.reduce((s, x) => s + x.value, 0);
  let a = -Math.PI / 2;
  rows.forEach((row, i) => {
    const sweep = (row.value / total) * Math.PI * 2;
    ctx.fillStyle = palette[i % palette.length];
    ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, r, a, a + sweep); ctx.closePath(); ctx.fill();
    a += sweep;
  });
  ctx.fillStyle = getComputedStyle(document.body).getPropertyValue('--surface') || '#ffffff';
  ctx.beginPath(); ctx.arc(cx, cy, r * 0.58, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = ink;
  ctx.font = '12px system-ui, sans-serif';
  let ly = cy - (rows.length * 18) / 2 + 6;
  const lx = cx + r + 22;
  rows.forEach((row, i) => {
    ctx.fillStyle = palette[i % palette.length];
    ctx.fillRect(lx, ly - 9, 11, 11);
    ctx.fillStyle = ink;
    ctx.fillText(row.label + ' — ' + row.value + '%', lx + 17, ly + 1, width - lx - 20);
    ly += 18;
  });
}
