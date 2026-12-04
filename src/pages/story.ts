import sunsetPhoto from '../assets/story-sunset.png';
import farmPhoto from '../assets/story-farm.png';
import seedlingPhoto from '../assets/story-seedling.png';
import localPhoto from '../assets/story-local.png';
import logoPhoto from '../assets/logo.jpg';
import coixPhoto from '../assets/red-coix.jpg';

const chapterPhotos = [
  { image: farmPhoto, alt: '農園田區與栽培環境照片' },
  { image: logoPhoto, alt: '北大柑園樂活農園品牌 Logo' },
  { image: seedlingPhoto, alt: '土壤與幼苗近照' },
  { image: coixPhoto, alt: '農園紅薏仁實拍照片' },
  { image: localPhoto, alt: '田區參訪與在地農業環境照片' },
];
import culturePhoto from '../assets/indigenous-culture.png';
import { siteConfig } from '../data/siteConfig';
import { h, tag, initReveal } from '../lib/ui';

// 尚未取得農園正式歷史與文化資料：以下文案為可替換的示意內容，不含任何成立年份、創辦人或特定族群資訊。
const chapters = [
  { en: 'The farm', title: '農園介紹', art: 'farm', tag: 'pending' as const, body: ['北大柑園樂活農園位於新北市樹林區，與臺北大學三峽校區比鄰，長期堅持友善、無農藥栽培紅薏仁。', '友善耕作的田區也是螢火蟲的棲地；穩定的農產收益，是維護這片綠色保育棲地的基礎。', '農園的正式沿革、經營者故事、耕作面積與綠保標章證書資訊，將於取得農園同意後補充；本網站不會自行撰寫這些內容。'] },
  { en: 'Our name', title: '品牌名稱與標語', art: 'imperfect', tag: 'real' as const, body: ['「我很醜，可是我很 Natural」——這句有點俏皮的話，是農園對自己作物最真誠的介紹。', '外表不夠整齊、顏色不夠均勻，並不影響它是好的食物。我們想讓更多人重新看待「不完美」。'] },
  { en: 'Natural farming', title: '自然農業理念', art: 'class', tag: 'real' as const, body: ['不使用農藥，尊重土地原本的節奏，讓作物與田邊的草、蟲、水一起生活。', '外觀不均、去殼碎裂的紅薏仁，在市場上常被大幅折價；我們選擇用「全物利用」讓它們重新回到餐桌。'] },
  { en: 'Red coix', title: '紅薏仁與土地故事', art: 'grain', tag: 'sample' as const, body: ['紅薏仁是保留紅色麩皮的薏仁，比白薏仁多了穀物原本的香氣與口感。', '每一季的陽光與雨水都寫在穀粒上：有的飽滿、有的細小、有的破碎——它們都來自同一片土地。'] },
  { en: 'Local agriculture', title: '在地農業文化', art: 'market', tag: 'sample' as const, body: ['三峽與樹林一帶的農業，與河流、丘陵和市鎮生活緊密相連。', '我們希望透過市集與食農活動，讓校園與社區重新認識身邊的農田。'] },
];

const seasons = [
  ['春', 'Spring', '整地與播種', '田區整理、準備水路，紅薏仁開始播種。'],
  ['夏', 'Summer', '生長與照顧', '植株抽高、開花結穗；夜裡田邊偶有螢火蟲微光。'],
  ['秋', 'Autumn', '採收與分級', '穗子轉為紅褐色後採收、日曬、脫殼與挑選。'],
  ['冬', 'Winter', '休耕與加工', '讓土地休息，同時進行烘焙、研磨等加工。'],
];

export default {
  title: '關於農園',
  html: () => `
<section class="story-hero">
  <div class="sh-art"><img src="${sunsetPhoto}" alt="夕陽下的農園花草景觀" fetchpriority="high" style="display:block;width:100%;height:100%;object-fit:cover"></div>
  <div class="sh-text band">
    <p class="eyebrow">OUR STORY</p>
    <h1>不完美的外表，<br>最真實的自然。</h1>
    <p class="lead">${h(siteConfig.brandCopy)}</p>
    <p class="fine">本頁照片由使用者提供。部分文字資訊${tag('pending')}，不捏造成立年份、創辦人故事或文化內容。</p>
  </div>
</section>

<section class="band chapters">
  ${chapters.map((c, i) => `<article class="chapter reveal ${i % 2 ? 'rev' : ''}">
    <div class="ch-art" style="aspect-ratio:auto;overflow:visible">
      <img src="${chapterPhotos[i].image}" alt="${h(chapterPhotos[i].alt)}" loading="lazy" style="display:block;width:100%;height:auto;object-fit:contain">
    </div>
    <div class="ch-text"><p class="eyebrow">${String(i + 1).padStart(2, '0')} · ${c.en}</p><h2>${c.title}</h2>${c.body.map((p) => `<p>${h(p)}</p>`).join('')}${tag(c.tag)}</div>
  </article>`).join('')}
</section>

<section class="band beige">
  <header class="shead"><p class="eyebrow">A year on the farm</p><h2>紅薏仁的一年</h2><p class="lead">以季節時間軸呈現農事節奏（一般性示意，實際時程依農園為準）。</p></header>
  <ol class="seasons reveal">${seasons.map(([z, en, t, d]) => `<li><span class="se-z">${z}</span><p class="eyebrow">${en}</p><b>${t}</b><p>${d}</p></li>`).join('')}</ol>
</section>

<section class="band night culture">
  <div class="split reveal">
    <div><p class="eyebrow">Land & culture</p><h2>原住民族文化與土地的連結</h2>
      <p class="lead">土地承載著許多人的生活記憶與智慧。我們希望未來能在族人的參與與同意下，共同呈現土地與文化的故事。</p>
      <p>此處以提供的照片呈現文化主題；具體族群、活動背景與文化故事尚待確認，後續內容將由相關族人參與規劃。</p>${tag('pending')}</div>
    <figure style="margin:0"><img src="${culturePhoto}" alt="原住民族文化主題照片，多人穿著服飾牽手站立的背影" loading="lazy" style="display:block;width:100%;height:auto;object-fit:contain"><figcaption class="fine">原住民族文化主題照片（使用者提供）；非農園合作或活動紀錄。</figcaption></figure>
  </div>
</section>

<section class="band">
  <div class="split reveal">
    <div><p class="eyebrow">Ecology</p><h2>生態保育理念</h2>
      <p>田邊的草叢、水圳與夜晚的黑暗，都是螢火蟲與其他小生物的家。減少不必要的照明、保留田埂植被，是我們守護生態的方式。</p>
      <a class="btn-line" href="#map">探索螢火蟲地圖</a></div>
    <div><p class="eyebrow">With NTPU</p><h2>與臺北大學的永續共創構想</h2>
      <p>由臺北大學學生團隊協助農園進行數位行銷、生態資料視覺化與教育推廣，並提出產銷履歷、MR 教育與 ESG 禮盒等構想。</p>
      <a class="btn-line" href="#sustainability">看看永續共好提案</a> ${tag('proposal')}</div>
  </div>
</section>`,
  mount(root: HTMLElement) { initReveal(root); },
};
