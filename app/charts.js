// charts.js — draws every chart on this site with plain canvas and SVG-free
// code. No library, no network: the data comes from data.js only.
export function setupCanvas(canvas, heightCss) {
  const dpr = window.devicePixelRatio || 1;
  const width = canvas.clientWidth || canvas.parentElement.clientWidth || 600;
  canvas.width = Math.round(width * dpr);
  canvas.height = Math.round(heightCss * dpr);
  canvas.style.height = heightCss + "px";
  const ctx = canvas.getContext("2d");
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return { ctx, width, height: heightCss };
}

function niceMax(max) {
  const pow = Math.pow(10, Math.floor(Math.log10(max)));
  const n = max / pow;
  const step = n <= 1 ? 1 : n <= 2 ? 2 : n <= 5 ? 5 : 10;
  return step * pow;
}

function drawAxes(ctx, x0, y0, x1, y1, max, unit) {
  ctx.strokeStyle = "#cbd5e1";
  ctx.fillStyle = "#475569";
  ctx.font = "11px system-ui, sans-serif";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(x0, y0);
  ctx.lineTo(x0, y1);
  ctx.lineTo(x1, y1);
  ctx.stroke();
  const steps = 4;
  for (let i = 0; i <= steps; i++) {
    const v = (max * i) / steps;
    const y = y1 - ((y1 - y0) * i) / steps;
    ctx.strokeStyle = "#e2e8f0";
    ctx.beginPath();
    ctx.moveTo(x0, y);
    ctx.lineTo(x1, y);
    ctx.stroke();
    ctx.fillStyle = "#475569";
    ctx.textAlign = "right";
    ctx.fillText(unit(v), x0 - 6, y + 4);
  }
}

// Bar or line chart for a yearly series: [{year, value}].
export function drawSeriesChart(canvas, series, opts) {
  const { ctx, width, height } = setupCanvas(canvas, opts.height || 260);
  const padL = 58, padR = 14, padT = 14, padB = 30;
  const x0 = padL, x1 = width - padR, y0 = padT, y1 = height - padB;
  const values = series.map((p) => p.value);
  const max = niceMax(Math.max(...values) * 1.08);
  const min = Math.min(0, ...values);
  const span = max - min;
  drawAxes(ctx, x0, y0, x1, y1, max, opts.format);
  const n = series.length;
  const slot = (x1 - x0) / n;
  series.forEach((p, i) => {
    const cx = x0 + slot * (i + 0.5);
    const y = y1 - ((p.value - min) / span) * (y1 - y0);
    if (opts.type === "line") return;
    const bw = Math.min(34, slot * 0.62);
    ctx.fillStyle = p.value < 0 ? "#b91c1c" : opts.color;
    ctx.fillRect(cx - bw / 2, y, bw, y1 - y);
    ctx.fillStyle = "#0f172a";
    ctx.font = "11px system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(opts.format(p.value), cx, y - 6);
  });
  if (opts.type === "line") {
    ctx.strokeStyle = opts.color;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    series.forEach((p, i) => {
      const cx = x0 + slot * (i + 0.5);
      const y = y1 - ((p.value - min) / span) * (y1 - y0);
      if (i === 0) ctx.moveTo(cx, y);
      else ctx.lineTo(cx, y);
    });
    ctx.stroke();
    series.forEach((p, i) => {
      const cx = x0 + slot * (i + 0.5);
      const y = y1 - ((p.value - min) / span) * (y1 - y0);
      ctx.fillStyle = opts.color;
      ctx.beginPath();
      ctx.arc(cx, y, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#0f172a";
      ctx.font = "11px system-ui, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(opts.format(p.value), cx, y - 10);
    });
  }
  ctx.fillStyle = "#475569";
  ctx.font = "11px system-ui, sans-serif";
  ctx.textAlign = "center";
  series.forEach((p, i) => {
    const cx = x0 + slot * (i + 0.5);
    ctx.fillText(String(p.year), cx, height - 10);
  });
}

// Donut chart: [{label, share, color}]. Returns nothing; legend is HTML.
export function drawDonut(canvas, parts) {
  const { ctx, width, height } = setupCanvas(canvas, 240);
  const cx = width / 2, cy = height / 2, r = Math.min(width, height) / 2 - 14;
  let angle = -Math.PI / 2;
  parts.forEach((p) => {
    const sweep = (p.share / 100) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, r, angle, angle + sweep);
    ctx.closePath();
    ctx.fillStyle = p.color;
    ctx.fill();
    angle += sweep;
  });
  ctx.beginPath();
  ctx.arc(cx, cy, r * 0.58, 0, Math.PI * 2);
  ctx.fillStyle = "#ffffff";
  ctx.fill();
  ctx.fillStyle = "#0f172a";
  ctx.font = "bold 20px system-ui, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("100%", cx, cy - 2);
  ctx.font = "12px system-ui, sans-serif";
  ctx.fillStyle = "#475569";
  ctx.fillText("of GDP", cx, cy + 16);
}

// Horizontal bars for shares: [{label, share, color}].
export function drawShareBars(canvas, parts) {
  const rowH = 34;
  const { ctx, width, height } = setupCanvas(canvas, parts.length * rowH + 8);
  ctx.font = "12px system-ui, sans-serif";
  parts.forEach((p, i) => {
    const y = 8 + i * rowH;
    ctx.fillStyle = "#0f172a";
    ctx.textAlign = "left";
    ctx.fillText(p.label, 4, y + 12);
    const barX = 150, barW = width - 150 - 52;
    ctx.fillStyle = "#e2e8f0";
    ctx.fillRect(barX, y, barW, 14);
    ctx.fillStyle = p.color || "#0e7a5f";
    ctx.fillRect(barX, y, Math.max(2, (barW * p.share) / 100), 14);
    ctx.fillStyle = "#0f172a";
    ctx.textAlign = "left";
    ctx.fillText(p.share.toFixed(1) + "%", barX + barW + 6, y + 12);
  });
  void height;
}
