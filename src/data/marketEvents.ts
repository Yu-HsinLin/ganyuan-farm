// 擺攤活動「示意」資料。日期相對於瀏覽當下的系統日期產生，確保展示時永遠有即將到來的活動。
// 這些並非農園正式公告；取得正式行程後，把 dayOffset 改為固定的 date: 'YYYY-MM-DD' 即可。

const raw = [
  { id: 'mk-01', dayOffset: -58, start: '09:00', end: '15:00', name: '北大校園綠色市集', type: '校園市集', location: '臺北大學三峽校區（示意地點）', mapQuery: '國立臺北大學三峽校區', products: ['紅薏仁', '紅薏仁茶'], description: '與校內永續社團合作的校園小市集，介紹紅薏仁與格外品的故事。' },
  { id: 'mk-02', dayOffset: -41, start: '08:30', end: '13:00', name: '三峽假日小農市集', type: '農夫市集', location: '三峽區（示意地點）', mapQuery: '新北市三峽區', products: ['紅薏仁', '當季蔬菜'], description: '假日早晨的小農市集，現場分享紅薏仁的料理方式。' },
  { id: 'mk-03', dayOffset: -27, start: '10:00', end: '16:00', name: '樹林社區農夫市集', type: '農夫市集', location: '樹林區（示意地點）', mapQuery: '新北市樹林區', products: ['紅薏仁', '紅薏仁粉'], description: '社區型市集，與鄰里分享友善耕作的日常。' },
  { id: 'mk-04', dayOffset: -13, start: '13:00', end: '17:00', name: '食農教育體驗日', type: '食農體驗', location: '柑園農園周邊（示意地點）', mapQuery: '新北市樹林區柑園', products: ['紅薏仁', '格外品紅薏仁'], description: '帶領學生認識紅薏仁從田間到餐桌的過程。', cancelled: true },
  { id: 'mk-05', dayOffset: -6, start: '09:00', end: '14:00', name: '板橋永續生活節', type: '節慶活動', location: '板橋區（示意地點）', mapQuery: '新北市板橋區', products: ['紅薏仁', '紅薏仁茶', '紅薏仁粉'], description: '以永續生活為主題的大型展售活動。' },
  { id: 'mk-06', dayOffset: 0, start: '09:00', end: '18:00', name: '北大冬日校園市集', type: '校園市集', location: '臺北大學三峽校區（示意地點）', mapQuery: '國立臺北大學三峽校區', products: ['紅薏仁', '紅薏仁茶'], description: '期末前的校園市集，同步展示螢火蟲地圖與 ESG 禮盒提案。' },
  { id: 'mk-07', dayOffset: 4, start: '08:30', end: '13:00', name: '三峽假日小農市集', type: '農夫市集', location: '三峽區（示意地點）', mapQuery: '新北市三峽區', products: ['紅薏仁', '當季蔬菜'], description: '每月固定的假日小農市集。' },
  { id: 'mk-08', dayOffset: 11, start: '10:00', end: '16:00', name: '樹林社區農夫市集', type: '農夫市集', location: '樹林區（示意地點）', mapQuery: '新北市樹林區', products: ['紅薏仁', '紅薏仁粉', '格外品紅薏仁'], description: '介紹格外品紅薏仁的料理應用。' },
  { id: 'mk-09', dayOffset: 19, start: '13:30', end: '16:30', name: '紅薏仁食農小教室', type: '食農體驗', location: '柑園農園周邊（示意地點）', mapQuery: '新北市樹林區柑園', products: ['紅薏仁'], description: '小班制食農體驗：認識穀物、分級與簡單料理。' },
  { id: 'mk-10', dayOffset: 33, start: '09:00', end: '15:00', name: '北大校園綠色市集', type: '校園市集', location: '臺北大學三峽校區（示意地點）', mapQuery: '國立臺北大學三峽校區', products: ['紅薏仁', '紅薏仁茶'], description: '新學期校園市集。' },
  { id: 'mk-11', dayOffset: 47, start: '09:00', end: '14:00', name: '新春年貨小農市集', type: '節慶活動', location: '板橋區（示意地點）', mapQuery: '新北市板橋區', products: ['紅薏仁', '紅薏仁粉', '紅薏仁茶'], description: '年節前的小農展售，同步展示「福穀共好」禮盒概念。' },
];

const pad = (n) => String(n).padStart(2, '0');
export const toISODate = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

function build(base = new Date()) {
  const today = new Date(base.getFullYear(), base.getMonth(), base.getDate());
  return raw.map((e) => {
    const d = new Date(today);
    d.setDate(d.getDate() + e.dayOffset);
    return {
      ...e,
      date: toISODate(d),
      image: '', // 活動照片路徑；空白時顯示插畫
      facebookUrl: '', // Facebook 公告連結；待設定
      googleMapsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(e.mapQuery)}`,
      isDemo: true,
    };
  });
}

export const marketEvents = build();

const WEEK = ['日', '一', '二', '三', '四', '五', '六'];
export const weekdayOf = (iso) => '星期' + WEEK[new Date(iso + 'T00:00:00').getDay()];

/** 依系統時間計算狀態：已取消 / 進行中 / 已結束 / 即將舉辦 */
export function eventStatus(e, now = new Date()) {
  if (e.cancelled) return { key: 'cancelled', text: '已取消' };
  const s = new Date(`${e.date}T${e.start}:00`);
  const t = new Date(`${e.date}T${e.end}:00`);
  if (now < s) return { key: 'upcoming', text: '即將舉辦' };
  if (now <= t) return { key: 'live', text: '進行中' };
  return { key: 'past', text: '已結束' };
}

export function upcomingEvents(n = 3, now = new Date()) {
  return marketEvents
    .filter((e) => ['upcoming', 'live'].includes(eventStatus(e, now).key))
    .sort((a, b) => a.date.localeCompare(b.date))
    .slice(0, n);
}
