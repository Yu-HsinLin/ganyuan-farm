import { products, productCategories, getProduct } from '../data/products';
import { h, icon, tag, photoOr, openModal, initReveal } from '../lib/ui';

export function productDetail(id: string) {
  const p = getProduct(id);
  if (!p) return;
  openModal(`<article class="pd">
    <div class="pd-art">${photoOr(p.image, p.art, `${p.name}${p.proposal ? '概念示意' : '實拍照片'}`)}<p class="cap">${p.proposal ? '提案商品概念示意，尚未販售' : '農園紅薏仁實拍照片'}</p></div>
    <div class="pd-body">
      <p class="meta">${h(p.category)}　${p.proposal ? tag('proposal') : tag('real')}</p>
      <h3>${h(p.name)} <em>${h(p.nameEn)}</em></h3>
      <p class="lead">${h(p.summary)}</p>
      <ul class="feat">${p.features.map((f) => `<li>${icon('leaf', 16)}${h(f)}</li>`).join('')}</ul>
      <dl class="kv">
        <dt>產品規格</dt><dd>${h(p.spec)}</dd><dt>供應狀態</dt><dd>${h(p.status)}</dd>
        <dt>食用方式</dt><dd>${h(p.usage)}</dd><dt>保存方式</dt><dd>${h(p.storage)}</dd>
      </dl>
      <section class="farm2table"><p class="eyebrow">From farm to table</p><h4>從土地到餐桌</h4><p>${h(p.story)}</p></section>
    </div></article>`, p.name);
}

export default {
  title: '自然好物',
  html: () => {
    const hero = products.find((p) => p.featured)!;
    return `
<section class="page-hero band">
  <p class="eyebrow">NATURAL PRODUCTS</p>
  <h1>不完美的自然好物。</h1>
  <p class="lead">大小不一、顏色深淺不同，卻是這片土地最誠實的樣子。本站僅展示產品資訊，不提供線上購買。</p>
  <p class="notice">${icon('info', 16)} 紅薏仁為農園商品，規格、售價與供應情況請洽農園；手工餅與 ESG 禮盒為<strong>提案構想，尚未販售</strong>。</p>
</section>
<section class="band pfeature reveal">
  <div class="pf-art">${photoOr(hero.image, hero.art, '農園紅薏仁實拍照片')}</div>
  <div class="pf-text">
    <p class="eyebrow">Signature grain</p>
    <h2>${h(hero.name)}</h2>
    <p class="lead">${h(hero.story)}</p>
    <dl class="kv"><dt>規格</dt><dd>${h(hero.spec)}</dd><dt>供應</dt><dd>${h(hero.status)}</dd></dl>
    <button class="btn" data-product="${hero.id}">查看產品資訊 ${icon('arrow')}</button>
  </div>
</section>
<section class="band">
  <div class="pfilter">
    <div class="seg small" role="tablist" aria-label="產品分類">${productCategories.map((c, i) => `<button data-cat="${h(c)}" aria-selected="${i === 0}">${h(c)}</button>`).join('')}</div>
    <label class="search">${icon('search')}<input id="p-q" type="search" placeholder="搜尋產品名稱或特色" aria-label="搜尋產品"></label>
  </div>
  <div id="p-grid" class="pgrid"></div>
</section>`;
  },
  mount(root: HTMLElement) {
    const s = { cat: '全部', q: '' };
    const grid = root.querySelector('#p-grid') as HTMLElement;
    const render = () => {
      const q = s.q.trim().toLowerCase();
      const list = products.filter((p) => (s.cat === '全部' || p.category === s.cat) && (!q || [p.name, p.nameEn, p.summary, ...p.features].join(' ').toLowerCase().includes(q)));
      grid.innerHTML = list.length ? list.map((p) => `<article class="pitem">
        <button class="pitem-art" data-product="${p.id}" aria-label="查看 ${h(p.name)}">${photoOr(p.image, p.art, `${p.name}${p.proposal ? '概念示意' : '實拍照片'}`)}</button>
        <p class="meta">${h(p.category)} ${p.proposal ? tag('proposal') : ''}</p>
        <h3>${h(p.name)} <em>${h(p.nameEn)}</em></h3>
        <p>${h(p.summary)}</p>
        <p class="pitem-foot"><span>${h(p.status)}</span><button class="btn-text" data-product="${p.id}">查看產品資訊 ${icon('arrow', 16)}</button></p>
      </article>`).join('') : '<p class="empty">找不到符合的產品，試試其他關鍵字。</p>';
    };
    render();
    root.addEventListener('click', (e) => {
      const t = e.target as HTMLElement;
      const c = t.closest<HTMLElement>('[data-cat]');
      if (c) { s.cat = c.dataset.cat!; root.querySelectorAll('[data-cat]').forEach((b) => b.setAttribute('aria-selected', String(b === c))); render(); return; }
      const p = t.closest<HTMLElement>('[data-product]');
      if (p) productDetail(p.dataset.product!);
    });
    (root.querySelector('#p-q') as HTMLInputElement).addEventListener('input', (e) => { s.q = (e.target as HTMLInputElement).value; render(); });
    initReveal(root);
  },
};
