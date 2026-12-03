// 共用 UI 工具：跳脫、資料標籤、圖示、插畫、捲動動畫、對話視窗。
import { dataLabels, siteConfig } from '../data/siteConfig';

export const h = (v: unknown): string =>
  String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c] as string));

export const fmt = (n: number, d = 0) => n.toLocaleString('zh-TW', { maximumFractionDigits: d, minimumFractionDigits: d });

export const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** 資料標示徽章 */
export const tag = (key: keyof typeof dataLabels) => {
  const l = dataLabels[key];
  return `<span class="dtag dtag-${l.tone}">${l.text}</span>`;
};

/** 外部連結：網址空白時顯示「待設定」而不是假連結 */
export function extLink(url: string, label: string, cls = 'btn-line') {
  if (!url) return `<span class="${cls} is-pending" aria-disabled="true">${h(label)}<small>待設定</small></span>`;
  return `<a class="${cls}" href="${h(url)}" target="_blank" rel="noopener noreferrer">${h(label)} ${icon('arrow')}</a>`;
}

export function sectionHead(en: string, zh: string, extra = '') {
  return `<header class="shead"><p class="eyebrow">${h(en)}</p><h2>${zh}</h2>${extra}</header>`;
}

export function photoOr(src: string, kind: string, alt: string) {
  return src ? `<img src="${h(src)}" alt="${h(alt)}" loading="lazy">` : art(kind, alt);
}

/* ---------- Icons (線條圖示，Lucide 風格) ---------- */
const P: Record<string, string> = {
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  fb: '<path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v7h4v-7h3l1-4h-4V8.5c0-.3.2-.5.5-.5Z"/>',
  yt: '<rect x="2.5" y="5.5" width="19" height="13" rx="3.5"/><path d="m10 9.5 5 2.5-5 2.5z" fill="currentColor"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  close: '<path d="M6 6l12 12M18 6 6 18"/>',
  pin: '<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z"/><circle cx="12" cy="9.5" r="2.5"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  left: '<path d="m15 6-6 6 6 6"/>',
  right: '<path d="m9 6 6 6-6 6"/>',
  reset: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>',
  leaf: '<path d="M5 19c0-8 5-14 15-15-1 10-7 15-15 15Z"/><path d="M5 19 13 11"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>',
  layers: '<path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 13 9 5 9-5"/>',
  dot: '<circle cx="12" cy="12" r="4"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z"/>',
};
export const icon = (n: string, size = 18) =>
  `<svg class="ico" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n] || ''}</svg>`;

/* ---------- 插畫 ---------- */
function rng(seed: number) {
  let s = seed >>> 0;
  return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
}

const seedDefs = `
<radialGradient id="gSeed" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#C98068"/><stop offset=".6" stop-color="#A65D45"/><stop offset="1" stop-color="#6E3829"/></radialGradient>
<radialGradient id="gGlow"><stop offset="0" stop-color="#FFF6C8"/><stop offset=".25" stop-color="#E8D27A" stop-opacity=".9"/><stop offset="1" stop-color="#E8D27A" stop-opacity="0"/></radialGradient>`;

function seeds(n: number, cx: number, cy: number, rx: number, ry: number, seed: number, scale = 1) {
  const r = rng(seed);
  let out = '';
  for (let i = 0; i < n; i++) {
    const a = r() * Math.PI * 2, d = Math.sqrt(r());
    const x = cx + Math.cos(a) * rx * d, y = cy + Math.sin(a) * ry * d;
    const w = (5 + r() * 3) * scale, hgt = (3.6 + r() * 1.8) * scale, rot = r() * 180;
    out += `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="${w.toFixed(1)}" ry="${hgt.toFixed(1)}" transform="rotate(${rot.toFixed(0)} ${x.toFixed(1)} ${y.toFixed(1)})" fill="url(#gSeed)"/>`;
  }
  return out;
}

/** 紅薏仁植株（以 <use> 重複） */
const coixPlant = `<g id="coix">
<path d="M0 0 C 4 -60 -6 -130 10 -210" stroke="#3E5A3F" stroke-width="3" fill="none"/>
<path d="M2 -40 C 30 -70 60 -80 92 -78" stroke="#5E7A55" stroke-width="7" fill="none" stroke-linecap="round" opacity=".85"/>
<path d="M0 -90 C -28 -120 -58 -126 -88 -120" stroke="#6F8A5E" stroke-width="6" fill="none" stroke-linecap="round" opacity=".85"/>
<path d="M6 -150 C 30 -170 44 -190 50 -214" stroke="#5E7A55" stroke-width="5" fill="none" stroke-linecap="round" opacity=".9"/>
<g fill="url(#gSeed)"><ellipse cx="12" cy="-206" rx="5" ry="7"/><ellipse cx="20" cy="-192" rx="5" ry="7"/><ellipse cx="6" cy="-186" rx="5" ry="7"/><ellipse cx="16" cy="-174" rx="4.5" ry="6.5"/><ellipse cx="-4" cy="-170" rx="4.5" ry="6.5"/><ellipse cx="26" cy="-178" rx="4" ry="6"/></g>
</g>`;

export function heroScene() {
  return `<svg class="art art-hero" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" role="img" aria-label="晨光下的農田與紅薏仁插畫（情境示意）">
<defs>${seedDefs}
<linearGradient id="hSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F7F4EA"/><stop offset=".7" stop-color="#EFE6D2"/><stop offset="1" stop-color="#E8DFCD"/></linearGradient>
<radialGradient id="hSun" cx=".72" cy=".28" r=".35"><stop offset="0" stop-color="#F6E8B6" stop-opacity=".95"/><stop offset="1" stop-color="#F6E8B6" stop-opacity="0"/></radialGradient>
<linearGradient id="hField" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9DAA84"/><stop offset="1" stop-color="#6F8460"/></linearGradient>
${coixPlant}</defs>
<rect width="1600" height="900" fill="url(#hSky)"/><rect width="1600" height="900" fill="url(#hSun)"/>
<path d="M0 470 C 180 400 300 430 460 380 S 760 330 900 380 S 1200 300 1360 350 S 1560 360 1600 340 V 900 H 0Z" fill="#C9CFB4" opacity=".75"/>
<path d="M0 540 C 200 480 380 520 560 470 S 900 450 1080 490 S 1400 430 1600 470 V 900 H0Z" fill="#AEB896"/>
<path d="M0 600 C 300 560 600 590 900 560 S 1400 570 1600 550 V 900 H0Z" fill="url(#hField)"/>
<g stroke="#5E7351" stroke-width="2" opacity=".35" fill="none">
${Array.from({ length: 14 }, (_, i) => `<path d="M${-200 + i * 140} 900 C ${300 + i * 60} 700 ${600 + i * 40} 620 ${700 + i * 35} 585"/>`).join('')}
</g>
<path d="M0 760 C 300 720 700 740 1000 720 S 1500 700 1600 710 V 900 H0Z" fill="#5C7550" opacity=".55"/>
<g opacity=".95">
${[[1040, 900, 1.25], [1120, 905, 1.6], [1210, 900, 1.35], [1290, 910, 1.8], [1380, 900, 1.45], [1470, 905, 1.95], [1550, 900, 1.5], [980, 905, 1.05], [900, 900, .85]]
  .map(([x, y, s]) => `<use href="#coix" transform="translate(${x} ${y}) scale(${s})"/>`).join('')}
</g>
<g fill="#344C36" opacity=".55">${Array.from({ length: 70 }, (_, i) => { const x = i * 23 + (i % 3) * 5; const ht = 26 + ((i * 37) % 30); return `<path d="M${x} 900 q 3 -${ht} ${(i % 2 ? 6 : -4)} -${ht + 8} q -1 ${ht / 2} 4 ${ht + 8}Z"/>`; }).join('')}</g>
</svg>`;
}

export function art(kind: string, alt = '') {
  const label = alt || '情境示意插畫';
  const open = (bg: string) =>
    `<svg class="art" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${h(label)}"><defs>${seedDefs}${coixPlant}</defs><rect width="400" height="300" fill="${bg}"/>`;
  switch (kind) {
    case 'grain':
      return `${open('#E8DFCD')}<ellipse cx="200" cy="250" rx="160" ry="22" fill="#D7CBB2"/>
<path d="M70 165 Q 200 330 330 165Z" fill="#F7F4EA" stroke="#CFC3A8"/><ellipse cx="200" cy="165" rx="130" ry="34" fill="#F1EBDD" stroke="#CFC3A8"/>
${seeds(120, 200, 160, 118, 24, 7, 1.15)}${seeds(14, 330, 255, 50, 14, 9)}${seeds(8, 60, 262, 40, 10, 11)}</svg>`;
    case 'powder':
      return `${open('#EFE6D2')}<ellipse cx="200" cy="262" rx="170" ry="18" fill="#DDD1B8"/>
<path d="M120 255 Q 200 120 290 255Z" fill="#C99A7E"/><path d="M150 255 Q 205 150 260 255Z" fill="#D9AE92" opacity=".7"/>
<path d="M250 120 L 350 240" stroke="#9C7A55" stroke-width="10" stroke-linecap="round"/><ellipse cx="248" cy="116" rx="22" ry="14" fill="#B08A61"/>
${seeds(10, 90, 250, 50, 10, 3)}</svg>`;
    case 'tea':
      return `${open('#E8DFCD')}<ellipse cx="200" cy="262" rx="150" ry="16" fill="#D7CBB2"/>
<path d="M130 110 h140 l-14 145 h-112z" fill="#F7F4EA" opacity=".55" stroke="#B9AE95"/><path d="M137 150 h126 l-10 102 h-106z" fill="#C88A4E" opacity=".85"/>
<ellipse cx="200" cy="150" rx="63" ry="7" fill="#D9A062"/>${seeds(9, 200, 230, 40, 12, 5, .8)}${seeds(16, 320, 250, 46, 12, 15)}
<path d="M185 100 q 10 -20 0 -40 M215 100 q 10 -20 0 -40" stroke="#B9AE95" stroke-width="3" fill="none" stroke-linecap="round" opacity=".6"/></svg>`;
    case 'imperfect': {
      const r = rng(21);
      let pieces = '';
      for (let i = 0; i < 60; i++) {
        const x = 30 + r() * 340, y = 40 + r() * 230, s = .5 + r() * 1.3, rot = r() * 180;
        pieces += r() > .55
          ? `<path d="M${x} ${y} a ${6 * s} ${4 * s} 0 0 1 ${12 * s} 0 l ${-4 * s} ${3 * s}z" fill="url(#gSeed)" transform="rotate(${rot.toFixed(0)} ${x.toFixed(0)} ${y.toFixed(0)})"/>`
          : `<ellipse cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" rx="${(5 * s).toFixed(1)}" ry="${(3.5 * s).toFixed(1)}" fill="url(#gSeed)" transform="rotate(${rot.toFixed(0)} ${x.toFixed(0)} ${y.toFixed(0)})"/>`;
      }
      return `${open('#EDE5D3')}<g stroke="#DCD2BC" stroke-width="1">${Array.from({ length: 30 }, (_, i) => `<path d="M0 ${i * 10} H400"/>`).join('')}</g>${pieces}</svg>`;
    }
    case 'cookie':
      return `${open('#EFE6D2')}<rect x="60" y="80" width="200" height="160" fill="#C8A27C"/><rect x="60" y="80" width="200" height="40" fill="#B38C66"/><rect x="150" y="80" width="20" height="160" fill="#344C36"/>
${[[290, 210], [330, 170], [300, 130]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="36" fill="#D9A877"/><circle cx="${x}" cy="${y}" r="36" fill="none" stroke="#B9875A" stroke-width="3"/>${seeds(7, x, y, 22, 22, 30 + i, .6)}`).join('')}</svg>`;
    case 'night':
      return nightArt(open);
    case 'market':
      return `${open('#F1EBDD')}<g>${Array.from({ length: 8 }, (_, i) => `<path d="M${i * 50} 40 h50 v40 q -25 18 -50 0z" fill="${i % 2 ? '#F7F4EA' : '#344C36'}"/>`).join('')}</g>
<rect x="40" y="190" width="320" height="16" fill="#8D6B4A"/><rect x="60" y="206" width="10" height="94" fill="#7A5B3E"/><rect x="330" y="206" width="10" height="94" fill="#7A5B3E"/>
<path d="M80 190 q 50 -60 100 0z" fill="#B48E62"/>${seeds(30, 130, 172, 40, 10, 41)}<path d="M220 190 q 50 -60 100 0z" fill="#B48E62"/>${seeds(30, 270, 172, 40, 10, 42)}</svg>`;
    case 'class':
      return `${open('#E8DFCD')}<rect y="200" width="400" height="100" fill="#8C7356"/><path d="M0 200 Q 200 185 400 200" fill="#A58A68"/>
<path d="M200 205 C 198 170 205 140 200 110" stroke="#4F6B47" stroke-width="5" fill="none"/><path d="M200 150 C 170 120 140 125 125 135 C 150 155 180 160 200 150Z" fill="#82936C"/><path d="M201 130 C 230 95 262 98 278 108 C 255 132 222 138 201 130Z" fill="#6F8A5E"/>
<g fill="none" stroke="#344C36" stroke-width="1.5" opacity=".5"><circle cx="200" cy="150" r="70" stroke-dasharray="4 6"/><circle cx="200" cy="150" r="105" stroke-dasharray="2 8"/></g></svg>`;
    case 'gift':
      return `${open('#EFE6D2')}<ellipse cx="200" cy="262" rx="150" ry="14" fill="#DDD1B8"/><rect x="95" y="120" width="210" height="140" fill="#F7F4EA" stroke="#CFC3A8"/><rect x="95" y="120" width="210" height="34" fill="#344C36"/>
<rect x="188" y="120" width="24" height="140" style="fill:var(--c,#A65D45)"/><path d="M200 120 C 170 80 140 95 160 118 Z M200 120 C 230 80 260 95 240 118Z" style="fill:var(--c,#A65D45)"/><circle cx="270" cy="200" r="6" fill="url(#gGlow)"/><circle cx="130" cy="215" r="4" fill="url(#gGlow)"/></svg>`;
    case 'culture':
      return `${open('#E8DFCD')}<circle cx="290" cy="110" r="46" fill="#F3E6B8"/>
<path d="M0 220 C 80 160 160 190 240 150 S 360 170 400 150 V300 H0Z" fill="#82936C"/><path d="M0 250 C 120 220 260 245 400 225 V300 H0Z" fill="#344C36"/>
<g stroke="#F7F4EA" stroke-width="2" opacity=".6" fill="none">${Array.from({ length: 6 }, (_, i) => `<path d="M${20 + i * 64} 285 l 18 -18 l 18 18"/>`).join('')}</g></svg>`;
    case 'farm':
      return `${open('#F1EBDD')}<circle cx="300" cy="80" r="34" fill="#F3E6B8"/>
<path d="M0 150 C 90 110 180 135 260 105 S 370 110 400 100 V300 H0Z" fill="#C9CFB4"/><path d="M0 185 C 120 160 260 180 400 160 V300 H0Z" fill="#9DAA84"/>
<g stroke="#6F8460" stroke-width="2" fill="none" opacity=".7">${Array.from({ length: 9 }, (_, i) => `<path d="M${-60 + i * 60} 300 C ${40 + i * 40} 240 ${120 + i * 30} 200 ${150 + i * 25} 182"/>`).join('')}</g>
<g transform="translate(70 128)"><rect x="0" y="22" width="56" height="36" fill="#F7F4EA" stroke="#B9AE95"/><path d="M-6 24 L28 0 L62 24Z" fill="#A65D45"/><rect x="22" y="38" width="12" height="20" fill="#344C36"/></g>
<path d="M0 300 C 40 270 60 240 70 236 M380 300 C 360 270 350 250 340 246" stroke="#344C36" stroke-width="3" fill="none"/></svg>`;
    case 'field':
    default:
      return `${open('#EFE6D2')}<rect y="150" width="400" height="150" fill="#9DAA84"/>
<g stroke="#6F8460" stroke-width="2" fill="none">${Array.from({ length: 12 }, (_, i) => `<path d="M${-120 + i * 55} 300 L ${150 + i * 10} 150"/>`).join('')}</g>
<path d="M0 150 C 100 120 200 140 280 115 S 380 120 400 110 V150 H0Z" fill="#B9C2A4"/>
${[[60, 300, .9], [120, 310, 1.1], [300, 305, 1.2], [360, 300, .95]].map(([x, y, s]) => `<use href="#coix" transform="translate(${x} ${y}) scale(${s})"/>`).join('')}</svg>`;
  }
}

function nightArt(open: (bg: string) => string) {
  const r = rng(77);
  const glows = Array.from({ length: 16 }, () => `<circle cx="${(20 + r() * 360).toFixed(0)}" cy="${(70 + r() * 170).toFixed(0)}" r="${(5 + r() * 7).toFixed(1)}" fill="url(#gGlow)"/>`).join('');
  return `${open('#192E27')}<path d="M0 170 C 90 120 190 150 260 120 S 370 130 400 115 V300 H0Z" fill="#22392F"/>
<path d="M0 220 C 120 190 250 215 400 195 V300 H0Z" fill="#14251F"/>
<g fill="#0F1D18">${Array.from({ length: 40 }, (_, i) => `<path d="M${i * 10} 300 q 2 -${30 + (i * 13) % 26} ${i % 2 ? 6 : -4} -${40 + (i * 13) % 26} q 0 20 5 ${40 + (i * 13) % 26}Z"/>`).join('')}</g>${glows}</svg>`;
}

/* ---------- 螢火蟲漂浮光點（僅用於生態區塊） ---------- */
export function fireflies(n = 14, seed = 3) {
  const r = rng(seed);
  return `<div class="flies" aria-hidden="true">${Array.from({ length: n }, () => {
    const x = (r() * 100).toFixed(1), y = (15 + r() * 75).toFixed(1), d = (9 + r() * 10).toFixed(1), dl = (-r() * 12).toFixed(1), s = (3 + r() * 4).toFixed(1);
    return `<i style="left:${x}%;top:${y}%;--d:${d}s;--dl:${dl}s;--s:${s}px"></i>`;
  }).join('')}</div>`;
}

/* ---------- 捲動顯示 ---------- */
let io: IntersectionObserver | null = null;
export function initReveal(root: ParentNode = document) {
  const els = root.querySelectorAll('.reveal:not(.in)');
  if (reducedMotion() || !('IntersectionObserver' in window)) { els.forEach((e) => e.classList.add('in')); return; }
  io?.disconnect();
  io = new IntersectionObserver((entries) => entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('in'); io!.unobserve(en.target); } }), { rootMargin: '0px 0px -8% 0px' });
  els.forEach((e) => io!.observe(e));
}

/** 統計數字動畫 */
export function countUp(root: ParentNode = document) {
  root.querySelectorAll<HTMLElement>('[data-count]').forEach((el) => {
    const target = Number(el.dataset.count);
    if (reducedMotion() || !isFinite(target)) { el.textContent = fmt(target); return; }
    const t0 = performance.now(), dur = 900;
    const step = (t: number) => { const p = Math.max(0, Math.min(1, (t - t0) / dur)); el.textContent = fmt(Math.round(target * (1 - (1 - p) ** 3))); if (p < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  });
}

/* ---------- 對話視窗 ---------- */
export function openModal(html: string, label = '詳細資訊') {
  closeModal();
  const wrap = document.createElement('div');
  wrap.className = 'modal';
  wrap.innerHTML = `<div class="modal-bg" data-close></div><div class="modal-box" role="dialog" aria-modal="true" aria-label="${h(label)}"><button class="modal-x" data-close aria-label="關閉">${icon('close', 22)}</button>${html}</div>`;
  document.body.appendChild(wrap);
  document.body.classList.add('locked');
  const prev = document.activeElement as HTMLElement | null;
  wrap.addEventListener('click', (e) => { if ((e.target as HTMLElement).closest('[data-close]')) closeModal(); });
  const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') closeModal(); };
  document.addEventListener('keydown', onKey);
  (wrap as any)._cleanup = () => { document.removeEventListener('keydown', onKey); prev?.focus?.(); };
  wrap.querySelector<HTMLElement>('.modal-x')?.focus();
  requestAnimationFrame(() => wrap.classList.add('show'));
  return wrap;
}
export function closeModal() {
  document.querySelectorAll('.modal').forEach((m) => { (m as any)._cleanup?.(); m.remove(); });
  document.body.classList.remove('locked');
}

export const siteName = siteConfig.name;
