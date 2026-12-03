import { marketEvents, eventStatus, weekdayOf, toISODate } from '../data/marketEvents';
import { h, icon, tag, photoOr, extLink, openModal, initReveal } from '../lib/ui';

const locations = [...new Set(marketEvents.map((e) => e.location))];

export function eventDetail(id: string) {
  const e = marketEvents.find((x) => x.id === id);
  if (!e) return;
  const st = eventStatus(e);
  openModal(`<div class="ev-modal">
  <div class="ev-modal-art">${photoOr(e.image, 'market', `${e.name} 活動情境插畫`)}</div>
  <div class="ev-modal-body">
    <p class="meta"><span class="status st-${st.key}">${st.text}</span> ${tag('sample')}</p>
    <h3>${h(e.name)}</h3>
    <dl class="kv">
      <dt>日期</dt><dd class="num">${e.date.replace(/-/g, '.')}　${weekdayOf(e.date)}</dd>
      <dt>時間</dt><dd class="num">${e.start} – ${e.end}</dd>
      <dt>地點</dt><dd>${h(e.location)}</dd>
      <dt>類型</dt><dd>${h(e.type)}</dd>
      <dt>販售產品</dt><dd>${e.products.map(h).join('、')}</dd>
    </dl>
    <p>${h(e.description)}</p>
    <div class="row-btns">
      <a class="btn-line" href="${h(e.googleMapsUrl)}" target="_blank" rel="noopener noreferrer">${icon('pin')} Google Maps</a>
      ${extLink(e.facebookUrl, 'Facebook 公告')}
    </div>
    <p class="fine">此為示意活動資料，日期依瀏覽當下自動產生，並非農園正式公告。地圖連結僅搜尋行政區域。</p>
  </div></div>`, e.name);
}

/** 首頁與市集頁共用的活動列表列 */
export function eventRow(e: (typeof marketEvents)[number]) {
  const d = new Date(e.date + 'T00:00:00');
  const st = eventStatus(e);
  return `<li class="ev-row st-${st.key}">
  <div class="ev-date"><span class="ev-m num">${d.getMonth() + 1}月</span><span class="ev-d num">${String(d.getDate()).padStart(2, '0')}</span><span class="ev-w">${weekdayOf(e.date)}</span></div>
  <div class="ev-main">
    <p class="meta"><span class="status st-${st.key}">${st.text}</span><span>${h(e.type)}</span></p>
    <h3>${h(e.name)}</h3>
    <p class="ev-info"><span>${icon('clock', 16)}<b class="num">${e.start}–${e.end}</b></span><span>${icon('pin', 16)}${h(e.location)}</span></p>
    <p class="ev-prod">${e.products.map((p) => `<span>${h(p)}</span>`).join('')}</p>
  </div>
  <div class="ev-act">
    <button class="btn-text" data-event="${e.id}">查看詳細資訊 ${icon('arrow', 16)}</button>
    <a class="btn-text" href="${h(e.googleMapsUrl)}" target="_blank" rel="noopener noreferrer">地圖連結 ${icon('pin', 16)}</a>
  </div></li>`;
}

export default {
  title: '農園市集',
  html: () => `
<section class="page-hero band">
  <p class="eyebrow">MARKET CALENDAR</p>
  <h1>在市集，與自然相遇。</h1>
  <p class="lead">把田裡的穀物帶到人群裡。這裡整理了近期與過去的擺攤行程，點選日期即可查看活動資訊。</p>
  <p class="notice">${icon('info', 16)} 以下活動皆為<strong>示意資料</strong>，日期依瀏覽當下自動產生，不代表農園正式公告。</p>
</section>
<section class="band cal-wrap">
  <div class="cal-bar">
    <div class="seg" role="tablist" aria-label="顯示模式">
      <button role="tab" data-mode="cal" aria-selected="true">月曆模式</button>
      <button role="tab" data-mode="list" aria-selected="false">活動列表</button>
    </div>
    <label class="sel"><span>地點</span><select id="mk-loc"><option value="all">全部地點</option>${locations.map((l) => `<option>${h(l)}</option>`).join('')}</select></label>
  </div>
  <div id="mk-view"></div>
</section>`,
  mount(root: HTMLElement) {
    const now = new Date();
    const s = { mode: 'cal', y: now.getFullYear(), m: now.getMonth(), loc: 'all', when: 'upcoming', sel: toISODate(now) };
    const view = root.querySelector('#mk-view') as HTMLElement;
    const filtered = () => marketEvents.filter((e) => s.loc === 'all' || e.location === s.loc);

    const renderCal = () => {
      const first = new Date(s.y, s.m, 1), days = new Date(s.y, s.m + 1, 0).getDate(), pad = first.getDay();
      const evs = filtered();
      const todayIso = toISODate(new Date());
      let cells = '';
      for (let i = 0; i < pad; i++) cells += '<div class="cal-c is-empty"></div>';
      for (let d = 1; d <= days; d++) {
        const iso = toISODate(new Date(s.y, s.m, d));
        const list = evs.filter((e) => e.date === iso);
        cells += `<button class="cal-c${list.length ? ' has' : ''}${iso === todayIso ? ' today' : ''}${iso === s.sel ? ' sel' : ''}" data-day="${iso}" aria-label="${s.m + 1}月${d}日${list.length ? `，${list.length} 場活動` : ''}">
          <span class="num">${d}</span>${list.map((e) => `<em class="pill st-${eventStatus(e).key}">${h(e.name)}</em>`).join('')}</button>`;
      }
      const dayList = evs.filter((e) => e.date === s.sel);
      view.innerHTML = `<div class="cal-grid-wrap">
        <div class="cal-head">
          <button class="icon-btn" data-nav="-1" aria-label="上個月">${icon('left', 20)}</button>
          <h2 class="num">${s.y}<small>年</small> ${s.m + 1}<small>月</small></h2>
          <button class="icon-btn" data-nav="1" aria-label="下個月">${icon('right', 20)}</button>
          <button class="btn-chip" data-nav="0">返回本月</button>
        </div>
        <div class="cal-wd">${'日一二三四五六'.split('').map((w) => `<span>${w}</span>`).join('')}</div>
        <div class="cal-grid">${cells}</div>
        <p class="legend-row"><span><i class="lg st-upcoming"></i>即將舉辦</span><span><i class="lg st-live"></i>進行中</span><span><i class="lg st-past"></i>已結束</span><span><i class="lg st-cancelled"></i>已取消</span></p>
      </div>
      <aside class="cal-side">
        <p class="eyebrow">Selected day</p>
        <h3 class="num">${s.sel.replace(/-/g, '.')} <small>${weekdayOf(s.sel)}</small></h3>
        ${dayList.length ? `<ul class="ev-list compact">${dayList.map(eventRow).join('')}</ul>` : '<p class="muted">這一天沒有擺攤活動。點選月曆上有標記的日期查看。</p>'}
      </aside>`;
    };

    const renderList = () => {
      const t = new Date();
      let evs = filtered().filter((e) => {
        const k = eventStatus(e, t).key;
        if (s.when === 'upcoming') return k === 'upcoming' || k === 'live';
        if (s.when === 'past') return k === 'past' || k === 'cancelled';
        return true;
      });
      evs = evs.sort((a, b) => (s.when === 'past' ? b.date.localeCompare(a.date) : a.date.localeCompare(b.date)));
      view.innerHTML = `<div class="seg small" role="tablist" aria-label="活動篩選">
        ${[['upcoming', '即將到來'], ['past', '歷史活動'], ['all', '全部活動']].map(([k, l]) => `<button data-when="${k}" aria-selected="${s.when === k}">${l}</button>`).join('')}
      </div>
      ${evs.length ? `<ul class="ev-list">${evs.map(eventRow).join('')}</ul>` : '<p class="empty">目前沒有符合條件的活動。</p>'}`;
    };

    const render = () => { (s.mode === 'cal' ? renderCal : renderList)(); view.className = s.mode === 'cal' ? 'cal-layout' : 'list-layout'; };
    render();

    root.addEventListener('click', (ev) => {
      const t = ev.target as HTMLElement;
      const mode = t.closest<HTMLElement>('[data-mode]');
      if (mode) { s.mode = mode.dataset.mode!; root.querySelectorAll('[data-mode]').forEach((b) => b.setAttribute('aria-selected', String(b === mode))); render(); return; }
      const nav = t.closest<HTMLElement>('[data-nav]');
      if (nav) { const n = +nav.dataset.nav!; if (n === 0) { const d = new Date(); s.y = d.getFullYear(); s.m = d.getMonth(); s.sel = toISODate(d); } else { const d = new Date(s.y, s.m + n, 1); s.y = d.getFullYear(); s.m = d.getMonth(); } render(); return; }
      const day = t.closest<HTMLElement>('[data-day]');
      if (day) { s.sel = day.dataset.day!; render(); return; }
      const when = t.closest<HTMLElement>('[data-when]');
      if (when) { s.when = when.dataset.when!; render(); return; }
      const e = t.closest<HTMLElement>('[data-event]');
      if (e) eventDetail(e.dataset.event!);
    });
    (root.querySelector('#mk-loc') as HTMLSelectElement).addEventListener('change', (e) => { s.loc = (e.target as HTMLSelectElement).value; render(); });
    initReveal(root);
  },
};
