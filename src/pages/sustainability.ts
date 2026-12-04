import culturePhoto from '../assets/indigenous-culture.png';
import mrFireflyImg from '../assets/mr-firefly.jpg';
import mrCultureImg from '../assets/mr-culture.jpg';
import mrCoixImg from '../assets/mr-coix.jpg';

const mrImages: Record<string, { image: string; alt: string; caption: string }> = {
  firefly: { image: mrFireflyImg, alt: '螢火蟲生態展區：實體展示與 MR 棲地探索、光源調整概念對照', caption: '螢火蟲生態展區概念：左為實體展示，右為 MR 互動體驗示意。' },
  coix: { image: mrCoixImg, alt: '紅薏仁食農展區：實體展示與 MR 生長觀察、播種體驗概念對照', caption: '紅薏仁食農展區概念：左為實體展示，右為 MR 互動體驗示意。' },
  culture: { image: mrCultureImg, alt: '薏苡珠工藝展區：實體展示與 MR 物件故事、串珠體驗概念對照', caption: '薏苡珠工藝與文化展區概念：人物、服飾、故事與工藝情境為視覺示意；正式內容待相關族人共同規劃、確認及授權。' },
};
import { traceFlow, mrThemes, courseFlow, giftFlow, giftBoxes, sdgs, giftProposal, marketFacts, bmcParties, bmcRows, benchmarkNote, dualSignals, boxContents, procurementGuide, foodSafety, techLayers, outcomes, references } from '../data/sustainabilityData';
import { siteConfig } from '../data/siteConfig';
import { h, icon, tag, art, fireflies, initReveal, extLink, openModal } from '../lib/ui';
import giftImg from '../assets/giftbox-concept.jpg';

const refLink = (id: string) => { const r = references.find((x) => x.id === id); return r ? `<a class="ref-a" href="${r.url}" target="_blank" rel="noopener noreferrer">來源</a>` : '<span class="ref-a">來源：團隊提案書</span>'; };

/** 區塊鏈 SBT 憑證概念徽章（裝飾用） */
export function sbtBadge(label = 'ESG IMPACT') {
  return `<svg class="sbt" viewBox="0 0 200 200" role="img" aria-label="永續影響力數位憑證概念圖"><defs><linearGradient id="sbtG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#344C36"/><stop offset="1" stop-color="#192E27"/></linearGradient></defs>
  <polygon points="100,8 180,54 180,146 100,192 20,146 20,54" fill="url(#sbtG)" stroke="#E8D27A" stroke-width="2"/>
  <polygon points="100,26 164,63 164,137 100,174 36,137 36,63" fill="none" stroke="#82936C" stroke-width="1" stroke-dasharray="3 4"/>
  <path d="M100 136c0-22 6-38 22-50-3 22-11 38-22 50Zm0 0c0-16-6-27-19-35 0 16 8 27 19 35Z" fill="#F7F4EA"/><circle cx="124" cy="76" r="5" fill="#E8D27A"/>
  <text x="100" y="160" text-anchor="middle" fill="#E8D27A" font-family="Inter,sans-serif" font-size="11" letter-spacing="2">${label}</text></svg>`;
}

/** 「QR Code 概念」裝飾圖樣：刻意不可掃描，僅示意 */
export function qrConcept() {
  let s = 7, cells = '';
  const r = () => ((s = (s * 1103515245 + 12345) % 2147483648) / 2147483648);
  for (let y = 0; y < 21; y++) for (let x = 0; x < 21; x++) {
    const finder = (x < 7 && y < 7) || (x > 13 && y < 7) || (x < 7 && y > 13);
    if (finder) continue;
    if (r() > 0.55) cells += `<rect x="${x}" y="${y}" width="1" height="1"/>`;
  }
  const f = (x: number, y: number) => `<rect x="${x}" y="${y}" width="7" height="7"/><rect x="${x + 1}" y="${y + 1}" width="5" height="5" fill="#F7F4EA"/><rect x="${x + 2}" y="${y + 2}" width="3" height="3"/>`;
  return `<svg class="qr" viewBox="-2 -2 25 25" role="img" aria-label="QR Code 概念示意（不可掃描）"><rect x="-2" y="-2" width="25" height="25" fill="#F7F4EA"/><g fill="#344C36">${f(0, 0)}${f(14, 0)}${f(0, 14)}${cells}</g></svg>`;
}

export const flowList = (items: string[], cls = '') => `<ol class="flow ${cls}">${items.map((t, i) => `<li><span class="num">${String(i + 1).padStart(2, '0')}</span><b>${h(t)}</b></li>`).join('')}</ol>`;

export default {
  title: '永續共好',
  html: () => `
<section class="page-hero band">
  <p class="eyebrow">GROWING TOGETHER</p>
  <h1>讓不完美，創造更多美好。</h1>
  <p class="lead">從一粒長得不完美的紅薏仁出發，我們提出三個與臺北大學共同發展的構想：讓產品更透明、讓土地成為教室，以及讓格外品成為一份「我很醜，可是我很有溫度」的 ESG 庇護共好禮盒。</p>
  <p class="notice">${icon('info', 16)} 本頁內容皆為<strong>提案構想</strong>，尚未正式執行、合作或販售。</p>
  <nav class="subnav" aria-label="提案"><button data-jump="s-trace">農產品溯源</button><button data-jump="s-mr">MR 食農教育</button><button data-jump="s-gift">ESG 庇護共好禮盒</button><button data-jump="s-model">三方共生模式</button><button data-jump="s-tech">科技應用</button><button data-jump="s-sdg">預期成果與 SDGs</button></nav>
</section>

<section class="band" id="s-trace">
  <div class="split reveal">
    <div>
      <p class="eyebrow">Proposal 01 · Traceability</p>
      <h2>農產品溯源與產銷資訊</h2>
      <p class="lead">一袋紅薏仁從哪裡來、何時採收、經過哪些手？把這些資訊整理成消費者看得懂的故事，是建立信任最直接的方式。</p>
      <ul class="dots"><li>產品來源透明化：每一批次都有可追溯的紀錄。</li><li>消費者信任：看得見的過程，比任何標語都更有說服力。</li><li>農業品牌價值：讓「不完美」的外觀有被理解的機會。</li></ul>
      ${tag('proposal')}
    </div>
    <div class="qr-box">${qrConcept()}<p class="cap">QR Code 概念示意（此圖樣不可掃描）。掃描後開啟的「永續數位履歷」頁面已做成示意版本。</p><a class="btn" href="#trace">查看永續數位履歷示意 ${icon('arrow')}</a></div>
  </div>
  <ol class="trace-flow reveal">${traceFlow.map((s) => `<li><p class="eyebrow">${s.en}</p><b>${s.step}</b><span>${s.text}</span></li>`).join('')}</ol>
</section>

<section class="band night" id="s-mr">
  ${fireflies(8, 31)}
  <header class="shead"><p class="eyebrow">Proposal 02 · Mixed reality learning</p><h2>讓土地成為沒有圍牆的教室。</h2>
  <p class="lead">以 MR 混合實境結合實地參訪，把螢火蟲生態、紅薏仁食農與在地文化帶進課堂。本網站不包含實際 MR 系統，僅呈現教育構想。</p></header>
  <div class="mr-list">${mrThemes.map((t, i) => `<article class="mr reveal" style="display:block">
    <figure style="margin:0 0 24px">
      <button type="button" data-mr-image="${h(t.key)}" aria-label="放大查看${h(t.title)}概念圖" style="display:block;width:100%;padding:0;border:0;background:transparent;cursor:zoom-in">
        <img src="${mrImages[t.key].image}" alt="${h(mrImages[t.key].alt)}" width="2172" height="724" loading="lazy" style="display:block;width:100%;height:auto;object-fit:contain">
      </button>
      <figcaption class="fine" style="margin-top:12px">${h(mrImages[t.key].caption)} 點選圖片可放大查看。</figcaption>
    </figure>
    ${t.key === 'culture' ? `<figure style="margin:0 0 24px"><button type="button" data-culture-photo aria-label="放大查看原住民族文化主題照片" style="display:block;width:100%;padding:0;border:0;background:transparent;cursor:zoom-in"><img src="${culturePhoto}" alt="原住民族文化主題照片，多人穿著服飾牽手站立的背影" loading="lazy" style="display:block;width:100%;height:auto;object-fit:contain"></button><figcaption class="fine">原住民族文化主題照片（使用者提供）；非農園合作或活動紀錄。</figcaption></figure>` : ''}
    <div class="mr-text"><p class="eyebrow">${String(i + 1).padStart(2, '0')} · ${t.en}</p><h3>${t.title}</h3><p>${h(t.key === 'culture' ? '以使用者提供的照片及薏苡工藝展區概念圖，呈現土地與文化教育的規劃方向。具體文化故事與課程內容將由相關族人共同規劃及確認。' : t.text)}</p>
    <ul class="chips">${t.points.map((p) => `<li>${h(p)}</li>`).join('')}</ul>
    ${t.needsConsent ? `<p class="notice dark">${icon('info', 16)} 原住民族文化內容須由相關族人確認及授權，本圖為展區視覺概念，並非已核實或獲授權的族群文化展示內容。</p>` : ''}
    ${tag('proposal')}</div></article>`).join('')}</div>
  <div class="course reveal"><p class="eyebrow">NTPU course collaboration</p><h3>臺北大學課程合作構想</h3>${flowList(courseFlow, 'light')}</div>
  <div class="course reveal" id="s-mr-hall"><p class="eyebrow">MR exhibition</p><h3>MR 虛實互動展區（籌備中）</h3>
    <p>禮盒受禮者透過「守護柑園火金姑」入口領取數位生態徽章後，可查詢 MR 虛實互動展區資訊，親自走進螢火蟲棲地與紅薏仁的一年。展區地點與開放時間確定後將公布於此。</p>${tag('proposal')}</div>
</section>

<section class="band beige gift-hero" id="s-gift">
  <div class="gh-grid">
    <figure class="gh-img reveal"><img src="${giftImg}" alt="紅薏仁永續禮盒包裝概念：牛皮紙外盒、紅薏仁全穀手工餅、故事卡與薏苡種子吊飾" loading="lazy"><figcaption>${h(giftProposal.imageCaption)}</figcaption></figure>
    <div class="gh-text reveal">
      <p class="eyebrow">Proposal 03 · ${h(giftProposal.en)}</p>
      <h2>${h(giftProposal.name)}</h2>
      <p class="gh-theme">${h(giftProposal.theme)}</p>
      <p class="lead">${h(giftProposal.intro)}</p>
      ${tag('proposal')}
    </div>
  </div>
</section>

<section class="band" id="s-market">
  <header class="shead"><p class="eyebrow">Market analysis</p><h2>為什麼是現在？</h2>
  <p class="lead">供給端有去化難題，需求端有制度誘因，送禮場景則需要同時顧及面子與溫度。</p></header>
  <ol class="facts">${marketFacts.map((f) => `<li class="reveal"><b class="num">${h(f.figure)}</b><span class="fl">${h(f.label)}</span><p>${h(f.text)}</p>${refLink(f.ref)}</li>`).join('')}</ol>
  <div class="split insight reveal">
    <div><p class="eyebrow">Consumer insight</p><h3>格外品為什麼被折價？</h3></div>
    <div><p>消費者會把「不好看的農產品」連結到自我形象而貶低其價值（Grewal et al., 2019）。本案以「磨粉製餅」消除視覺瑕疵；但企業送禮高度涉及面子與知覺社會風險（Cao &amp; Tang, 2026），身障者製品也容易被貼上「高溫暖、低能力」的刻板評價（Canton et al., 2023）。因此以國際食安認證與「自然共好」品牌敘事雙軌並行，讓禮盒回到精品農產點心的專業標準。</p></div>
  </div>
</section>

<section class="band" id="s-model">
  <header class="shead"><p class="eyebrow">Creating shared value</p><h2>三方共生商業模式</h2>
  <p class="lead">以「創造共享價值（CSV）」與商業模式畫布，串起生態農園、庇護工場與企業 ESG 採購方。</p></header>
  <div class="bmc scroll reveal"><table class="stack">
    <thead><tr><th>構面</th>${bmcParties.map((p) => `<th>${h(p)}</th>`).join('')}</tr></thead>
    <tbody>${bmcRows.map((r) => `<tr><td>${h(r.k)}</td>${r.v.map((v) => `<td>${h(v)}</td>`).join('')}</tr>`).join('')}</tbody>
  </table></div>
  <p class="notice">${icon('info', 16)} ${h(benchmarkNote)}</p>
</section>

<section class="band night" id="s-brand">
  ${fireflies(7, 44)}
  <header class="shead"><p class="eyebrow">Warmth × Competence</p><h2>高溫暖度 × 高能力度</h2>
  <p class="lead">以「自然共好・全穀升級再造」為主軸，把外型差異說成風土的印記，而不是廢料。</p></header>
  <div class="signals">${dualSignals.map((d) => `<article class="reveal"><p class="eyebrow">${h(d.k)}</p><h3>${h(d.t)}</h3><p>${h(d.d)}</p></article>`).join('')}</div>
  <h3 class="sub-h">禮盒裡有什麼</h3>
  <ul class="contents">${boxContents.map((c, i) => `<li class="reveal"><span class="num">0${i + 1}</span><div><b>${h(c.t)}</b><p>${h(c.d)}</p>${c.consent ? tag('pending') : ''}</div></li>`).join('')}</ul>
  <h3 class="sub-h">三節禮盒概念</h3>
  <div class="boxes">${giftBoxes.map((b) => `<article class="box reveal">
    <div class="box-art" style="--c:${b.color}">
  <img
    src="${b.image}"
    alt="${b.season}・${b.name}禮盒概念圖"
    loading="lazy"
  >
</div>
    <p class="eyebrow">${b.en} · ${b.season}</p><h3>${b.name}</h3><p>${h(b.text)}</p></article>`).join('')}</div>
  <p class="fine">包裝設計方向：自然米白、森林綠、紅薏仁棕與暖黃色。所有合作及商品皆為提案構想，尚未正式合作或販售。</p>
</section>

<section class="band beige" id="s-ops">
  <header class="shead"><p class="eyebrow">Compliance & operations</p><h2>合規與營運落地</h2></header>
  ${flowList(giftFlow, 'chain reveal')}
  <div class="split ops reveal">
    <div><p class="eyebrow">Food safety red lines</p><h3>食安與配方紅線</h3>
      <dl class="kv redline">${foodSafety.map((f) => `<dt>${h(f.k)}</dt><dd>${h(f.v)}</dd>`).join('')}</dl></div>
    <div><p class="eyebrow">B2B ESG procurement guide</p><h3>單頁式 B2B ESG 採購指南</h3>
      <p>社福與農創單位常難以對齊企業核銷流程，因此預先備妥一頁規格書，整合：</p>
      <ul class="dots">${procurementGuide.map((g) => `<li>${h(g)}</li>`).join('')}</ul>
      ${extLink(siteConfig.facebookUrl, '透過粉絲專頁洽詢企業採購')}</div>
  </div>
</section>

<section class="band" id="s-tech">
  <header class="shead"><p class="eyebrow">Digital trust architecture</p><h2>科技應用與數位信任</h2>
  <p class="lead">讓每一盒禮物都能說清楚：原料從哪裡來、誰做的、創造了多少影響力。</p></header>
  <div class="tech3">${techLayers.map((t, i) => `<article class="reveal"><div class="tech-ico">${[qrConcept(), sbtBadge(), art('night', '螢火蟲共創地圖')][i]}</div>
    <p class="eyebrow">${String(i + 1).padStart(2, '0')} · ${h(t.en)}</p><h3>${h(t.title)}</h3><p>${h(t.key === 'culture' ? '以使用者提供的照片及薏苡工藝展區概念圖，呈現土地與文化教育的規劃方向。具體文化故事與課程內容將由相關族人共同規劃及確認。' : t.text)}</p>
    ${t.link ? `<a class="btn-text" href="${t.link}">${h(t.linkText!)} ${icon('arrow', 16)}</a>` : ''}</article>`).join('')}</div>
</section>

<section class="band beige" id="s-sdg">
  <header class="shead"><p class="eyebrow">Expected outcomes & SDGs</p><h2>預期成果與永續發展目標</h2>
  <p class="lead">以下為預期效益；SROI 數字為提案引用的既有案例參考基準，並非本計畫的實測成果。</p></header>
  <div class="outcomes">${outcomes.map((o) => `<article class="reveal"><p class="eyebrow">${o.en}</p><h3>${o.dim}</h3>
    <p class="sdg-tags">${o.sdgs.map((n) => { const g = sdgs.find((x) => x.no === n)!; return `<span style="background:${g.color}">SDG ${n}</span>`; }).join('')}</p>
    <p>${h(o.text)}</p>${o.refs ? `<ul class="refs-mini">${o.refs.map((r) => `<li>${h(r)}</li>`).join('')}</ul>` : ''}${tag('expected')}</article>`).join('')}</div>
  <ul class="sdgs">${sdgs.map((s) => `<li class="reveal"><span class="sdg-n" style="background:${s.color}">${s.no}</span><div><b>SDG ${s.no} ${s.name}</b><p>${s.text}</p></div></li>`).join('')}</ul>
</section>

<section class="band refs-band">
  <details class="refs"><summary>參考資料（${references.length}）</summary>
  <ol>${references.map((r) => `<li id="ref-${r.id}">${h(r.text)}　<a href="${h(r.url)}" target="_blank" rel="noopener noreferrer">連結</a></li>`).join('')}</ol></details>
</section>`,
  mount(root: HTMLElement) {
    root.addEventListener('click', (event) => {
      const button = (event.target as HTMLElement).closest<HTMLElement>('[data-mr-image]');
      if (!button) return;
      const item = mrImages[button.dataset.mrImage!];
      if (!item) return;
      openModal(`<figure style="margin:0"><img src="${item.image}" alt="${h(item.alt)}" style="display:block;width:100%;height:auto;object-fit:contain"><figcaption style="padding:16px">${h(item.caption)} 本圖為提案概念示意，非實際建置成果。</figcaption></figure>`, 'MR 展區概念圖');
    });
    root.addEventListener('click', (event) => {
      if (!(event.target as HTMLElement).closest('[data-culture-photo]')) return;
      openModal(`<figure style="margin:0"><img src="${culturePhoto}" alt="原住民族文化主題照片" style="display:block;width:100%;height:auto"><figcaption style="padding:16px">原住民族文化主題照片（使用者提供）；非農園合作或活動紀錄。</figcaption></figure>`, '原住民族文化主題照片');
    });
    // 手機版表格：為每個儲存格加上欄名
    root.querySelectorAll('table.stack').forEach((t) => { const hs = [...t.querySelectorAll('thead th')].map((x) => x.textContent || ''); t.querySelectorAll('tbody tr').forEach((tr) => [...tr.children].forEach((td, i) => td.setAttribute('data-l', hs[i] || ''))); });
    root.addEventListener('click', (e) => { const j = (e.target as HTMLElement).closest<HTMLElement>('[data-jump]'); if (j) document.getElementById(j.dataset.jump!)?.scrollIntoView({ behavior: 'smooth' }); });
    initReveal(root);
  },
};
