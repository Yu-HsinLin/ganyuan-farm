import { fireflyAreas } from '../data/fireflyObservations';
import { filterObs, emptyFilter, years, areas, stats, monthLabel, type Filter } from '../lib/firefly';
import { h, icon, tag, fmt, fireflies, initReveal, countUp } from '../lib/ui';
import { siteConfig } from '../data/siteConfig';
import { loadLocal, loadShared, addReport, removeLocal, blur, compressPhoto, COUNT_RANGES, type Report } from '../lib/reports';
import { habitats } from '../lib/firefly';
import { badgeDate } from './trace';
import { sbtBadge } from './sustainability';

const todayISO = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };

function reportForm() {
  const shared = !!siteConfig.reports.endpoint;
  return `<form id="rp-form" class="rp-form" novalidate hidden>
  <p class="eyebrow">Share a sighting</p><h3>回報螢火蟲目擊</h3>
  <ol class="rp-steps">
    <li><b>標示位置</b>
      <p class="rp-hint" id="rp-loc-msg">請在地圖上點選看到螢火蟲的地方。</p>
      <div class="rp-loc"><label>緯度<input id="rp-lat" type="number" step="any" inputmode="decimal" placeholder="24.95"></label><label>經度<input id="rp-lng" type="number" step="any" inputmode="decimal" placeholder="121.39"></label></div>
      <button type="button" class="btn-text" id="rp-geo">${icon('pin', 16)} 使用我目前的位置</button>
    </li>
    <li><b>觀察資訊</b>
      <div class="rp-two"><label>日期<input id="rp-date" type="date" max="${todayISO()}" value="${todayISO()}" required></label><label>時間<input id="rp-time" type="time" value="20:00"></label></div>
      <label>大約數量<select id="rp-count">${COUNT_RANGES.map((c) => `<option>${c}</option>`).join('')}</select></label>
      <label>環境<select id="rp-hab">${[...habitats, '住宅或道路旁', '其他'].map((x) => `<option>${h(x)}</option>`).join('')}</select></label>
      <label>描述（選填）<textarea id="rp-note" maxlength="300" rows="3" placeholder="例如：水圳旁草叢，約晚上八點，有一閃一閃的黃綠色光點"></textarea></label>
    </li>
    <li><b>照片（選填）</b>
      <label class="rp-file"><input id="rp-photo" type="file" accept="image/*"><span>${icon('layers', 16)} 選擇或拍攝照片</span></label>
      <div id="rp-prev" class="rp-prev" hidden></div>
      <p class="fine">上傳前會自動縮圖，並移除照片內含的 GPS 等拍攝資訊。拍攝時請勿使用閃光燈。</p>
    </li>
  </ol>
  <label>暱稱（選填）<input id="rp-name" type="text" maxlength="20" placeholder="例如：北大螢火蟲小隊"></label>
  <label class="chk"><input id="rp-agree" type="checkbox"> <span>我同意以概略位置（約 ${siteConfig.reports.blurMeters} 公尺範圍）顯示這筆回報與照片；照片中沒有可辨識的他人，位置不是私人住家。</span></label>
  <p class="rp-err" id="rp-err" role="alert"></p>
  <div class="row-btns"><button type="submit" class="btn glow" id="rp-submit">送出回報</button><button type="button" class="btn-line light" id="rp-cancel">取消</button></div>
  <p class="fine">${shared ? '回報會送到團隊審核，通過後顯示給所有訪客；在此之前只有你看得到。' : '目前回報只會保存在你這台裝置的瀏覽器中，其他訪客看不到。'}</p>
</form>`;
}

// OpenStreetMap 相容圖磚，可替換為其他合法圖資來源
const TILE_URL = 'https://tile.openstreetmap.org/{z}/{x}/{y}.png';
const TILE_ATTR = '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> contributors';

// 底圖無法載入時的「示意」地理參考線（概略，不代表精確河道）
const RIVER: [number, number][] = [[24.918, 121.352], [24.928, 121.362], [24.938, 121.371], [24.946, 121.379], [24.952, 121.387], [24.958, 121.395], [24.966, 121.402], [24.975, 121.41], [24.986, 121.418]];

const TILE_MSG = '目前環境無法載入 OpenStreetMap 底圖，暫以示意地理參考線呈現；部署後將自動顯示真實底圖。';

export const DISCLAIMER = '本地圖目前為永續競賽之功能展示，分布位置與觀察數據皆為模擬資料，並非實際棲地調查結果。';

const edu = [
  ['認識螢火蟲', 'About fireflies', '螢火蟲是鞘翅目螢科的昆蟲，利用腹部發光器進行求偶溝通。臺灣已記錄的螢火蟲種類相當豐富，依幼蟲生活環境可大致分為水生、半水生與陸生。'],
  ['螢火蟲生命週期', 'Life cycle', '完全變態昆蟲：卵 → 幼蟲 → 蛹 → 成蟲。生命中大部分時間以幼蟲型態度過，成蟲期通常只有短短一至兩週，主要任務是繁衍。'],
  ['螢火蟲與農業環境', 'Fireflies & farmland', '水圳、田埂與草叢提供幼蟲覓食的螺貝類與濕潤環境。減少農藥使用、保留田邊植被，是農田與螢火蟲共存的關鍵。'],
  ['光害對生態的影響', 'Light pollution', '螢火蟲靠閃光尋找配偶，人工照明會干擾訊號、降低求偶成功率。夜間關閉不必要的燈光、使用遮光燈罩，都能減少影響。'],
  ['生態觀察守則', 'Field etiquette', '不捕捉、不使用手電筒直射、不開閃光燈拍照；走在既有步道上，保持安靜並穿著深色衣物，離開時把垃圾帶走。'],
  ['友善土地的重要性', 'Caring for the land', '健康的土壤與水域支撐著整個食物網。友善耕作不只為了農產品，也是在守護夜晚田邊的那一點微光。'],
];

const lifecycle = [['卵', '約 2–4 週'], ['幼蟲', '數個月至一年'], ['蛹', '約 1–2 週'], ['成蟲', '約 1–2 週']];

export default {
  title: '螢火蟲地圖',
  html: () => `
<section class="page-hero band night-hero">
  ${fireflies(12, 9)}
  <p class="eyebrow">FIREFLY MAP</p>
  <h1>尋找柑園的微光</h1>
  <p class="lead">柑園與北大周邊螢火蟲數位共創地圖：透過數位地圖探索自然生態，也歡迎你回報看到的微光。</p>
  <p class="notice dark">${icon('info', 16)} ${DISCLAIMER}</p>
</section>
<section class="band night map-band">
  ${badgeDate() ? `<div class="badge-strip">${sbtBadge('GUARDIAN')}<p><b>歡迎你，守護柑園火金姑的夥伴</b>你已於 <span class="num">${h(badgeDate())}</span> 領取數位生態徽章。看看下方的分布，也可以查詢 <a href="#sustainability">MR 虛實互動展區資訊</a>。</p></div>` : ''}
  <div class="report-cta"><div><b>你也看過螢火蟲嗎？</b><span>在地圖上標示位置、上傳照片，一起記錄土地的微光。</span></div><button class="btn glow" id="rp-open">＋ 回報我看到的螢火蟲</button></div>
  <div class="stats-row" id="ff-stats"></div>
  <div class="map-layout">
    <aside class="map-panel" id="map-panel">
      <button class="panel-toggle" aria-expanded="false" aria-controls="panel-body">${icon('layers')} 篩選條件與觀察資訊</button>
      <div class="panel-body" id="panel-body">
        ${reportForm()}
        <div id="filter-body">
        <div class="field"><label for="f-year">年份</label><select id="f-year"><option value="all">全部年份</option>${years.map((y) => `<option value="${y}">${y}</option>`).join('')}</select></div>
        <div class="field"><label for="f-month">月份</label><select id="f-month"><option value="all">全部月份</option>${Array.from({ length: 12 }, (_, i) => `<option value="${i + 1}">${i + 1} 月</option>`).join('')}</select></div>
        <div class="field"><label for="f-area">觀察區域</label><select id="f-area"><option value="all">全部區域</option>${areas.map((a) => `<option>${h(a)}</option>`).join('')}</select></div>
        <div class="field"><span class="lab">顯示方式</span>
          <div class="seg dark" role="tablist" aria-label="顯示方式"><button data-layer="points" aria-selected="true">紀錄點</button><button data-layer="heat" aria-selected="false">熱區圖</button></div></div>
        <div class="row-btns"><button class="btn-line light" id="f-clear">清除篩選條件</button><button class="btn-line light" id="f-reset">${icon('reset', 16)} 回到初始範圍</button></div>
        <div class="legend-box">
          <p class="lab">圖例</p>
          <p><i class="lg-pt s"></i>單筆模擬紀錄（光點大小 = 模擬數量）</p>
          <p><i class="lg-heat"></i>熱區（觀察越集中越亮）</p>
          <p><i class="lg-rp"></i>民眾目擊回報（概略位置）</p>
          <label class="chk"><input type="checkbox" id="show-rp" checked> <span>顯示民眾回報</span></label>
          <p class="fine">${tag('simEco')} 座標為概略區域中心附近的示意位置。</p>
        </div>
        <div id="ff-list" class="ff-list"></div>
        <div id="rp-list" class="ff-list"></div>
        </div>
      </div>
    </aside>
    <div class="map-wrap">
      <div id="ff-map" class="ff-map" role="application" aria-label="螢火蟲模擬觀察分布地圖"></div>
      <p class="pick-tip" id="pick-tip" hidden>${icon('pin', 16)} 點選地圖，標示你看到螢火蟲的位置</p>
      <p class="map-note" id="map-note" hidden></p>
    </div>
  </div>
</section>
<section class="band edu">
  <header class="shead"><p class="eyebrow">LEARN THE LIGHT</p><h2>認識土地上的微光</h2></header>
  <ol class="lifecycle reveal">${lifecycle.map(([a, b], i) => `<li><span class="num">0${i + 1}</span><b>${a}</b><small>${b}</small></li>`).join('')}</ol>
  <p class="fine center">生命週期長短因物種與環境而異，以上為一般概略範圍。</p>
  <div class="edu-grid">${edu.map(([t, en, p]) => `<article class="reveal"><p class="eyebrow">${en}</p><h3>${t}</h3><p>${p}</p></article>`).join('')}</div>
  <p class="notice">${icon('info', 16)} ${DISCLAIMER} 本頁不提供前往任何觀察點的導航功能；實地觀察請參加有生態解說員帶領的活動。</p>
</section>`,

  mount(root: HTMLElement) {
    const f: Filter = emptyFilter();
    let mode: 'points' | 'heat' = 'points';
    const L = (window as any).L;
    const mapEl = root.querySelector('#ff-map') as HTMLElement;
    const note = root.querySelector('#map-note') as HTMLElement;
    let map: any = null, layer: any = null, schematic: any = null;
    const allBounds = () => L.latLngBounds(fireflyAreas.map((a) => [a.latitude, a.longitude])).pad(0.35);

    if (L) {
      map = L.map(mapEl, { zoomControl: true, scrollWheelZoom: true, attributionControl: true });
      map.fitBounds(allBounds());
      let failed = 0;
      L.tileLayer(TILE_URL, { maxZoom: 18, attribution: TILE_ATTR })
        .on('tileerror', () => {
          if (++failed === 3 && !schematic) {
            schematic = L.layerGroup([
              L.polyline(RIVER, { color: '#5F8378', weight: 14, opacity: 0.45, interactive: false }),
              L.marker([24.9905, 121.4], { icon: L.divIcon({ className: 'map-label', html: '大漢溪（示意）', iconSize: [90, 20] }), interactive: false }),
              L.marker([24.9447, 121.3655], { icon: L.divIcon({ className: 'map-label', html: '臺北大學三峽校區（約略）', iconSize: [150, 20] }), interactive: false }),
              L.marker([24.9605, 121.392], { icon: L.divIcon({ className: 'map-label', html: '柑園（約略）', iconSize: [80, 20] }), interactive: false }),
            ]).addTo(map);
            mapEl.classList.add('no-tiles');
            note.hidden = false;
            note.textContent = TILE_MSG;
          }
        })
        .addTo(map);
      L.control.scale({ imperial: false }).addTo(map);
    } else {
      mapEl.innerHTML = '<p class="map-fallback">地圖元件（Leaflet）尚未載入，請確認網路連線後重新整理頁面。</p>';
    }

    const popup = (o: any) => `<div class="pop">
      <p class="pop-tag">模擬觀察紀錄</p>
      <h4>${h(o.areaName)}</h4>
      <dl><dt>觀察日期</dt><dd>${o.observationDate}</dd><dt>示意物種</dt><dd>${h(o.species)}</dd><dt>模擬數量</dt><dd>${o.observedCount} 隻</dd>
      <dt>棲地環境</dt><dd>${h(o.habitatType)}</dd><dt>溫度</dt><dd>${o.temperature} °C</dd><dt>濕度</dt><dd>${o.humidity} %</dd><dt>光照程度</dt><dd>${o.lightLevel} lux</dd><dt>天氣</dt><dd>${h(o.weather)}</dd></dl>
      <p>${h(o.description)}</p></div>`;

    const statsEl = root.querySelector('#ff-stats') as HTMLElement;
    const listEl = root.querySelector('#ff-list') as HTMLElement;

    const render = (fit = false) => {
      const list = filterObs(f);
      const st = stats(list);
      statsEl.innerHTML = [
        ['觀察紀錄總數', st.records, '筆'], ['模擬觀察個體數', st.individuals, '隻'], ['調查區域數', st.areas, '區'],
      ].map(([l, v, u]) => `<div><span class="k">${l}</span><b class="num" data-count="${v}">${fmt(+v)}</b><small>${u}</small></div>`).join('') +
        `<div><span class="k">主要觀察月份</span><b class="num">${st.peakMonth || '—'}</b><small>${st.peakMonth ? '月' : ''}</small></div>`;
      countUp(statsEl);
      // 區域摘要列表
      const byArea = new Map<string, { n: number; c: number }>();
      list.forEach((o) => { const a = byArea.get(o.areaName) || { n: 0, c: 0 }; a.n++; a.c += o.observedCount; byArea.set(o.areaName, a); });
      listEl.innerHTML = `<p class="lab">區域資訊</p>` + (byArea.size ? [...byArea].sort((a, b) => b[1].c - a[1].c).map(([name, v]) =>
        `<button class="area-row" data-area="${h(name)}"><span>${h(name)}</span><span class="num">${v.n} 筆 · ${v.c} 隻</span></button>`).join('') : '<p class="muted">此篩選條件下沒有紀錄。</p>');

      if (!map) return;
      layer?.remove();
      const g = L.layerGroup();
      if (mode === 'points') {
        list.forEach((o) => {
          const s = Math.round(10 + Math.min(26, o.observedCount * 0.5));
          L.marker([o.latitude, o.longitude], { icon: L.divIcon({ className: 'ff-mark', html: '<i></i>', iconSize: [s, s] }), title: `${o.areaName} ${o.observationDate}`, keyboard: true })
            .bindPopup(popup(o), { maxWidth: 280 }).addTo(g);
        });
      } else {
        list.forEach((o) => L.circle([o.latitude, o.longitude], { radius: 140 + o.observedCount * 7, stroke: false, fillColor: '#E8D27A', fillOpacity: 0.13, interactive: false }).addTo(g));
        const agg = new Map<string, { lat: number; lng: number; c: number; n: number }>();
        list.forEach((o) => { const a = agg.get(o.areaName) || { lat: 0, lng: 0, c: 0, n: 0 }; a.lat += o.latitude; a.lng += o.longitude; a.c += o.observedCount; a.n++; agg.set(o.areaName, a); });
        agg.forEach((a, name) => L.circleMarker([a.lat / a.n, a.lng / a.n], { radius: 6, color: '#F7F4EA', weight: 1, fillColor: '#E8D27A', fillOpacity: 0.9 })
          .bindPopup(`<div class="pop"><p class="pop-tag">模擬觀察紀錄（區域彙總）</p><h4>${h(name)}</h4><dl><dt>紀錄筆數</dt><dd>${a.n} 筆</dd><dt>模擬個體數</dt><dd>${a.c} 隻</dd></dl></div>`).addTo(g));
      }
      layer = g.addTo(map);
      if (fit && list.length) map.fitBounds(L.latLngBounds(list.map((o) => [o.latitude, o.longitude])).pad(0.4), { maxZoom: 16 });
    };
    render();

    const sel = (id: string, key: keyof Filter) => (root.querySelector(id) as HTMLSelectElement).addEventListener('change', (e) => { f[key] = (e.target as HTMLSelectElement).value; render(key === 'area'); });
    sel('#f-year', 'year'); sel('#f-month', 'month'); sel('#f-area', 'area');

    root.addEventListener('click', (e) => {
      const t = e.target as HTMLElement;
      const ly = t.closest<HTMLElement>('[data-layer]');
      if (ly) { mode = ly.dataset.layer as any; root.querySelectorAll('[data-layer]').forEach((b) => b.setAttribute('aria-selected', String(b === ly))); render(); return; }
      if (t.closest('#f-clear')) { Object.assign(f, emptyFilter()); ['#f-year', '#f-month', '#f-area'].forEach((id) => ((root.querySelector(id) as HTMLSelectElement).value = 'all')); render(); map?.fitBounds(allBounds()); return; }
      if (t.closest('#f-reset')) { map?.fitBounds(allBounds()); return; }
      const ar = t.closest<HTMLElement>('[data-area]');
      if (ar) { f.area = ar.dataset.area!; (root.querySelector('#f-area') as HTMLSelectElement).value = f.area; render(true); return; }
      const tg = t.closest<HTMLElement>('.panel-toggle');
      if (tg) { const open = tg.getAttribute('aria-expanded') !== 'true'; tg.setAttribute('aria-expanded', String(open)); root.querySelector('#map-panel')!.classList.toggle('open', open); setTimeout(() => map?.invalidateSize(), 50); }
    });

    /* ---------- 民眾目擊回報 ---------- */
    const $ = <T extends HTMLElement = HTMLInputElement>(id: string) => root.querySelector('#' + id) as T;
    const form = $<HTMLFormElement>('rp-form'), filterBody = $<HTMLElement>('filter-body'), pickTip = $<HTMLElement>('pick-tip');
    const err = $<HTMLElement>('rp-err'), locMsg = $<HTMLElement>('rp-loc-msg'), prev = $<HTMLElement>('rp-prev');
    let reporting = false, photo = '', pickMarker: any = null, rpLayer: any = null, shared: Report[] = [];
    const showRp = () => $('show-rp').checked;

    const rpPopup = (r: Report) => `<div class="pop rp-pop">
      <p class="pop-tag rp">${r.source === 'shared' ? '民眾回報・已審核' : '民眾回報・僅你可見'}</p>
      ${r.photo ? `<img src="${h(r.photo)}" alt="螢火蟲目擊照片">` : ''}
      <h4>${h(r.date)} ${h(r.time)}</h4>
      <dl><dt>大約數量</dt><dd>${h(r.countRange)}</dd><dt>環境</dt><dd>${h(r.habitat)}</dd>${r.nickname ? `<dt>回報者</dt><dd>${h(r.nickname)}</dd>` : ''}</dl>
      ${r.note ? `<p>${h(r.note)}</p>` : ''}
      <p class="fine">位置已模糊至約 ${siteConfig.reports.blurMeters} 公尺範圍。</p>
      ${r.source === 'local' ? `<button class="rp-del" data-del="${h(r.id)}">刪除這筆回報</button>` : ''}
    </div>`;

    const allReports = () => { const mine = loadLocal(); const ids = new Set(mine.map((r) => r.id)); return [...mine, ...shared.filter((r) => !ids.has(r.id))]; };

    const renderReports = (openId = '') => {
      const list = allReports();
      $<HTMLElement>('rp-list').innerHTML = `<p class="lab">民眾目擊回報（${list.length}）</p>` + (list.length
        ? list.slice(0, 8).map((r) => `<button class="area-row" data-rp="${h(r.id)}"><span>${h(r.date)}・${h(r.habitat)}</span><span class="num">${h(r.countRange)}</span></button>`).join('')
        : '<p class="muted">還沒有回報。點上方「回報我看到的螢火蟲」新增第一筆。</p>');
      if (!map) return;
      rpLayer?.remove(); rpLayer = null;
      if (!showRp()) return;
      rpLayer = L.layerGroup();
      list.forEach((r) => {
        const m = L.marker([r.latitude, r.longitude], { icon: L.divIcon({ className: 'rp-mark', html: '<i></i>', iconSize: [20, 20] }), title: `民眾回報 ${r.date}` }).bindPopup(rpPopup(r), { maxWidth: 260 });
        (m as any)._rid = r.id;
        m.addTo(rpLayer);
        if (r.id === openId) setTimeout(() => { map.setView([r.latitude, r.longitude], Math.max(map.getZoom(), 15)); m.openPopup(); }, 60);
      });
      rpLayer.addTo(map);
    };

    const setLoc = (lat: number, lng: number, src: string) => {
      $('rp-lat').value = lat.toFixed(5); $('rp-lng').value = lng.toFixed(5);
      locMsg.textContent = `已${src}：${lat.toFixed(4)}, ${lng.toFixed(4)}（公開時會模糊化）`;
      locMsg.classList.add('ok');
      if (map) {
        if (!pickMarker) pickMarker = L.marker([lat, lng], { icon: L.divIcon({ className: 'pick-mark', html: '<i></i>', iconSize: [26, 26] }), interactive: false }).addTo(map);
        else pickMarker.setLatLng([lat, lng]);
      }
      pickTip.hidden = true;
    };

    const openReport = (on: boolean) => {
      reporting = on;
      form.hidden = !on; filterBody.hidden = on;
      pickTip.hidden = !on || !map;
      mapEl.classList.toggle('picking', on);
      const panel = root.querySelector('#map-panel')!, tg = root.querySelector('.panel-toggle')!;
      panel.classList.toggle('open', on || panel.classList.contains('open'));
      tg.setAttribute('aria-expanded', String(panel.classList.contains('open')));
      if (!on) { pickMarker?.remove(); pickMarker = null; form.reset(); ($('rp-date') as HTMLInputElement).value = todayISO(); photo = ''; prev.hidden = true; prev.innerHTML = ''; err.textContent = ''; locMsg.textContent = '請在地圖上點選看到螢火蟲的地方。'; locMsg.classList.remove('ok'); }
      else (window.innerWidth < 900 ? mapEl : form).scrollIntoView({ behavior: 'smooth', block: 'start' });
      setTimeout(() => map?.invalidateSize(), 60);
    };

    if (map) {
      map.on('click', (e: any) => { if (reporting) { setLoc(e.latlng.lat, e.latlng.lng, '選擇位置'); if (window.innerWidth < 900) form.scrollIntoView({ behavior: 'smooth', block: 'start' }); } });
      map.on('popupopen', (e: any) => {
        const del = e.popup.getElement()?.querySelector('[data-del]') as HTMLElement | null;
        if (del) del.onclick = () => { removeLocal(del.dataset.del!); map.closePopup(); renderReports(); };
      });
    }
    ['rp-lat', 'rp-lng'].forEach((id) => $(id).addEventListener('change', () => {
      const lat = +$('rp-lat').value, lng = +$('rp-lng').value;
      if (lat && lng) setLoc(lat, lng, '輸入座標');
    }));
    $('rp-geo').addEventListener('click', () => {
      if (!navigator.geolocation) { locMsg.textContent = '此瀏覽器不支援定位，請在地圖上點選。'; return; }
      locMsg.textContent = '定位中…';
      navigator.geolocation.getCurrentPosition(
        (p) => { setLoc(p.coords.latitude, p.coords.longitude, '取得目前位置'); map?.setView([p.coords.latitude, p.coords.longitude], 16); },
        () => { locMsg.textContent = '無法取得目前位置（可能未授權定位），請改在地圖上點選。'; },
        { enableHighAccuracy: true, timeout: 10000 });
    });
    $('rp-photo').addEventListener('change', async () => {
      const file = $('rp-photo').files?.[0]; if (!file) return;
      prev.hidden = false; prev.innerHTML = '<p class="fine">處理照片中…</p>';
      try {
        photo = await compressPhoto(file);
        prev.innerHTML = `<img src="${photo}" alt="照片預覽"><button type="button" class="btn-text" id="rp-rm">移除照片</button>`;
        $('rp-rm').addEventListener('click', () => { photo = ''; prev.hidden = true; prev.innerHTML = ''; $('rp-photo').value = ''; });
      } catch (x: any) { photo = ''; prev.innerHTML = `<p class="rp-err">${h(x.message)}</p>`; $('rp-photo').value = ''; }
    });
    $('rp-open').addEventListener('click', () => openReport(true));
    $('rp-cancel').addEventListener('click', () => openReport(false));
    $('show-rp').addEventListener('change', () => renderReports());
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const lat = +$('rp-lat').value, lng = +$('rp-lng').value, date = $('rp-date').value;
      const problems: string[] = [];
      if (!lat || !lng) problems.push('請在地圖上點選或輸入位置');
      else if (lat < 21.8 || lat > 25.4 || lng < 119.3 || lng > 122.1) problems.push('位置看起來不在臺灣，請再確認');
      if (!date) problems.push('請填寫觀察日期'); else if (date > todayISO()) problems.push('觀察日期不能是未來');
      if (!$('rp-agree').checked) problems.push('請勾選同意公開顯示');
      if (problems.length) { err.textContent = problems.join('；'); return; }
      err.textContent = '';
      const btn = $<HTMLButtonElement>('rp-submit'); btn.disabled = true; btn.textContent = '送出中…';
      const b = blur(lat, lng);
      const res = await addReport({ date, time: $('rp-time').value, latitude: b.lat, longitude: b.lng, countRange: $<HTMLSelectElement>('rp-count').value, habitat: $<HTMLSelectElement>('rp-hab').value, note: $<HTMLTextAreaElement>('rp-note').value.trim(), nickname: $('rp-name').value.trim(), photo });
      btn.disabled = false; btn.textContent = '送出回報';
      if (!res.stored && !res.sent) { err.textContent = '無法保存回報（瀏覽器可能停用了儲存空間）。'; return; }
      openReport(false);
      renderReports(res.report.id);
      note.hidden = false;
      note.textContent = res.error ? `已收到回報。${res.error}` : res.sent ? '感謝回報！已送交團隊審核，通過後會公開顯示。' : '感謝回報！這筆回報已保存在你的瀏覽器中。';
      setTimeout(() => { if (mapEl.classList.contains('no-tiles')) note.textContent = TILE_MSG; else note.hidden = true; }, 6000);
    });
    root.addEventListener('click', (e) => {
      const r = (e.target as HTMLElement).closest<HTMLElement>('[data-rp]'); if (!r || !map) return;
      rpLayer?.eachLayer((m: any) => { if (m._rid === r.dataset.rp) { map.setView(m.getLatLng(), Math.max(map.getZoom(), 15)); m.openPopup(); } });
    });
    renderReports();
    loadShared().then((list) => { shared = list; if (list.length) renderReports(); });
    initReveal(root);
    const ro = new ResizeObserver(() => map?.invalidateSize()); ro.observe(mapEl);
    return () => { ro.disconnect(); map?.remove(); };
  },
};
