import { filterObs, emptyFilter, years, areas, species, habitats, stats, sumBy, type Filter } from '../lib/firefly';
import { lineChart, barChart, hBarChart, donutChart, scatterChart, corr, C, SERIES } from '../lib/charts';
import { marketEvents, eventStatus } from '../data/marketEvents';
import { annualYield, monthlyHarvest, imperfectReuse, processableRate, giftCalcDefaults, calcGiftBox } from '../data/agricultureData';
import { esg } from '../data/sustainabilityData';
import { h, icon, tag, fmt, initReveal, countUp } from '../lib/ui';

const MONTHS = [3, 4, 5, 6, 7, 8, 9, 10];
const fig = (id: string, title: string, note = '', kind = '') => `<figure class="fig-block ${kind}"><figcaption><h4>${title}</h4>${tag('simData')}</figcaption><div id="${id}"></div><p class="read" id="${id}-read">${note}</p></figure>`;

export default {
  title: '數據洞察',
  html: () => `
<section class="page-hero band">
  <p class="eyebrow">NATURE IN NUMBERS</p>
  <h1>從數據，看見土地的變化。</h1>
  <p class="lead">把觀察、市集與農作的紀錄放在一起看。以下圖表皆以本地資料動態計算，可透過篩選即時更新。</p>
  <p class="notice">${icon('info', 16)} 本頁所有數據皆為<strong>模擬分析數據</strong>，僅用於展示分析功能，不可據此推論真實生態關係或農園實際經營狀況。</p>
  <nav class="subnav" aria-label="分析主題">
    <button data-jump="ins-ff">螢火蟲生態分析</button><button data-jump="ins-mk">農園市集分析</button><button data-jump="ins-ag">農產品與循環經濟</button><button data-jump="ins-esg">ESG 永續影響力</button>
  </nav>
</section>

<section class="band night" id="ins-ff">
  <header class="shead"><p class="eyebrow">01 · Firefly ecology</p><h2>螢火蟲生態分析</h2><p class="lead">與螢火蟲地圖共用同一份模擬觀察資料。</p></header>
  <div class="filters">
    <label class="sel dark"><span>年份</span><select id="i-year"><option value="all">全部年份</option>${years.map((y) => `<option value="${y}">${y}</option>`).join('')}</select></label>
    <label class="sel dark"><span>月份</span><select id="i-month"><option value="all">全部月份</option>${Array.from({ length: 12 }, (_, i) => `<option value="${i + 1}">${i + 1} 月</option>`).join('')}</select></label>
    <label class="sel dark"><span>區域</span><select id="i-area"><option value="all">全部區域</option>${areas.map((a) => `<option>${h(a)}</option>`).join('')}</select></label>
    <button class="btn-line light" id="i-clear">清除篩選</button>
  </div>
  <div class="stats-row" id="i-stats"></div>
  <div class="fig-grid light-figs">
    ${fig('c-month', '每月觀察紀錄趨勢', '', 'wide')}
    ${fig('c-area', '不同區域觀察紀錄比較')}
    ${fig('c-species', '不同物種觀察比例')}
    ${fig('c-habitat', '不同棲地環境觀察比較')}
    ${fig('c-temp', '溫度與觀察數量關係')}
    ${fig('c-hum', '濕度與觀察數量關係')}
    ${fig('c-light', '光照程度與觀察數量關係')}
  </div>
</section>

<section class="band" id="ins-mk">
  <header class="shead"><p class="eyebrow">02 · Market</p><h2>農園市集分析</h2><p class="lead">使用與市集行事曆相同的示意活動資料。</p></header>
  <div class="stats-row light" id="m-stats"></div>
  <div class="fig-grid">
    ${fig('c-mk-month', '每月擺攤活動次數', '', 'wide')}
    ${fig('c-mk-loc', '不同活動地點分布')}
    ${fig('c-mk-type', '活動類型比例')}
  </div>
</section>

<section class="band beige" id="ins-ag">
  <header class="shead"><p class="eyebrow">03 · Produce & circularity</p><h2>農產品與循環經濟分析</h2><p class="lead">獨立的農業模擬資料，用來說明格外品再利用的可能性。</p></header>
  <div class="stats-row light" id="a-stats"></div>
  <div class="fig-grid">
    ${fig('c-ag-year', '紅薏仁年度產量', '一般規格品與格外品的模擬產量堆疊比較。', 'wide')}
    ${fig('c-ag-month', '2026 年各月採收量', '採收集中在 8–9 月（模擬）。')}
    ${fig('c-ag-ratio', '一般規格品與格外品比例', '')}
    ${fig('c-ag-reuse', '格外品再利用情境', '依可加工格外品重量分配的情境假設。', 'wide')}
  </div>
  <div class="calc reveal" id="calc">
    <div class="calc-in">
      <p class="eyebrow">Scenario calculator</p>
      <h3>ESG 庇護共好禮盒情境試算 ${tag('simData')}</h3>
      ${[
        ['imperfectKg', '可利用格外品重量', '公斤', 50, 1000, 10],
        ['gramsPerBox', '每盒使用薏仁重量', '公克', 40, 400, 10],
        ['pricePerBox', '每盒售價', '元', 200, 2000, 10],
        ['costPerBox', '每盒成本', '元', 100, 1500, 10],
        ['minutesPerBox', '每盒庇護工時', '分鐘', 5, 90, 5],
      ].map(([k, l, u, mn, mx, st]) => `<div class="calc-row"><label for="k-${k}">${l}</label>
        <input type="range" id="k-${k}" data-k="${k}" min="${mn}" max="${mx}" step="${st}" value="${(giftCalcDefaults as any)[k]}">
        <span class="calc-num"><input type="number" data-k="${k}" min="${mn}" max="${mx}" step="${st}" value="${(giftCalcDefaults as any)[k]}" aria-label="${l}（${u}）"><small>${u}</small></span></div>`).join('')}
      <button class="btn-text" id="calc-reset">${icon('reset', 16)} 恢復預設值</button>
    </div>
    <div class="calc-out" id="calc-out" aria-live="polite"></div>
  </div>
</section>

<section class="band" id="ins-esg">
  <header class="shead"><p class="eyebrow">04 · ESG impact</p><h2>ESG 永續影響力</h2><p class="shead-note">依團隊 USR 提案：環境面對應 SDG 12、15；社會面對應 SDG 8、10；治理面對應 SDG 2、17。</p><p class="lead">以下為計畫的<strong>預期目標</strong>，進度條表示目標設定的相對強度，並非已達成的實際成果。</p></header>
  <div class="esg3">${(['E', 'S', 'G'] as const).map((k) => `<article class="reveal"><p class="esg-l">${k}</p><h3>${esg[k].title}<small>${esg[k].zh}</small></h3>
    <ul>${esg[k].items.map((it) => `<li><b>${h(it.name)}</b><span>${h(it.target)}</span><i class="meter"><i style="width:${it.metric}%"></i></i></li>`).join('')}</ul>${tag('expected')}</article>`).join('')}</div>
</section>`,

  mount(root: HTMLElement) {
    const f: Filter = emptyFilter();
    let ffClean: (() => void)[] = [];
    const $ = (id: string) => root.querySelector('#' + id) as HTMLElement;
    const read = (id: string, t: string) => { $(id + '-read').textContent = t; };

    const renderFF = () => {
      ffClean.forEach((c) => c()); ffClean = [];
      const list = filterObs(f);
      const st = stats(list);
      $('i-stats').innerHTML = [['觀察紀錄', st.records, '筆'], ['模擬個體數', st.individuals, '隻'], ['區域數', st.areas, '區'], ['高峰月份', st.peakMonth, '月']]
        .map(([l, v, u]) => `<div><span class="k">${l}</span><b class="num" data-count="${v}">${v || '—'}</b><small>${v ? u : ''}</small></div>`).join('');
      countUp($('i-stats'));

      const bm = sumBy(list, (o) => o.month, (o) => o.observedCount);
      const bmN = sumBy(list, (o) => o.month);
      ffClean.push(lineChart($('c-month'), MONTHS.map((m) => `${m}月`), [
        { name: '模擬個體數', values: MONTHS.map((m) => bm.get(m) || 0), color: C.fire },
      ], { unit: '隻', height: 280 }));
      read('c-month', list.length ? `在目前篩選下，${st.peakMonth} 月的模擬個體數最高（共 ${bmN.get(st.peakMonth) || 0} 筆紀錄）；模擬資料設定春末（4–5 月）為觀察高峰，用來示範季節趨勢的呈現方式。` : '此篩選條件下沒有資料。');

      const ba = sumBy(list, (o) => o.areaName, (o) => o.observedCount);
      ffClean.push(barChart($('c-area'), areas.map((a) => a.replace('示意區', '')), [{ name: '模擬個體數', values: areas.map((a) => ba.get(a) || 0), color: C.fire }], { unit: '隻' }));
      const topA = [...ba].sort((a, b) => b[1] - a[1])[0];
      read('c-area', topA ? `${topA[0]}的模擬個體數最多（${topA[1]} 隻）。區域差異來自模擬參數，不代表真實棲地品質。` : '此篩選條件下沒有資料。');

      const bs = sumBy(list, (o) => o.species, (o) => o.observedCount);
      ffClean.push(donutChart($('c-species'), species.map((s, i) => ({ label: s, value: bs.get(s) || 0, color: [C.fire, C.sage, C.clay, '#F7F4EA', C.moss][i % 5] })), { unit: '隻' }));
      const topS = [...bs].sort((a, b) => b[1] - a[1])[0];
      read('c-species', topS ? `示意物種中以「${topS[0]}」佔比最高。物種名稱僅為示意，並非實際鑑定結果。` : '此篩選條件下沒有資料。');

      const bh = sumBy(list, (o) => o.habitatType, (o) => o.observedCount);
      ffClean.push(hBarChart($('c-habitat'), habitats.map((x) => ({ label: x, value: bh.get(x) || 0, color: C.fire })).sort((a, b) => b.value - a.value), { unit: '隻' }));
      read('c-habitat', list.length ? '比較不同棲地類型的模擬個體數，可作為未來實際調查時的分析欄位設計參考。' : '此篩選條件下沒有資料。');

      const sc = (id: string, key: 'temperature' | 'humidity' | 'lightLevel', name: string, unit: string) => {
        const pts = list.map((o) => ({ x: o[key], y: o.observedCount, label: `${o.areaName} ${o.observationDate}` }));
        ffClean.push(scatterChart($(id), pts, { xUnit: unit, yUnit: '隻', xName: name, color: C.fire }));
        const r = corr(pts);
        const dir = Math.abs(r) < 0.2 ? '幾乎沒有線性關係' : r > 0 ? '呈正向關係' : '呈負向關係';
        read(id, pts.length > 2 ? `模擬資料中${name}與觀察數量${dir}（相關係數 r = ${r.toFixed(2)}）。虛線為示意趨勢線，此結果來自模擬設定，不能推論真實生態關係。` : '資料筆數不足，無法計算相關性。');
      };
      sc('c-temp', 'temperature', '溫度', '°C');
      sc('c-hum', 'humidity', '濕度', '%');
      sc('c-light', 'lightLevel', '光照程度', 'lux');
    };
    renderFF();

    const sel = (id: string, k: keyof Filter) => ($(id) as HTMLSelectElement).addEventListener('change', (e) => { f[k] = (e.target as HTMLSelectElement).value; renderFF(); });
    sel('i-year', 'year'); sel('i-month', 'month'); sel('i-area', 'area');
    $('i-clear').addEventListener('click', () => { Object.assign(f, emptyFilter()); ['i-year', 'i-month', 'i-area'].forEach((id) => (($(id) as HTMLSelectElement).value = 'all')); renderFF(); });

    // 市集分析
    const now = new Date();
    const st = marketEvents.map((e) => ({ e, k: eventStatus(e, now).key }));
    const thisYear = marketEvents.filter((e) => e.date.startsWith(String(now.getFullYear())));
    $('m-stats').innerHTML = [['示意活動總數', marketEvents.length, '場'], [`${now.getFullYear()} 年活動`, thisYear.length, '場'], ['即將到來', st.filter((x) => x.k === 'upcoming' || x.k === 'live').length, '場'], ['已取消', st.filter((x) => x.k === 'cancelled').length, '場']]
      .map(([l, v, u]) => `<div><span class="k">${l}</span><b class="num" data-count="${v}">${v}</b><small>${u}</small></div>`).join('');
    countUp($('m-stats'));
    const monthKeys = [...new Set(marketEvents.map((e) => e.date.slice(0, 7)))].sort();
    const done = monthKeys.map((m) => marketEvents.filter((e) => e.date.startsWith(m) && !e.cancelled).length);
    const canc = monthKeys.map((m) => marketEvents.filter((e) => e.date.startsWith(m) && e.cancelled).length);
    const cleanups: (() => void)[] = [];
    cleanups.push(barChart($('c-mk-month'), monthKeys.map((m) => `${+m.slice(5)}月`), [{ name: '舉辦／預計舉辦', values: done, color: C.forest }, { name: '已取消', values: canc, color: C.beige }], { unit: '場', stacked: true }));
    read('c-mk-month', `近幾個月平均每月約 ${fmt(marketEvents.length / monthKeys.length, 1)} 場示意活動；月份依瀏覽日期動態產生。`);
    const loc = sumBy(marketEvents, (e) => e.location.replace('（示意地點）', ''));
    cleanups.push(hBarChart($('c-mk-loc'), [...loc].map(([l, v]) => ({ label: String(l), value: v, color: C.sage })).sort((a, b) => b.value - a.value), { unit: '場' }));
    read('c-mk-loc', '校園與鄰近行政區是主要擺攤範圍（示意）。');
    const typ = sumBy(marketEvents, (e) => e.type);
    cleanups.push(donutChart($('c-mk-type'), [...typ].map(([l, v], i) => ({ label: String(l), value: v, color: SERIES[i] })), { unit: '場' }));
    read('c-mk-type', '農夫市集與校園市集為主要活動類型（示意）。');

    // 農業
    const last = annualYield[annualYield.length - 1];
    const procKg = Math.round(last.imperfect * processableRate);
    $('a-stats').innerHTML = [[`${last.year} 年模擬產量`, last.standard + last.imperfect, '公斤'], ['格外品比例', Math.round((last.imperfect / (last.standard + last.imperfect)) * 100), '%'], ['可加工格外品', procKg, '公斤'], ['預估禮盒數', calcGiftBox({ ...giftCalcDefaults, imperfectKg: procKg }).boxes, '盒']]
      .map(([l, v, u]) => `<div><span class="k">${l}</span><b class="num" data-count="${v}">${fmt(+v)}</b><small>${u}</small></div>`).join('');
    countUp($('a-stats'));
    cleanups.push(barChart($('c-ag-year'), annualYield.map((d) => String(d.year)), [{ name: '一般規格品', values: annualYield.map((d) => d.standard), color: C.forest }, { name: '格外品', values: annualYield.map((d) => d.imperfect), color: C.coix }], { unit: '公斤', stacked: true, height: 280 }));
    cleanups.push(barChart($('c-ag-month'), monthlyHarvest.map((d) => `${d.month}月`), [{ name: '一般規格品', values: monthlyHarvest.map((d) => d.standard), color: C.forest }, { name: '格外品', values: monthlyHarvest.map((d) => d.imperfect), color: C.coix }], { unit: '公斤', stacked: true }));
    cleanups.push(donutChart($('c-ag-ratio'), [{ label: '一般規格品', value: last.standard, color: C.forest }, { label: '格外品', value: last.imperfect, color: C.coix }], { unit: '公斤' }));
    read('c-ag-ratio', `${last.year} 年模擬資料中，格外品約佔 ${Math.round((last.imperfect / (last.standard + last.imperfect)) * 100)}%，其中約 ${Math.round(processableRate * 100)}% 符合食用標準、可再加工。`);
    cleanups.push(hBarChart($('c-ag-reuse'), imperfectReuse.map((d, i) => ({ label: d.label, value: d.value, color: [C.coix, C.clay, C.fire, C.sage, C.moss][i] })), { unit: '%' }));

    // 試算
    const calc = { ...giftCalcDefaults };
    const out = $('calc-out');
    const renderCalc = () => {
      const r = calcGiftBox(calc);
      out.innerHTML = `<p class="eyebrow">Estimated result</p>
        <p class="big"><b class="num">${fmt(r.boxes)}</b><small>盒　預估可製作禮盒數量</small></p>
        <dl class="kv calc-kv"><dt>預估營收</dt><dd class="num">NT$ ${fmt(r.revenue)}</dd><dt>預估變動成本</dt><dd class="num">NT$ ${fmt(r.cost)}</dd>
        <dt>預估邊際貢獻</dt><dd class="num ${r.contribution < 0 ? 'neg' : ''}">NT$ ${fmt(r.contribution)}</dd><dt>邊際貢獻率</dt><dd class="num">${fmt(r.margin * 100, 1)}%</dd><dt>挽救格外品</dt><dd class="num">${fmt(r.rescuedKg, 1)} 公斤</dd><dt>庇護培訓工時</dt><dd class="num">${fmt(r.hours)} 小時</dd></dl>
        <p class="fine">計算方式：禮盒數 = 格外品重量 ÷ 每盒用量（無條件捨去）；邊際貢獻 = 營收 − 變動成本；庇護培訓工時 = 禮盒數 × 每盒工時。這些影響力數字即為「永續數位履歷」與區塊鏈憑證預計記錄的內容。所有數據皆為情境試算，不代表農園實際產量或營收。</p>`;
    };
    renderCalc();
    const calcEl = $('calc');
    calcEl.addEventListener('input', (e) => {
      const t = e.target as HTMLInputElement; const k = t.dataset.k as keyof typeof calc; if (!k) return;
      const v = Math.max(0, Number(t.value) || 0); (calc as any)[k] = v;
      calcEl.querySelectorAll<HTMLInputElement>(`[data-k="${k}"]`).forEach((i) => { if (i !== t) i.value = String(v); });
      renderCalc();
    });
    $('calc-reset').addEventListener('click', () => { Object.assign(calc, giftCalcDefaults); Object.entries(calc).forEach(([k, v]) => calcEl.querySelectorAll<HTMLInputElement>(`[data-k="${k}"]`).forEach((i) => (i.value = String(v)))); renderCalc(); });

    root.addEventListener('click', (e) => { const j = (e.target as HTMLElement).closest<HTMLElement>('[data-jump]'); if (j) document.getElementById(j.dataset.jump!)?.scrollIntoView({ behavior: 'smooth' }); });
    initReveal(root);
    return () => { ffClean.forEach((c) => c()); cleanups.forEach((c) => c()); };
  },
};
