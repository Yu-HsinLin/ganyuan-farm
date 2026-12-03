// 永續數位履歷：禮盒外盒 QR Code 掃描後開啟的頁面（示意）
import { passportDemo as d, giftProposal } from '../data/sustainabilityData';
import { h, icon, tag, fmt, fireflies, initReveal, countUp } from '../lib/ui';
import { sbtBadge, qrConcept } from './sustainability';

const BADGE_KEY = 'ganyuan-eco-badge-v1';
export function badgeDate(): string {
  try { return localStorage.getItem(BADGE_KEY) || ''; } catch { return ''; }
}

const badgeHtml = (date: string) => `<div class="eco-badge">${sbtBadge('FIREFLY GUARDIAN')}<div><p class="eyebrow">Digital eco badge</p><h3>守護柑園火金姑</h3><p>領取日期 <span class="num">${h(date)}</span></p></div></div>`;

export default {
  title: '永續數位履歷',
  html: () => `
<section class="page-hero band pass-hero">
  <div class="pass-head">
    <div>
      <p class="eyebrow">SUSTAINABILITY PASSPORT</p>
      <h1>這一盒，從哪裡來？</h1>
      <p class="lead">${h(giftProposal.theme)}｜掃描禮盒外盒 QR Code 後看到的永續數位履歷。</p>
      <dl class="kv pass-id"><dt>禮盒編號</dt><dd class="num">${h(d.boxId)}</dd><dt>禮盒系列</dt><dd>${h(d.season)}</dd><dt>原料批次</dt><dd class="num">${h(d.farm.batch)}</dd></dl>
    </div>
    <div class="pass-qr">${qrConcept()}<p class="cap">QR Code 概念示意（不可掃描）</p></div>
  </div>
  <p class="notice">${icon('info', 16)} 本頁為<strong>提案示意</strong>：批次、檢驗與影響力數字皆為示意資料，合作庇護工場尚未確定，不代表實際檢驗或認證結果。</p>
  <nav class="subnav" aria-label="履歷"><button data-jump="p-farm">農園端</button><button data-jump="p-shop">工場端</button><button data-jump="p-impact">影響力端</button><button data-jump="p-sbt">區塊鏈憑證</button><button data-jump="p-guard">守護柑園火金姑</button></nav>
</section>

<section class="band" id="p-farm">
  <div class="pass-sec reveal">
    <header><p class="eyebrow">01 · Farm</p><h2>農園端</h2>${tag('sample')}</header>
    <div>
      <dl class="kv"><dt>產地</dt><dd>${h(d.farm.origin)}</dd><dt>農法</dt><dd>${h(d.farm.method)}</dd><dt>採收日期</dt><dd class="num">${h(d.farm.harvested)}</dd><dt>綠保標章</dt><dd>${h(d.farm.greenLabel)}</dd></dl>
      <div class="sgs">
        <p class="eyebrow">Third-party lab report</p>
        <h3>SGS 逐批檢驗</h3>
        <table><thead><tr><th>檢驗項目</th><th>驗收標準</th><th>結果</th></tr></thead>
        <tbody><tr><td>${h(d.farm.sgs.item)}</td><td class="num">${h(d.farm.sgs.limit)}</td><td><b>${h(d.farm.sgs.result)}</b></td></tr></tbody></table>
        <p class="fine">報告編號 <span class="num">${h(d.farm.sgs.no)}</span>・檢驗日期 <span class="num">${h(d.farm.sgs.date)}</span>（示意）</p>
      </div>
    </div>
  </div>
</section>

<section class="band beige" id="p-shop">
  <div class="pass-sec reveal">
    <header><p class="eyebrow">02 · Sheltered workshop</p><h2>工場端</h2>${tag('proposal')}</header>
    <div>
      <dl class="kv"><dt>合作工場</dt><dd>${h(d.workshop.name)}</dd><dt>食安認證</dt><dd>${d.workshop.certs.map(h).join('<br>')}</dd><dt>烘焙日期</dt><dd class="num">${h(d.workshop.bakeDate)}</dd></dl>
      <ol class="timeline">${d.workshop.process.map((p) => `<li><b>${h(p)}</b><span>批次製程紀錄</span></li>`).join('')}</ol>
      <p class="fine">庇護員工須實質參與烘焙或組裝；依法不得以進貨轉售方式販售。</p>
    </div>
  </div>
</section>

<section class="band night" id="p-impact">
  <div class="pass-sec reveal">
    <header><p class="eyebrow">03 · Impact</p><h2>影響力端</h2>${tag('simData')}</header>
    <div>
      <p class="lead">這筆企業訂單（<span class="num">${d.impact.boxes}</span> 盒，示意）創造的影響：</p>
      <dl class="impact">
        <div><dt>挽救國產紅薏仁格外品</dt><dd><b class="num">${fmt(d.impact.rescuedKg, 1)}</b> 公斤</dd></div>
        <div><dt>支持庇護員工培訓工時</dt><dd><b class="num" data-count="${d.impact.trainingHours}">${d.impact.trainingHours}</b> 小時</dd></div>
        <div><dt>減碳估算</dt><dd class="txt">${h(d.impact.co2)}</dd></div>
      </dl>
    </div>
  </div>
</section>

<section class="band" id="p-sbt">
  <div class="split reveal">
    <div class="sbt-big">${sbtBadge()}</div>
    <div><p class="eyebrow">04 · Soulbound token</p><h2>區塊鏈 ESG 影響力憑證</h2>
      <p>訂單驗收後，系統把減碳估算值、格外品再利用重量與庇護工時寫入區塊鏈，鑄造專屬於採購企業、不可轉讓的「永續影響力數位憑證（SBT）」，可直接附於永續報告書（對應 GRI 204-1）或作為 Buying Power 評選佐證，避免漂綠質疑。</p>
      <dl class="kv"><dt>憑證類型</dt><dd>不可轉讓型靈魂綁定代幣（SBT）</dd><dt>寫入內容</dt><dd>減碳估算・格外品再利用重量・庇護工時</dd><dt>狀態</dt><dd>尚未鑄造（提案示意）</dd></dl>
      ${tag('proposal')}</div>
  </div>
</section>

<section class="band night guard" id="p-guard">
  ${fireflies(14, 71)}
  <div class="guard-in reveal">
    <p class="eyebrow">Guard the fireflies of Ganyuan</p>
    <h2>守護柑園火金姑</h2>
    <p class="lead">收到這份禮物的你，也可以成為守護者。領取數位生態徽章，看看柑園與北大周邊的螢火蟲，或回報你在身邊看到的微光。</p>
    <div id="badge-slot"></div>
    <div class="row-btns"><button class="btn glow" id="claim">領取數位生態徽章</button><a class="btn-line" href="#map">前往螢火蟲共創地圖 ${icon('arrow')}</a><a class="btn-line" href="#sustainability">MR 虛實互動展區資訊</a></div>
    <p class="fine">徽章保存在你的瀏覽器中，不會蒐集任何個人資料。</p>
  </div>
</section>`,
  mount(root: HTMLElement) {
    const slot = root.querySelector('#badge-slot') as HTMLElement;
    const btn = root.querySelector('#claim') as HTMLButtonElement;
    const show = () => { const dt = badgeDate(); if (dt) { slot.innerHTML = badgeHtml(dt); btn.hidden = true; } };
    show();
    btn.addEventListener('click', () => {
      const n = new Date(); const dt = `${n.getFullYear()}-${String(n.getMonth() + 1).padStart(2, '0')}-${String(n.getDate()).padStart(2, '0')}`;
      try { localStorage.setItem(BADGE_KEY, dt); } catch { /* 無法保存時仍顯示 */ }
      slot.innerHTML = badgeHtml(dt); btn.hidden = true;
    });
    root.addEventListener('click', (e) => { const j = (e.target as HTMLElement).closest<HTMLElement>('[data-jump]'); if (j) document.getElementById(j.dataset.jump!)?.scrollIntoView({ behavior: 'smooth' }); });
    const io = new IntersectionObserver((en) => en.forEach((x) => { if (x.isIntersecting) { countUp(x.target); io.unobserve(x.target); } }));
    root.querySelectorAll('.impact').forEach((el) => io.observe(el));
    initReveal(root);
    return () => io.disconnect();
  },
};
