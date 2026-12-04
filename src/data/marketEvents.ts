import workshopImg from '../assets/hakka-coix-workshop.jpg';
import teaImg from '../assets/sanxia-tea-2026.jpg';

export type MarketEvent = {
  id: string; date: string; endDate?: string; isPeriod?: boolean;
  start: string; end: string; name: string; type: string;
  location: string; mapQuery: string; products: string[]; description: string;
  image: string; facebookUrl: string; googleMapsUrl: string;
  isDemo: boolean; cancelled?: boolean;
};
const pad = (n: number) => String(n).padStart(2, '0');
export const toISODate = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const official: MarketEvent[] = [
  {
    id: 'official-ketagalan-2026', date: '2026-04-03', start: '10:00', end: '18:00',
    name: '凱道農玩節', type: '農夫市集', location: '凱達格蘭大道及總統府前北廣場',
    mapQuery: '凱達格蘭大道', products: [],
    description: '依農園官方 Facebook 貼文整理：兒童節連假農玩活動，集結全台農會與青農，包含農產、加工好物及餐飲。農園當日販售品項未於截圖列明。年份由提供者確認為 2026 年。',
    image: '', facebookUrl: '', googleMapsUrl: '', isDemo: false,
  },
  {
    id: 'official-sanxia-tea-2026', date: '2026-03-29', start: '11:00', end: '19:00',
    name: '三峽綠茶季・春萌無限', type: '節慶活動', location: '國立臺北大學三峽校區行政大樓後方廣場',
    mapQuery: '國立臺北大學三峽校區行政大樓', products: [],
    description: '2026 第六屆三峽綠茶季「春萌無限」，活動整體為 3/28–3/29。農園官方貼文明確公告 3/29 擺攤，因此行事曆僅列農園參與日。販售品項未於截圖列明。',
    image: teaImg, facebookUrl: '', googleMapsUrl: '', isDemo: false,
  },
  {
    id: 'official-hakka-workshop-2026', date: '2026-01-17', endDate: '2026-02-28', isPeriod: true,
    start: '', end: '', name: '假日農場・薏仁 × 工藝', type: '食農體驗',
    location: '新北市客家文化園區', mapQuery: '新北市客家文化園區', products: [],
    description: '依官方貼文及海報整理：115 年（2026 年）1/17–2/28 假日舉辦，適合國小三至六年級及親子參加。這是體驗活動期間，並非每日擺攤公告；各場日期、時間與報名方式請向農園確認。本網站不自行推算場次。',
    image: workshopImg, facebookUrl: '', googleMapsUrl: '', isDemo: false,
  },
];

// 以下四筆僅供介面展示，日期隨瀏覽當天變動，不是正式行程。
const demoRaw = [
  { id: 'demo-01', dayOffset: -13, start: '13:00', end: '17:00', name: '食農教育體驗日', type: '食農體驗', location: '柑園農園周邊（示意地點）', mapQuery: '新北市樹林區柑園', products: ['紅薏仁'], description: '示範活動：認識穀物與友善耕作，並非實際開放報名的課程。' },
  { id: 'demo-02', dayOffset: 4, start: '08:30', end: '13:00', name: '三峽假日小農市集', type: '農夫市集', location: '三峽區（示意地點）', mapQuery: '新北市三峽區', products: ['紅薏仁', '當季蔬菜'], description: '示範活動：展示小農市集資訊，並非農園正式公告。' },
  { id: 'demo-03', dayOffset: 11, start: '10:00', end: '16:00', name: '樹林社區農夫市集', type: '農夫市集', location: '樹林區（示意地點）', mapQuery: '新北市樹林區', products: ['紅薏仁', '紅薏仁粉'], description: '示範活動：展示格外品料理介紹，並非農園正式公告。' },
  { id: 'demo-04', dayOffset: 19, start: '13:30', end: '16:30', name: '紅薏仁食農小教室', type: '食農體驗', location: '柑園農園周邊（示意地點）', mapQuery: '新北市樹林區柑園', products: ['紅薏仁'], description: '示範活動：展示小班制體驗資訊，並非實際開放報名的課程。' },
];
function build(base = new Date()): MarketEvent[] {
  const demos: MarketEvent[] = demoRaw.map((e) => {
    const d = new Date(base.getFullYear(), base.getMonth(), base.getDate());
    d.setDate(d.getDate() + e.dayOffset);
    return { ...e, date: toISODate(d), image: '', facebookUrl: '', googleMapsUrl: '', isDemo: true };
  });
  return [...official, ...demos].map((e) => ({ ...e,
    googleMapsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(e.mapQuery)}`,
  }));
}
export const marketEvents = build();
const WEEK = ['日', '一', '二', '三', '四', '五', '六'];
export const weekdayOf = (iso: string) => '星期' + WEEK[new Date(iso + 'T00:00:00').getDay()];
export const eventTime = (e: MarketEvent) => e.start && e.end ? `${e.start}–${e.end}` : '時間待確認';
export const eventDate = (e: MarketEvent) => e.isPeriod
  ? `${e.date}～${e.endDate}（假日；確切場次待確認）`
  : `${e.date} ${weekdayOf(e.date)}`;
export function eventStatus(e: MarketEvent, now = new Date()) {
  if (e.cancelled) return { key: 'cancelled', text: '已取消' };
  const s = new Date(`${e.date}T${e.start || '00:00'}:00`);
  const t = new Date(`${e.endDate || e.date}T${e.end || '23:59'}:59`);
  if (now < s) return { key: 'upcoming', text: '即將舉辦' };
  if (now <= t) return { key: 'live', text: e.isPeriod ? '活動期間（場次待確認）' : '進行中' };
  return { key: 'past', text: '已結束' };
}
export function upcomingEvents(n = 3, now = new Date()) {
  return marketEvents.filter((e) => !e.isPeriod && ['upcoming', 'live'].includes(eventStatus(e, now).key))
    .sort((a, b) => a.date.localeCompare(b.date)).slice(0, n);
}
