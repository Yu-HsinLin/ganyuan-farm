// 螢火蟲資料的共用篩選與統計：地圖頁、首頁、數據頁皆由此計算，確保數字一致。
import { fireflyObservations } from '../data/fireflyObservations';

export type Filter = { year: string; month: string; area: string };
export const emptyFilter = (): Filter => ({ year: 'all', month: 'all', area: 'all' });

export const years = [...new Set(fireflyObservations.map((o) => o.year))].sort();
export const areas = [...new Set(fireflyObservations.map((o) => o.areaName))];
export const species = [...new Set(fireflyObservations.map((o) => o.species))];
export const habitats = [...new Set(fireflyObservations.map((o) => o.habitatType))];

export function filterObs(f: Filter) {
  return fireflyObservations.filter((o) =>
    (f.year === 'all' || o.year === +f.year) && (f.month === 'all' || o.month === +f.month) && (f.area === 'all' || o.areaName === f.area));
}

export function sumBy<T>(list: T[], key: (o: T) => string | number, val: (o: T) => number = () => 1) {
  const m = new Map<string | number, number>();
  list.forEach((o) => m.set(key(o), (m.get(key(o)) || 0) + val(o)));
  return m;
}

export function stats(list = fireflyObservations) {
  const byMonth = sumBy(list, (o) => o.month, (o) => o.observedCount);
  let peak = 0, peakV = -1;
  byMonth.forEach((v, k) => { if (v > peakV) { peakV = v; peak = +k; } });
  return {
    records: list.length,
    individuals: list.reduce((a, o) => a + o.observedCount, 0),
    areas: new Set(list.map((o) => o.areaName)).size,
    peakMonth: list.length ? peak : 0,
    activeMonths: [...byMonth.keys()].map(Number).sort((a, b) => a - b),
  };
}

export const monthLabel = (m: number) => (m ? `${m} 月` : '—');
