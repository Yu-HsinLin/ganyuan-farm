import farmCutPhoto from '../assets/story-farm_cut.png';
import sunsetPhoto from '../assets/story-sunset.png';
import './home-hero.css';
import culturePhoto from '../assets/indigenous-culture.png';
import { siteConfig } from '../data/siteConfig';
import { upcomingEvents } from '../data/marketEvents';
import { products } from '../data/products';
import { socialPosts, socialCategories } from '../data/socialPosts';
import { youtubeVideos } from '../data/youtubeVideos';
import { fireflyObservations } from '../data/fireflyObservations';
import { annualYield } from '../data/agricultureData';
import { marketEvents } from '../data/marketEvents';
import { stats, sumBy } from '../lib/firefly';
import { lineChart, barChart, donutChart, C } from '../lib/charts';
import { h, icon, tag, art, fireflies, photoOr, extLink, sectionHead, initReveal, countUp } from '../lib/ui';
import { eventRow, eventDetail } from './market';
import { productDetail } from './products';
import { qrConcept } from './sustainability';
import giftImg from '../assets/giftbox-concept.jpg';

/** 螢火蟲分布預覽：以經緯度投影的示意小地圖（不需載入圖磚） */
function mapPreview() {
  const lat0 = 24.93, lat1 = 24.968, lng0 = 121.36, lng1 = 121.412, W = 520, H = 400;
  const px = (lng: number) => ((lng - lng0) / (lng1 - lng0)) * W, py = (lat: number) => H - ((lat - lat0) / (lat1 - lat0)) * H;
  const river = [[24.918, 121.352], [24.938, 121.371], [24.952, 121.387], [24.966, 121.402], [24.975, 121.41]].map(([a, b]) => `${px(b).toFixed(0)},${py(a).toFixed(0)}`).join(' ');
  const dots = fireflyObservations.map((o) => `<circle cx="${px(o.longitude).toFixed(1)}" cy="${py(o.latitude).toFixed(1)}" r="${(3 + o.observedCount / 9).toFixed(1)}" fill="url(#gGlowP)" class="pv-dot"/>`).join('');
  return `<svg class="pv-map" viewBox="0 0 ${W} ${H}" role="img" aria-label="螢火蟲模擬觀察分布示意圖">
  <defs><radialGradient id="gGlowP"><stop offset="0" stop-color="#FFF6C8"/><stop offset=".35" stop-color="#E8D27A" stop-opacity=".85"/><stop offset="1" stop-color="#E8D27A" stop-opacity="0"/></radialGradient></defs>
  <g stroke="#2C4639" stroke-width="1">${Array.from({ length: 9 }, (_, i) => `<line x1="0" x2="${W}" y1="${i * 50}" y2="${i * 50}"/><line y1="0" y2="${H}" x1="${i * 65}" x2="${i * 65}"/>`).join('')}</g>
  <polyline points="${river}" fill="none" stroke="#3E6355" stroke-width="16" stroke-linecap="round" stroke-linejoin="round" opacity=".8"/>
  ${dots}
  <text x="${px(121.3655)}" y="${py(24.9395)}" class="pv-lab">臺北大學（約略）</text>
  <text x="${px(121.392)}" y="${py(24.9615)}" class="pv-lab">柑園（約略）</text>
</svg>`;
}

export default {
  title: '首頁',
  html: () => {
    const st = stats();
    const evs = upcomingEvents(3);
    const featured = products.filter((p) => !p.proposal).slice(0, 4);
    const [p0, ...pRest] = featured;
    const vid = youtubeVideos.find((v) => v.videoId);
    // 有指定精選影片就播放該影片；否則嵌入頻道「上傳影片」播放清單（UC… → UU…），頻道更新時自動同步
    const ytSrc = vid
      ? `https://www.youtube-nocookie.com/embed/${vid.videoId}`
      : siteConfig.youtubeChannelId ? `https://www.youtube-nocookie.com/embed/videoseries?list=UU${siteConfig.youtubeChannelId.slice(2)}` : '';
    return `
<section class="hero hero-sunset">
  <div class="hero-art"><img src="${sunsetPhoto}" alt="夕陽下的農園花草景觀" fetchpriority="high"></div>
  <div class="hero-in band">
    <p class="hero-brand">${h(siteConfig.name)}</p>
    <h1 class="hero-title">${siteConfig.sloganLines.map((l) => `<span>${h(l)}</span>`).join('')}</h1>
    <p class="hero-sub">${h(siteConfig.tagline)}</p>
    <p class="hero-copy">${h(siteConfig.brandCopy)}</p>
    <div class="row-btns"><a class="btn" href="#map">探索螢火蟲地圖 ${icon('arrow')}</a><button class="btn-line" data-scroll="home-market">查看近期擺攤</button></div>
  </div>
  
</section>

<section class="band" id="home-market">
  ${sectionHead('MEET US AT THE MARKET', '下一次，在哪裡遇見我們？', `<p class="shead-note">${tag('sample')} 活動日期依瀏覽當下自動產生，非正式公告</p>`)}
  <ul class="ev-list reveal">${evs.map(eventRow).join('')}</ul>
  <p class="more"><a class="btn-line" href="#market">查看完整市集行事曆 ${icon('arrow')}</a></p>
</section>

<section class="band story-sec">
  <div class="story-grid">
    <div class="story-art reveal"><img src="${farmCutPhoto}" alt="北大柑園樂活農園田區景觀" loading="lazy" style="display:block;width:100%;height:100%;object-fit:cover"></div>
    <div class="story-text reveal">
      <p class="eyebrow">ROOTED IN NATURE</p>
      <h2>不完美，才是自然的樣子。</h2>
      <p class="lead">一片與大學校園相鄰的農田，種著顆粒大小不一、顏色深淺不同的紅薏仁。市售薏仁有九成仰賴進口，而這裡的每一粒，都是在地的風土。</p>
      <p>農園位於新北市樹林區，長期堅持友善、無農藥栽培紅薏仁。我們相信土地會說話：田埂上的草、水圳裡的螺、夜裡的微光，都是農業與生態共存的證據。不完美的農產品，不需要被淘汰——它們同樣營養、同樣誠實，只是長得不一樣。</p>
      <p>從紅薏仁出發，我們希望把農業、生態與在地文化連在一起，讓更多人重新認識身邊的土地。</p>
      <a class="btn-line" href="#story">認識這片土地 ${icon('arrow')}</a>
    </div>
  </div>
</section>

<section class="band night ff-sec">
  ${fireflies(16, 5)}
  <div class="ff-grid">
    <div class="ff-text reveal">
      <p class="eyebrow">FIREFLY ECOLOGY</p>
      <h2>尋找土地的微光</h2>
      <p class="lead">春末的夜晚，田邊的水圳與草叢偶爾亮起一點一點的光。我們用數位地圖記錄這些微光，也提醒自己：少一盞燈，就多一分生機。</p>
      <dl class="ff-stats">
        <div><dt>觀察區域</dt><dd><b class="num" data-count="${st.areas}">${st.areas}</b> 區</dd></div>
        <div><dt>觀察紀錄</dt><dd><b class="num" data-count="${st.records}">${st.records}</b> 筆</dd></div>
        <div><dt>主要觀察月份</dt><dd><b class="num">${st.peakMonth}</b> 月</dd></div>
      </dl>
      <p class="fine">${tag('simEco')} 以上為示意數據，分布位置與數量皆為模擬，並非實際棲地調查結果。</p>
      <ul class="ff-edu"><li>螢火蟲靠閃光求偶，燈光會干擾牠們的訊號。</li><li>觀察時不捕捉、不以手電筒直射。</li></ul>
      <a class="btn glow" href="#map">探索完整生態地圖 ${icon('arrow')}</a>
    </div>
    <figure class="ff-map-pv reveal">${mapPreview()}<figcaption>分布預覽（示意）· 亮點越大代表模擬觀察數量越多</figcaption></figure>
  </div>
</section>

<section class="band prod-sec">
  ${sectionHead('FROM FARM TO TABLE', '來自土地的自然好物', `<p class="shead-note">${tag('sample')} 產品資訊待農園確認，本站不提供線上購買</p>`)}
  <div class="prod-grid">
    <article class="prod-main reveal">
      <button class="prod-art" data-product="${p0.id}" aria-label="查看 ${h(p0.name)}">${photoOr(p0.image, p0.art, `${p0.name}插畫示意`)}</button>
      <div><p class="eyebrow">${h(p0.nameEn)}</p><h3>${h(p0.name)}</h3><p>${h(p0.summary)}</p><p class="muted">${h(p0.story)}</p>
      <p class="spec">${h(p0.spec)}</p><button class="btn coix" data-product="${p0.id}">查看產品資訊 ${icon('arrow')}</button></div>
    </article>
    <ul class="prod-list">${pRest.map((p) => `<li class="reveal"><button class="pl-art" data-product="${p.id}" aria-label="查看 ${h(p.name)}">${photoOr(p.image, p.art, `${p.name}插畫示意`)}</button>
      <div><h3>${h(p.name)}</h3><p>${h(p.features.join('・'))}</p><p class="spec">${h(p.spec)}</p><button class="btn-text" data-product="${p.id}">查看產品資訊 ${icon('arrow', 16)}</button></div></li>`).join('')}</ul>
  </div>
  <p class="more"><a class="btn-line" href="#products">所有自然好物 ${icon('arrow')}</a></p>
</section>

<section class="band beige">
  ${sectionHead('NATURE IN NUMBERS', '從數據，看見土地的變化', `<p class="shead-note">${tag('simData')} 圖表皆為模擬資料，僅展示分析功能</p>`)}
  <div class="mini-charts">
    <figure><figcaption>螢火蟲每月觀察紀錄</figcaption><div id="h-c1"></div></figure>
    <figure><figcaption>不同區域生態觀察分布</figcaption><div id="h-c2"></div></figure>
    <figure><figcaption>農園擺攤活動統計</figcaption><div id="h-c3"></div></figure>
    <figure><figcaption>紅薏仁與格外品利用</figcaption><div id="h-c4"></div></figure>
  </div>
  <p class="more"><a class="btn" href="#insights">探索更多數據 ${icon('arrow')}</a></p>
</section>

<section class="band">
  ${sectionHead('GROWING TOGETHER', '讓不完美，創造更多美好', `<p class="shead-note">${tag('proposal')} 以下皆為尚未實際執行的提案構想</p>`)}
  <div class="grow">
    <article class="reveal"><div class="grow-art qr-art">${qrConcept()}</div><p class="eyebrow">01 · Traceability</p><h3>農產品溯源與產銷資訊</h3><p>種植 → 採收 → 分級 → 加工 → 包裝 → 消費者。一個 QR Code，看見一袋穀物的來處。</p></article>
    <article class="reveal"><figure style="margin:0 0 20px"><img src="${culturePhoto}" alt="原住民族文化主題照片，多人穿著服飾牽手站立的背影" loading="lazy" style="display:block;width:100%;height:auto;object-fit:contain"><figcaption class="fine">原住民族文化主題照片（使用者提供）；非農園合作或活動紀錄。</figcaption></figure><p class="eyebrow">02 · MR learning</p><h3>MR 食農、生態及原住民族文化教育</h3><p>讓土地成為沒有圍牆的教室。文化內容須經相關族人確認及授權。</p></article>
    <article class="reveal"><div class="grow-art"><img src="${giftImg}" alt="紅薏仁永續禮盒包裝概念（AI 算圖示意）" loading="lazy"></div><p class="eyebrow">03 · ESG gift box</p><h3>「我很醜，可是我很有溫度」ESG 庇護共好禮盒</h3><p>物理格外品紅薏仁磨粉製餅，由具食安認證的庇護工場烘焙，成為企業三節 ESG 採購禮盒；每盒附 QR 永續數位履歷。</p></article>
  </div>
  <p class="more"><a class="btn-line" href="#sustainability">閱讀完整提案 ${icon('arrow')}</a></p>
</section>

<section class="band life">
  ${sectionHead('LIFE ON THE FARM', '農園日常', `<p class="shead-note">${tag('real')} 粉絲專頁與 YouTube 頻道為農園官方內容，自動顯示最新動態</p>`)}
  <div class="social-live">
    <div class="fb-col">
      <p class="eyebrow">Facebook</p><h3>粉絲專頁最新貼文</h3>
      <div class="fb-frame">
        <div class="embed-ph">${icon('fb', 28)}<span>Facebook 粉絲專頁</span><small>若貼文沒有出現，可能是瀏覽器封鎖了第三方內容</small>${extLink(siteConfig.facebookUrl, '直接前往粉絲專頁')}</div>
        ${siteConfig.facebookPagePlugin && siteConfig.facebookUrl ? `<iframe title="${h(siteConfig.name)} Facebook 粉絲專頁" loading="lazy" src="https://www.facebook.com/plugins/page.php?href=${encodeURIComponent(siteConfig.facebookUrl)}&tabs=timeline&width=500&height=640&small_header=true&adapt_container_width=true&hide_cover=false&show_facepile=false&locale=zh_TW" scrolling="no" allow="encrypted-media; clipboard-write; picture-in-picture; web-share"></iframe>` : ''}
      </div>
    </div>
    <div class="yt-col">
      <p class="eyebrow">YouTube · 我很醜可是我很Natural</p><h3>${vid ? h(vid.title) : '頻道最新影片'}</h3>
      <div class="yt-frame">
        <div class="embed-ph">${icon('yt', 28)}<span>YouTube 頻道影片</span><small>若影片沒有出現，可直接前往頻道觀看</small>${extLink(siteConfig.youtubeUrl, '前往 YouTube 頻道')}</div>
        ${ytSrc ? `<iframe src="${h(ytSrc)}" title="${h(siteConfig.name)} YouTube 影片" loading="lazy" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>` : ''}
      </div>
      <p class="muted">${vid ? h(vid.description) : '播放清單會自動列出頻道最新上傳的影片，點選播放器右上角的清單圖示可切換影片。'}</p>
      <div class="row-btns">${extLink(siteConfig.facebookUrl, '前往 Facebook')}${extLink(siteConfig.youtubeUrl, '前往 YouTube')}</div>
    </div>
  </div>
  <div class="posts-head"><div><p class="eyebrow">Featured stories</p><h3>精選故事 ${tag('sample')}</h3></div>
    <div class="seg small" role="tablist" aria-label="貼文分類" id="post-cats">${socialCategories.map((c, i) => `<button data-pcat="${h(c)}" aria-selected="${i === 0}">${h(c)}</button>`).join('')}</div></div>
  <div class="posts" id="posts"></div>
</section>`;
  },

  mount(root: HTMLElement) {
    const cleanups: (() => void)[] = [];
    const $ = (id: string) => root.querySelector('#' + id) as HTMLElement;
    const M = [3, 4, 5, 6, 7, 8, 9, 10];
    const bm = sumBy(fireflyObservations, (o) => o.month);
    cleanups.push(lineChart($('h-c1'), M.map((m) => `${m}月`), [{ name: '紀錄筆數', values: M.map((m) => bm.get(m) || 0), color: C.forest }], { unit: '筆', height: 200 }));
    const ba = sumBy(fireflyObservations, (o) => o.areaName.replace('示意區', ''), (o) => o.observedCount);
    cleanups.push(barChart($('h-c2'), [...ba.keys()].map((k) => String(k).replace('周邊', '').replace('生態', '')), [{ name: '模擬個體數', values: [...ba.values()], color: C.sage }], { unit: '隻', height: 200 }));
    const typ = sumBy(marketEvents, (e) => e.type);
    cleanups.push(donutChart($('h-c3'), [...typ].map(([l, v], i) => ({ label: String(l), value: v, color: [C.forest, C.sage, C.coix, C.fire][i] })), { unit: '場', height: 200 }));
    cleanups.push(barChart($('h-c4'), annualYield.map((d) => String(d.year)), [{ name: '一般規格品', values: annualYield.map((d) => d.standard), color: C.forest }, { name: '格外品', values: annualYield.map((d) => d.imperfect), color: C.coix }], { unit: '公斤', stacked: true, height: 200 }));

    // 社群貼文
    const postsEl = $('posts');
    const renderPosts = (cat: string) => {
      const list = socialPosts.filter((p) => cat === '全部' || p.category === cat).sort((a, b) => b.date.localeCompare(a.date)).slice(0, 6);
      postsEl.innerHTML = list.length ? list.map((p, i) => `<article class="post ${i === 0 ? 'lead-post' : ''} reveal in">
        <div class="post-art">${photoOr(p.image, p.art, `${p.title} 插畫示意`)}</div>
        <p class="meta"><span class="num">${p.date.replace(/-/g, '.')}</span><span>${h(p.category)}</span></p>
        <h3>${h(p.title)}</h3><p>${h(p.excerpt)}</p>
        ${p.facebookUrl ? extLink(p.facebookUrl, '閱讀原始貼文', 'btn-text') : extLink(siteConfig.facebookUrl, '到粉絲專頁看更多', 'btn-text')}</article>`).join('') : '<p class="empty">此分類目前沒有貼文。</p>';
    };
    renderPosts('全部');

    root.addEventListener('click', (e) => {
      const t = e.target as HTMLElement;
      const ev = t.closest<HTMLElement>('[data-event]'); if (ev) return eventDetail(ev.dataset.event!);
      const pr = t.closest<HTMLElement>('[data-product]'); if (pr) return productDetail(pr.dataset.product!);
      const pc = t.closest<HTMLElement>('[data-pcat]');
      if (pc) { root.querySelectorAll('[data-pcat]').forEach((b) => b.setAttribute('aria-selected', String(b === pc))); renderPosts(pc.dataset.pcat!); return; }
      const sc = t.closest<HTMLElement>('[data-scroll]'); if (sc) document.getElementById(sc.dataset.scroll!)?.scrollIntoView({ behavior: 'smooth' });
    });
    initReveal(root);
    const io = new IntersectionObserver((en) => en.forEach((x) => { if (x.isIntersecting) { countUp(x.target); io.unobserve(x.target); } }));
    root.querySelectorAll('.ff-stats').forEach((el) => io.observe(el));
    return () => { cleanups.forEach((c) => c()); io.disconnect(); };
  },
};
