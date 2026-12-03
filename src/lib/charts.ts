// 輕量 SVG 圖表模組（折線、長條、水平長條、堆疊長條、甜甜圈、散佈圖）
// 無外部相依，具 Hover/觸控 Tooltip、圖例、單位與響應式重繪。
import { h, fmt } from './ui';

export const C = { forest: '#344C36', sage: '#82936C', coix: '#A65D45', fire: '#D9BE55', beige: '#CDBF9F', night: '#192E27', ink2: '#70786B', line: '#DCDDD1', moss: '#5E7A55', clay: '#C98B6B' };
export const SERIES = [C.forest, C.coix, C.sage, C.fire, C.clay, C.moss, C.beige];

type Series = { name: string; values: number[]; color?: string };
type Opts = { unit?: string; height?: number; empty?: string };

let tip: HTMLDivElement | null = null;
function showTip(x: number, y: number, html: string) {
  if (!tip) { tip = document.createElement('div'); tip.className = 'chart-tip'; document.body.appendChild(tip); }
  tip.innerHTML = html;
  tip.style.opacity = '1';
  const w = tip.offsetWidth, hh = tip.offsetHeight;
  tip.style.left = Math.max(8, Math.min(x + 14, innerWidth - w - 8)) + 'px';
  tip.style.top = Math.max(8, Math.min(y + 14, innerHeight - hh - 8)) + 'px';
}
export const hideTip = () => { if (tip) tip.style.opacity = '0'; };

function nice(max: number, n = 4) {
  if (!(max > 0)) return { max: n, step: 1 };
  const raw = max / n, p = 10 ** Math.floor(Math.log10(raw)), m = raw / p;
  const step = (m <= 1 ? 1 : m <= 2 ? 2 : m <= 2.5 ? 2.5 : m <= 5 ? 5 : 10) * p;
  return { max: Math.ceil(max / step) * step, step };
}
function range(min: number, max: number, n = 4) {
  if (min === max) { min -= 1; max += 1; }
  const { step } = nice(max - min, n);
  const lo = Math.floor(min / step) * step, hi = Math.ceil(max / step) * step;
  return { lo, hi, step };
}
const ticks = (lo: number, hi: number, step: number) => { const t: number[] = []; for (let v = lo; v <= hi + step / 1e6; v += step) t.push(+v.toFixed(6)); return t; };
const num = (v: number) => (Math.abs(v) >= 10000 ? fmt(v / 1000, 0) + 'k' : fmt(v, v % 1 ? 1 : 0));
const tipAttr = (s: string) => `data-tip="${h(s)}"`;

/** 掛載：建立容器、圖例、ResizeObserver 與 tooltip 綁定。回傳清除函式。 */
function mount(el: HTMLElement, legend: { name: string; color: string }[], draw: (W: number, H: number) => string, o: Opts) {
  el.classList.add('chart');
  el.innerHTML = `<div class="chart-fig" style="height:${o.height || 260}px"><svg role="img"></svg></div>${legend.length > 1 ? `<div class="legend">${legend.map((l) => `<span><i style="background:${l.color}"></i>${h(l.name)}</span>`).join('')}</div>` : ''}`;
  const box = el.querySelector('.chart-fig') as HTMLElement;
  const svg = el.querySelector('svg') as SVGSVGElement;
  const render = () => { const W = box.clientWidth, H = box.clientHeight; if (!W) return; svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.innerHTML = draw(W, H); };
  render();
  const ro = new ResizeObserver(render); ro.observe(box);
  const move = (e: PointerEvent) => { const t = (e.target as Element).closest('[data-tip]'); if (t) showTip(e.clientX, e.clientY, (t.getAttribute('data-tip') || '').replace(/\n/g, '<br>')); else hideTip(); };
  svg.addEventListener('pointermove', move); svg.addEventListener('pointerdown', move); svg.addEventListener('pointerleave', hideTip);
  return () => { ro.disconnect(); hideTip(); };
}

const emptyMsg = (W: number, H: number, msg = '此篩選條件下沒有資料') => `<text x="${W / 2}" y="${H / 2}" text-anchor="middle" class="c-empty">${msg}</text>`;

function yAxis(W: number, top: number, bottom: number, left: number, right: number, lo: number, hi: number, step: number, unit = '') {
  const y = (v: number) => bottom - ((v - lo) / (hi - lo)) * (bottom - top);
  const g = ticks(lo, hi, step).map((t) => `<line x1="${left}" x2="${W - right}" y1="${y(t)}" y2="${y(t)}" class="c-grid"/><text x="${left - 8}" y="${y(t) + 4}" text-anchor="end" class="c-tick">${num(t)}</text>`).join('');
  return { y, g: g + (unit ? `<text x="${left - 8}" y="${top - 12}" text-anchor="end" class="c-unit">${h(unit)}</text>` : '') };
}

/* ---------- 折線圖 ---------- */
export function lineChart(el: HTMLElement, labels: string[], series: Series[], o: Opts = {}) {
  const cols = series.map((s, i) => s.color || SERIES[i]);
  return mount(el, series.map((s, i) => ({ name: s.name, color: cols[i] })), (W, H) => {
    const all = series.flatMap((s) => s.values);
    if (!all.length || all.every((v) => !v)) return emptyMsg(W, H, o.empty);
    const L = 44, R = 14, T = 26, B = H - 30;
    const { max, step } = nice(Math.max(...all));
    const { y, g } = yAxis(W, T, B, L, R, 0, max, step, o.unit);
    const x = (i: number) => L + (labels.length === 1 ? (W - L - R) / 2 : (i / (labels.length - 1)) * (W - L - R));
    const every = W < 480 ? Math.ceil(labels.length / 6) : 1;
    let s = g + labels.map((l, i) => (i % every ? '' : `<text x="${x(i)}" y="${H - 8}" text-anchor="middle" class="c-tick">${h(l)}</text>`)).join('');
    series.forEach((se, si) => {
      const pts = se.values.map((v, i) => `${x(i)},${y(v)}`).join(' ');
      if (si === 0) s += `<polygon points="${x(0)},${B} ${pts} ${x(se.values.length - 1)},${B}" fill="${cols[si]}" opacity=".08"/>`;
      s += `<polyline points="${pts}" fill="none" stroke="${cols[si]}" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>`;
      s += se.values.map((v, i) => `<circle cx="${x(i)}" cy="${y(v)}" r="4" fill="#F7F4EA" stroke="${cols[si]}" stroke-width="2"/><circle cx="${x(i)}" cy="${y(v)}" r="14" fill="transparent" ${tipAttr(`${labels[i]}\n${se.name}：${fmt(v)} ${o.unit || ''}`)}/>`).join('');
    });
    return s;
  }, o);
}

/* ---------- 直向長條（可堆疊） ---------- */
export function barChart(el: HTMLElement, labels: string[], series: Series[], o: Opts & { stacked?: boolean } = {}) {
  const cols = series.map((s, i) => s.color || SERIES[i]);
  return mount(el, series.map((s, i) => ({ name: s.name, color: cols[i] })), (W, H) => {
    const totals = labels.map((_, i) => (o.stacked ? series.reduce((a, s) => a + (s.values[i] || 0), 0) : Math.max(...series.map((s) => s.values[i] || 0))));
    if (!labels.length || totals.every((v) => !v)) return emptyMsg(W, H, o.empty);
    const L = 44, R = 10, T = 26, B = H - 30;
    const { max, step } = nice(Math.max(...totals));
    const { y, g } = yAxis(W, T, B, L, R, 0, max, step, o.unit);
    const band = (W - L - R) / labels.length, gap = Math.min(18, band * 0.28);
    const every = W < 480 ? Math.ceil(labels.length / 6) : 1;
    let s = g;
    labels.forEach((l, i) => {
      const x0 = L + i * band + gap / 2, bw = band - gap;
      if (!(i % every)) s += `<text x="${x0 + bw / 2}" y="${H - 8}" text-anchor="middle" class="c-tick">${h(l)}</text>`;
      let acc = 0;
      series.forEach((se, si) => {
        const v = se.values[i] || 0;
        if (o.stacked) {
          const y1 = y(acc + v), y0 = y(acc); acc += v;
          s += `<rect x="${x0}" y="${y1}" width="${bw}" height="${Math.max(0, y0 - y1)}" fill="${cols[si]}" ${tipAttr(`${l}\n${se.name}：${fmt(v)} ${o.unit || ''}`)}/>`;
        } else {
          const w = bw / series.length;
          s += `<rect x="${x0 + si * w}" y="${y(v)}" width="${Math.max(1, w - 2)}" height="${B - y(v)}" fill="${cols[si]}" ${tipAttr(`${l}\n${se.name}：${fmt(v)} ${o.unit || ''}`)}/>`;
        }
      });
    });
    return s + `<line x1="${L}" x2="${W - R}" y1="${B}" y2="${B}" stroke="${C.ink2}"/>`;
  }, o);
}

/* ---------- 水平長條 ---------- */
export function hBarChart(el: HTMLElement, items: { label: string; value: number; color?: string }[], o: Opts = {}) {
  const height = o.height || Math.max(140, items.length * 40 + 30);
  return mount(el, [], (W, H) => {
    if (!items.length || items.every((d) => !d.value)) return emptyMsg(W, H, o.empty);
    const L = W < 420 ? 84 : 112, R = 54, rowH = (H - 10) / items.length;
    const max = Math.max(...items.map((d) => d.value));
    return items.map((d, i) => {
      const yy = 5 + i * rowH, bh = Math.min(18, rowH * 0.5), w = ((W - L - R) * d.value) / (max || 1);
      const lab = W < 420 && d.label.length > 6 ? d.label.slice(0, 6) + '…' : d.label;
      return `<text x="${L - 10}" y="${yy + rowH / 2 + 4}" text-anchor="end" class="c-lab">${h(lab)}</text>
<rect x="${L}" y="${yy + (rowH - bh) / 2}" width="${W - L - R}" height="${bh}" class="c-track"/>
<rect x="${L}" y="${yy + (rowH - bh) / 2}" width="${Math.max(1, w)}" height="${bh}" fill="${d.color || C.forest}" ${tipAttr(`${d.label}：${fmt(d.value)} ${o.unit || ''}`)}/>
<text x="${L + w + 8}" y="${yy + rowH / 2 + 4}" class="c-val">${fmt(d.value)}</text>`;
    }).join('');
  }, { ...o, height });
}

/* ---------- 甜甜圈 ---------- */
export function donutChart(el: HTMLElement, items: { label: string; value: number; color?: string }[], o: Opts & { center?: string } = {}) {
  const cols = items.map((d, i) => d.color || SERIES[i % SERIES.length]);
  return mount(el, items.map((d, i) => ({ name: `${d.label}`, color: cols[i] })), (W, H) => {
    const total = items.reduce((a, d) => a + d.value, 0);
    if (!total) return emptyMsg(W, H, o.empty);
    const cx = W / 2, cy = H / 2, r = Math.min(W, H) / 2 - 8, ir = r * 0.62;
    let a0 = -Math.PI / 2, s = '';
    items.forEach((d, i) => {
      if (!d.value) return;
      const a1 = a0 + (d.value / total) * Math.PI * 2 - (items.length > 1 ? 0.012 : 0);
      const large = a1 - a0 > Math.PI ? 1 : 0;
      const p = (a: number, rr: number) => `${cx + Math.cos(a) * rr},${cy + Math.sin(a) * rr}`;
      const full = d.value === total;
      s += full
        ? `<circle cx="${cx}" cy="${cy}" r="${(r + ir) / 2}" fill="none" stroke="${cols[i]}" stroke-width="${r - ir}" ${tipAttr(`${d.label}：${fmt(d.value)} ${o.unit || ''}（100%）`)}/>`
        : `<path d="M${p(a0, r)} A${r},${r} 0 ${large} 1 ${p(a1, r)} L${p(a1, ir)} A${ir},${ir} 0 ${large} 0 ${p(a0, ir)}Z" fill="${cols[i]}" ${tipAttr(`${d.label}：${fmt(d.value)} ${o.unit || ''}（${fmt((d.value / total) * 100, 1)}%）`)}/>`;
      a0 = a1 + (items.length > 1 ? 0.012 : 0);
    });
    return s + `<text x="${cx}" y="${cy + 2}" text-anchor="middle" class="c-big">${h(o.center ?? fmt(total))}</text><text x="${cx}" y="${cy + 22}" text-anchor="middle" class="c-tick">${h(o.unit || '')}</text>`;
  }, o);
}

/* ---------- 散佈圖 ---------- */
export function scatterChart(el: HTMLElement, pts: { x: number; y: number; label?: string }[], o: Opts & { xUnit: string; yUnit: string; color?: string; xName: string }) {
  return mount(el, [], (W, H) => {
    if (!pts.length) return emptyMsg(W, H, o.empty);
    const L = 44, R = 14, T = 26, B = H - 34;
    const xr = range(Math.min(...pts.map((p) => p.x)), Math.max(...pts.map((p) => p.x)));
    const { max, step } = nice(Math.max(...pts.map((p) => p.y)));
    const { y, g } = yAxis(W, T, B, L, R, 0, max, step, o.yUnit);
    const x = (v: number) => L + ((v - xr.lo) / (xr.hi - xr.lo)) * (W - L - R);
    let s = g + ticks(xr.lo, xr.hi, xr.step).map((t) => `<text x="${x(t)}" y="${B + 18}" text-anchor="middle" class="c-tick">${num(t)}</text>`).join('');
    s += `<text x="${W - R}" y="${H - 2}" text-anchor="end" class="c-unit">${h(o.xName)}（${h(o.xUnit)}）</text>`;
    // 簡單線性趨勢（僅示範）
    const n = pts.length, mx = pts.reduce((a, p) => a + p.x, 0) / n, my = pts.reduce((a, p) => a + p.y, 0) / n;
    const sxx = pts.reduce((a, p) => a + (p.x - mx) ** 2, 0);
    if (n > 2 && sxx > 0) {
      const b = pts.reduce((a, p) => a + (p.x - mx) * (p.y - my), 0) / sxx, a = my - b * mx;
      const yy = (v: number) => y(Math.max(0, Math.min(max, a + b * v)));
      s += `<line x1="${x(xr.lo)}" y1="${yy(xr.lo)}" x2="${x(xr.hi)}" y2="${yy(xr.hi)}" stroke="${C.ink2}" stroke-dasharray="4 5" stroke-width="1.2"/>`;
    }
    s += pts.map((p) => `<circle cx="${x(p.x)}" cy="${y(p.y)}" r="5.5" fill="${o.color || C.forest}" fill-opacity=".55" stroke="${o.color || C.forest}" ${tipAttr(`${p.label ? p.label + '\n' : ''}${o.xName}：${p.x} ${o.xUnit}\n觀察數量：${p.y} ${o.yUnit}`)}/>`).join('');
    return s;
  }, o);
}

/** 皮爾森相關係數（資料解讀用） */
export function corr(pts: { x: number; y: number }[]) {
  const n = pts.length; if (n < 3) return 0;
  const mx = pts.reduce((a, p) => a + p.x, 0) / n, my = pts.reduce((a, p) => a + p.y, 0) / n;
  let sxy = 0, sxx = 0, syy = 0;
  pts.forEach((p) => { sxy += (p.x - mx) * (p.y - my); sxx += (p.x - mx) ** 2; syy += (p.y - my) ** 2; });
  return sxx && syy ? sxy / Math.sqrt(sxx * syy) : 0;
}
