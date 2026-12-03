import './styles.css';
import { siteConfig } from './data/siteConfig';
import { h, icon, closeModal, initReveal } from './lib/ui';
import { hideTip } from './lib/charts';
import home from './pages/home';
import story from './pages/story';
import map from './pages/map';
import market from './pages/market';
import products from './pages/products';
import insights from './pages/insights';
import sustainability from './pages/sustainability';
import trace from './pages/trace';

type Page = { title: string; html: () => string; mount?: (root: HTMLElement) => void | (() => void) };

// 路由：使用 #名稱（如 #map），可直接部署於任何靜態主機，不需伺服器端設定
const routes: Record<string, Page> = { home, story, map, market, products, insights, sustainability, trace };
const navItems: [string, string, string][] = [
  ['home', '首頁', 'Home'], ['story', '關於農園', 'Our Story'], ['map', '螢火蟲地圖', 'Firefly Map'], ['market', '農園市集', 'Market'],
  ['products', '自然好物', 'Products'], ['insights', '數據洞察', 'Insights'], ['sustainability', '永續共好', 'Sustainability'],
];

const social = (url: string, ic: string, label: string) =>
  url ? `<a class="soc" href="${h(url)}" target="_blank" rel="noopener noreferrer" aria-label="${label}">${icon(ic, 20)}</a>`
    : `<span class="soc is-pending" title="${label}：待設定" aria-label="${label}（待設定）">${icon(ic, 20)}</span>`;

function shell() {
  const c = siteConfig.contact;
  const pending = '<span class="pend">待農園提供</span>';
  document.querySelector('#app')!.innerHTML = `
<button class="skip" id="skip">跳到主要內容</button>
<header class="nav" id="nav">
  <a class="brand" href="#home" aria-label="${h(siteConfig.name)} 首頁">
    <svg class="brand-mark" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="19" fill="none" stroke="currentColor" stroke-width="1.2"/><path d="M20 31c0-8 2-14 8-19-1 8-4 14-8 19Zm0 0c0-6-2-10-7-13 0 6 3 10 7 13Z" fill="currentColor"/><circle cx="29" cy="11" r="2" fill="#E8D27A"/></svg>
    <span><b>${h(siteConfig.name)}</b><small>${h(siteConfig.slogan)}</small></span>
  </a>
  <nav class="nav-links" id="nav-links" aria-label="主要導覽">
    ${navItems.map(([k, zh, en]) => `<a href="#${k}" data-nav="${k}"><span>${zh}</span><small>${en}</small></a>`).join('')}
    <div class="nav-soc">${social(siteConfig.facebookUrl, 'fb', 'Facebook')}${social(siteConfig.youtubeUrl, 'yt', 'YouTube')}</div>
  </nav>
  <button class="burger" id="burger" aria-label="開啟選單" aria-expanded="false" aria-controls="nav-links">${icon('menu', 24)}</button>
</header>
<main id="main" tabindex="-1"></main>
<footer class="footer">
  <div class="ft-top">
    <div class="ft-brand"><p class="ft-name">${h(siteConfig.name)}</p><p class="ft-slogan">${siteConfig.sloganLines.map(h).join('<br>')}</p>
      <div class="ft-soc">${social(siteConfig.facebookUrl, 'fb', 'Facebook')}${social(siteConfig.youtubeUrl, 'yt', 'YouTube')}</div></div>
    <nav class="ft-col" aria-label="網站快速連結"><p class="ft-h">Explore</p>${navItems.map(([k, zh]) => `<a href="#${k}">${zh}</a>`).join('')}<a href="#trace">永續數位履歷（示意）</a></nav>
    <div class="ft-col"><p class="ft-h">Contact</p>
      <p>${icon('pin', 16)} 地址：${c.address ? h(c.address) : pending}</p>
      <p>${icon('mail', 16)} Email：${c.email ? `<a href="mailto:${h(c.email)}">${h(c.email)}</a>` : pending}</p>
      <p>${icon('phone', 16)} 電話：${c.phone ? h(c.phone) : pending}</p>
      <p>Facebook：${siteConfig.facebookUrl ? `<a href="${h(siteConfig.facebookUrl)}" target="_blank" rel="noopener">粉絲專頁</a>` : '<span class="pend">待設定</span>'}　YouTube：${siteConfig.youtubeUrl ? `<a href="${h(siteConfig.youtubeUrl)}" target="_blank" rel="noopener">頻道</a>` : '<span class="pend">待設定</span>'}</p>
    </div>
    <div class="ft-col"><p class="ft-h">About the data</p>
      <p><b>生態資料說明：</b>螢火蟲分布位置與觀察數據皆為模擬資料，僅供競賽功能展示，並非實際棲地調查結果。</p>
      <p><b>${h(siteConfig.project.name)}：</b>由臺北大學學生團隊協助農園優化品牌形象與數位資訊呈現，並提出產銷資訊、MR 教育與 ESG 循環禮盒等永續共創構想。</p>
    </div>
  </div>
  <div class="ft-bottom"><p>${h(siteConfig.project.note)}</p><p>地圖資料 © OpenStreetMap contributors · 插畫為情境示意</p></div>
</footer>`;
}

let cleanup: (() => void) | void;
let current = '';
function route() {
  const key = location.hash.slice(1);
  const page = routes[key] ? key : 'home';
  if (page === current && key) return;
  current = page;
  if (typeof cleanup === 'function') cleanup();
  closeModal(); hideTip();
  const main = document.querySelector('#main') as HTMLElement;
  main.innerHTML = routes[page].html();
  main.dataset.page = page;
  document.body.dataset.page = page;
  document.title = `${routes[page].title}｜${siteConfig.name}`;
  document.querySelectorAll('[data-nav]').forEach((a) => a.toggleAttribute('aria-current', (a as HTMLElement).dataset.nav === (page === 'trace' ? 'sustainability' : page)));
  setMenu(false);
  window.scrollTo(0, 0);
  cleanup = routes[page].mount?.(main);
  initReveal(main);
  onScroll();
}

const setMenu = (open: boolean) => {
  document.body.classList.toggle('menu-open', open);
  const b = document.querySelector('#burger');
  b?.setAttribute('aria-expanded', String(open));
  if (b) b.innerHTML = icon(open ? 'close' : 'menu', 24);
};

function onScroll() {
  const nav = document.querySelector('#nav')!;
  nav.classList.toggle('solid', current !== 'home' || window.scrollY > 40);
}

shell();
document.querySelector('#skip')!.addEventListener('click', () => (document.querySelector('#main') as HTMLElement).focus());
document.querySelector('#burger')!.addEventListener('click', () => setMenu(!document.body.classList.contains('menu-open')));
window.addEventListener('scroll', onScroll, { passive: true });
window.addEventListener('hashchange', route);
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });
route();
