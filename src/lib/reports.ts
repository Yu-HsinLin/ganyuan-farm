// 螢火蟲「民眾目擊回報」：
// - 預設存在瀏覽者自己的瀏覽器（localStorage），只有本人看得到。
// - 若 siteConfig.reports.endpoint 設定了 Google Apps Script 網址，回報會同時送到團隊的試算表，
//   並讀回「審核通過」的回報顯示給所有訪客（見 docs/apps-script.gs）。
import { siteConfig } from '../data/siteConfig';

export type Report = {
  id: string;
  createdAt: string;
  date: string; // 觀察日期 YYYY-MM-DD
  time: string; // HH:MM
  latitude: number; // 已模糊化的位置
  longitude: number;
  countRange: string;
  habitat: string;
  note: string;
  nickname: string;
  photo: string; // data URL（已縮圖、已去除 EXIF）
  source: 'local' | 'shared';
};

const KEY = 'ganyuan-firefly-reports-v1';
const cfg = siteConfig.reports;

export function loadLocal(): Report[] {
  try { return JSON.parse(localStorage.getItem(KEY) || '[]'); } catch { return []; }
}
function saveLocal(list: Report[]) {
  localStorage.setItem(KEY, JSON.stringify(list));
}

/** 將座標模糊到網格（約 blurMeters 公尺），避免公開精確棲地位置 */
export function blur(lat: number, lng: number) {
  const dLat = cfg.blurMeters / 111320;
  const dLng = cfg.blurMeters / (111320 * Math.cos((lat * Math.PI) / 180));
  return { lat: +(Math.round(lat / dLat) * dLat).toFixed(5), lng: +(Math.round(lng / dLng) * dLng).toFixed(5) };
}

/** 重新繪製到 canvas：縮小尺寸並移除 EXIF（含 GPS） */
export function compressPhoto(file: File, maxPx = cfg.photoMaxPx): Promise<string> {
  return new Promise((resolve, reject) => {
    if (!file.type.startsWith('image/')) return reject(new Error('請選擇圖片檔案'));
    if (file.size > 15 * 1024 * 1024) return reject(new Error('圖片超過 15 MB'));
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      const s = Math.min(1, maxPx / Math.max(img.width, img.height));
      const c = document.createElement('canvas');
      c.width = Math.round(img.width * s); c.height = Math.round(img.height * s);
      c.getContext('2d')!.drawImage(img, 0, 0, c.width, c.height);
      URL.revokeObjectURL(url);
      resolve(c.toDataURL('image/jpeg', 0.78));
    };
    img.onerror = () => { URL.revokeObjectURL(url); reject(new Error('無法讀取這張圖片，請改用 JPG 或 PNG')); };
    img.src = url;
  });
}

export async function addReport(r: Omit<Report, 'id' | 'createdAt' | 'source'>): Promise<{ report: Report; sent: boolean; stored: boolean; error?: string }> {
  const report: Report = { ...r, id: 'R' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), createdAt: new Date().toISOString(), source: 'local' };
  let stored = true, sent = false, error: string | undefined;
  try { saveLocal([report, ...loadLocal()]); } catch {
    // 照片太大導致空間不足時，改存不含照片的版本
    try { saveLocal([{ ...report, photo: '' }, ...loadLocal()]); error = '瀏覽器空間不足，照片未保存在本機。'; } catch { stored = false; }
  }
  if (cfg.endpoint) {
    try {
      // text/plain 可避免跨網域預檢請求，Apps Script 以 e.postData.contents 讀取
      const res = await fetch(cfg.endpoint, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(report) });
      sent = res.ok;
      if (!res.ok) error = '送出到伺服器失敗，已先保存在本機。';
    } catch { error = '目前無法連線，回報已先保存在本機。'; }
  }
  return { report, sent, stored, error };
}

export function removeLocal(id: string) {
  try { saveLocal(loadLocal().filter((r) => r.id !== id)); } catch { /* 忽略 */ }
}

/** 讀取審核通過的共享回報（未設定 endpoint 時回傳空陣列） */
export async function loadShared(): Promise<Report[]> {
  if (!cfg.endpoint) return [];
  try {
    const res = await fetch(cfg.endpoint + (cfg.endpoint.includes('?') ? '&' : '?') + 'approved=1');
    const data = await res.json();
    return (Array.isArray(data) ? data : []).map((r: any) => ({ ...r, latitude: +r.latitude, longitude: +r.longitude, source: 'shared' as const }));
  } catch { return []; }
}

export const COUNT_RANGES = ['1–5 隻', '6–20 隻', '21–50 隻', '50 隻以上'];
