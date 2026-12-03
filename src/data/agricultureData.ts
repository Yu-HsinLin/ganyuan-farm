// 農業「模擬」分析資料：僅供展示分析與試算功能，不代表農園實際產量或營收。

export const annualYield = [
  // 單位：公斤
  { year: 2022, standard: 1180, imperfect: 360 },
  { year: 2023, standard: 1260, imperfect: 410 },
  { year: 2024, standard: 1120, imperfect: 450 },
  { year: 2025, standard: 1340, imperfect: 430 },
  { year: 2026, standard: 1410, imperfect: 470 },
];

// 2026 年各月採收量（公斤，模擬）
export const monthlyHarvest = [
  { month: 7, standard: 180, imperfect: 60 },
  { month: 8, standard: 520, imperfect: 170 },
  { month: 9, standard: 390, imperfect: 120 },
  { month: 10, standard: 160, imperfect: 60 },
  { month: 11, standard: 110, imperfect: 40 },
  { month: 12, standard: 50, imperfect: 20 },
];

// 格外品可能的再利用情境（佔可加工格外品重量 %，模擬）
export const imperfectReuse = [
  { label: '烘焙原料（餅乾）', value: 40 },
  { label: '研磨成粉', value: 25 },
  { label: '焙炒茶', value: 20 },
  { label: '食農教育教材', value: 10 },
  { label: '堆肥回田', value: 5 },
];

// 可加工格外品比例（扣除不適食用部分，模擬）
export const processableRate = 0.82;

// ESG 禮盒試算預設值
export const giftCalcDefaults = {
  imperfectKg: 380,
  gramsPerBox: 120,
  pricePerBox: 680,
  costPerBox: 430,
  minutesPerBox: 25, // 每盒庇護員工參與烘焙與組裝的工時（分鐘，情境假設）
};

export function calcGiftBox({ imperfectKg, gramsPerBox, pricePerBox, costPerBox, minutesPerBox = 0 }: { imperfectKg: number; gramsPerBox: number; pricePerBox: number; costPerBox: number; minutesPerBox?: number }) {
  const boxes = gramsPerBox > 0 ? Math.floor((imperfectKg * 1000) / gramsPerBox) : 0;
  const revenue = boxes * pricePerBox;
  const cost = boxes * costPerBox;
  return { boxes, revenue, cost, contribution: revenue - cost, margin: revenue ? (revenue - cost) / revenue : 0, rescuedKg: (boxes * gramsPerBox) / 1000, hours: (boxes * minutesPerBox) / 60 };
}
