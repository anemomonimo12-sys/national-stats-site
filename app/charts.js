// Charts drawn on canvas with no library: one line chart for a five-year
// series and one horizontal bar chart for the provinces. Everything is
// computed from the data passed in, so the same code draws every page.

// Format a number the Indonesian way: comma for decimals, dot for thousands.
export function fmt(value, decimals) {
  const fixed = value.toFixed(decimals);
  const parts = fixed.split('.');
  parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return parts.join(',');
}

function setupCanvas(canvas, height) {
  const width = canvas.clientWidth || 760;
  const dpr = window.devicePixelRatio || 1;
  canvas.width = width * dpr;
  canvas.height = height * dpr;
  canvas.style.height = height + 'px';
  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);
  return { ctx, width, height };
}

// Draw a line chart of values over years, with a dot and a label on each point.
export function drawLine(canvas, years, values, decimals) {
  const { ctx, width, height } = setupCanvas(canvas, 260);
  const pad = { left: 56, right: 18, top: 26, bottom: 30 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;
  let lo = Math.min(...values);
  let hi = Math.max(...values);
  const span = hi - lo || 1;
  lo -= span * 0.15;
  hi += span * 0.15;
  const x = (i) => pad.left + (i / (values.length - 1)) * plotW;
  const y = (v) => pad.top + (1 - (v - lo) / (hi - lo)) * plotH;

  ctx.strokeStyle = '#e3ddd0';
  ctx.fillStyle = '#6b6558';
  ctx.font = '12px system-ui, sans-serif';
  ctx.lineWidth = 1;
  // Axis labels use one decimal: the full precision belongs on the points.
  for (let g = 0; g <= 3; g += 1) {
    const v = lo + ((hi - lo) * g) / 3;
    const gy = y(v);
    ctx.beginPath();
    ctx.moveTo(pad.left, gy);
    ctx.lineTo(width - pad.right, gy);
    ctx.stroke();
    ctx.textAlign = 'right';
    ctx.fillText(fmt(v, 1), pad.left - 8, gy + 4);
  }
  ctx.textAlign = 'center';
  years.forEach((yr, i) => {
    ctx.fillText(String(yr), x(i), height - 8);
  });

  ctx.strokeStyle = '#0f4c4c';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  values.forEach((v, i) => {
    if (i === 0) ctx.moveTo(x(i), y(v));
    else ctx.lineTo(x(i), y(v));
  });
  ctx.stroke();
  values.forEach((v, i) => {
    ctx.fillStyle = '#0f4c4c';
    ctx.beginPath();
    ctx.arc(x(i), y(v), 4.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(x(i), y(v), 2, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#1c1a16';
    ctx.font = 'bold 12px system-ui, sans-serif';
    ctx.textAlign = 'center';
    // A small paper-coloured halo behind the value so it stays readable
    // where the label sits on a gridline or on the line itself.
    const label = fmt(v, decimals);
    const labelW = ctx.measureText(label).width + 8;
    ctx.fillStyle = '#faf7f0';
    ctx.fillRect(x(i) - labelW / 2, y(v) - 24, labelW, 16);
    ctx.fillStyle = '#1c1a16';
    ctx.fillText(label, x(i), y(v) - 10);
  });
}

// Draw horizontal bars: rows of {label, value} with the value printed at the
// end of each bar. maxValue scales the longest bar to the plot width.
export function drawBars(canvas, rows, maxValue, decimals, unit) {
  const rowH = 34;
  const height = rows.length * rowH + 12;
  const { ctx, width } = setupCanvas(canvas, height);
  const labelW = 150;
  const valueW = 86;
  const plotW = width - labelW - valueW;
  ctx.font = '13px system-ui, sans-serif';
  rows.forEach((row, i) => {
    const top = 8 + i * rowH;
    const barW = Math.max(2, (row.value / maxValue) * plotW);
    ctx.fillStyle = '#1c1a16';
    ctx.textAlign = 'right';
    ctx.fillText(row.label, labelW - 10, top + 15);
    ctx.fillStyle = i === 0 ? '#0f4c4c' : '#2e7d6b';
    ctx.fillRect(labelW, top, barW, 20);
    ctx.fillStyle = '#1c1a16';
    ctx.textAlign = 'left';
    ctx.fillText(fmt(row.value, decimals) + ' ' + unit, labelW + barW + 8, top + 15);
  });
}
