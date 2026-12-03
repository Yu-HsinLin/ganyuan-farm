# 北大柑園樂活農園｜品牌網站與螢火蟲生態資訊平台

> 我很醜可是、我很 Natural
> 白天，看見土地的美好。夜晚，尋找自然的微光。

臺北大學 USR 永續競賽數位應用展示成果。純前端網站：不需資料庫、後端、會員系統或管理後台，所有內容都來自 `src/data` 的本地資料檔。

## 快速開始

需要 Node.js 18 以上。

```bash
npm install      # 安裝 Vite 與 TypeScript（唯二的開發相依套件）
npm run dev      # 本機開發，預設 http://localhost:5173
npm run build    # 型別檢查 + 打包到 dist/
npm run preview  # 預覽打包結果
```

## 網站頁面

| 網址 | 頁面 | 主要功能 |
|---|---|---|
| `#home` | 首頁 | Hero、近期擺攤、品牌故事、螢火蟲專區、自然好物、數據預覽、永續共好、Facebook／YouTube |
| `#story` | 關於農園 | 品牌故事章節、紅薏仁的一年時間軸、文化與生態理念 |
| `#map` | 螢火蟲地圖 | Leaflet 互動地圖、年份／月份／區域篩選、紀錄點／熱區切換、即時統計、民眾目擊回報（位置＋照片）、生態教育 |
| `#market` | 農園市集 | 月曆模式／列表模式、切換月份、返回本月、即將到來／歷史活動、地點篩選、活動詳情 |
| `#products` | 自然好物 | 分類篩選、搜尋、產品詳細視窗、紅薏仁數位產品履歷（示意） |
| `#insights` | 數據洞察 | 螢火蟲 7 張圖表（隨篩選更新）、市集分析、農產品與循環經濟、ESG 禮盒試算、ESG 影響力 |
| `#sustainability` | 永續共好 | 溯源流程、MR 教育與展區、「我很醜，可是我很有溫度」ESG 庇護共好禮盒（市場分析、三方共生模式、溫暖度×能力度、禮盒內容、食安紅線、B2B 採購指南、科技應用）、預期成果與 SDGs、參考資料 |
| `#trace` | 永續數位履歷（示意） | 禮盒 QR Code 開啟頁：農園端（含 SGS 檢驗）、工場端、影響力端、區塊鏈 SBT 憑證、「守護柑園火金姑」數位生態徽章 |

路由使用 `#名稱` 形式，部署到任何靜態主機都不需要額外的轉址設定。

## 修改內容：只改資料檔

所有資料集中於 `src/data`，頁面元件不寫死資料。改一個檔案，網站上所有用到它的地方都會同步更新。

| 檔案 | 內容 | 使用位置 |
|---|---|---|
| `siteConfig.ts` | 品牌名稱、標語、Facebook／YouTube 網址、聯絡資訊、主視覺照片 | 導覽列、Footer、首頁 |
| `marketEvents.ts` | 擺攤活動 | 首頁近期擺攤、市集行事曆、市集分析 |
| `products.ts` | 農產品與溯源資訊 | 首頁好物、產品頁、產品詳細視窗 |
| `fireflyObservations.ts` | 螢火蟲**模擬**觀察紀錄（44 筆） | 首頁螢火蟲專區、螢火蟲地圖、螢火蟲分析 |
| `socialPosts.ts` | Facebook 貼文（手動維護） | 首頁農園日常 |
| `youtubeVideos.ts` | 固定播放的 YouTube 影片（選填） | 首頁影片嵌入 |
| `agricultureData.ts` | 農業模擬資料、禮盒試算公式 | 數據洞察 |
| `sustainabilityData.ts` | USR 提案內容：禮盒、市場分析、商業模式、食安紅線、科技應用、預期成果、SDGs、參考資料、履歷示意資料 | 永續共好、永續數位履歷、數據洞察 |

### 社群串接（已設定）

- **Facebook**：`siteConfig.facebookUrl` 已設為農園粉絲專頁，首頁以 Facebook 官方「粉絲專頁外掛」嵌入最新貼文，不需 API 金鑰。若不想嵌入，把 `facebookPagePlugin` 改為 `false`。
- **YouTube**：`siteConfig.youtubeChannelId` 已設為「我很醜可是我很Natural」頻道，首頁嵌入頻道的「最新上傳影片」播放清單，頻道有新影片時網站會自動顯示，不需修改程式。
- 少數瀏覽器或擋廣告外掛會封鎖第三方嵌入，此時頁面會顯示「前往粉絲專頁／頻道」的按鈕。

### 螢火蟲目擊回報

螢火蟲地圖頁提供「回報我看到的螢火蟲」：在地圖上點選位置（或使用目前位置、輸入座標），填寫日期、數量、環境、描述並可上傳照片。

- 照片上傳前會自動縮圖到 1280 px，並重新繪製以移除 GPS 等 EXIF 資訊。
- 公開顯示的位置會模糊到約 100 公尺（`siteConfig.reports.blurMeters`），保護棲地與回報者隱私。
- **預設**：回報只存在回報者自己的瀏覽器（localStorage），其他訪客看不到。
- **讓所有人看到**：照 `docs/apps-script.gs` 檔頭的步驟建立 Google 試算表收件端，把網址填入 `siteConfig.reports.endpoint`。回報會進入試算表、照片存入雲端硬碟；團隊把 `approved` 欄改成 `TRUE` 後，該筆回報才會出現在所有訪客的地圖上。這樣不需要自己架設後端或資料庫。

### 依提案書整理的內容

永續共好頁與永續數位履歷頁的文字依團隊 USR 提案書整理。以下仍需在正式上線前確認：

- 綠色保育標章的證書字號、SGS 檢驗報告（目前為示意）。
- 合作庇護工場（提案以喜憨兒新北新莊庇護工場為標竿參考，尚未洽談），及其 ISO 22000／HACCP 有效證書。
- 原住民族薏苡文化故事卡內容須經相關族人確認及授權。
- 禮盒概念圖（`src/assets/giftbox-concept.jpg`）為提案書中的 AI 算圖，已標示為示意；圖中認證圖示僅為設計位置。

### 常見替換

- **固定播放某支影片**：在 `youtubeVideos.ts` 填入 `videoId`（網址 `watch?v=` 後面那串），首頁會改播這支影片。
- **精選故事**：`socialPosts.ts` 目前為示意內容；改寫成農園真實貼文並填入每篇的 `facebookUrl`，按鈕就會連到原始貼文（未填時連到粉絲專頁）。
- **照片**：把照片放到 `public/images/`，再在 `siteConfig.images`、`products[].image`、`socialPosts[].image`、`marketEvents` 的 `image` 填入 `/images/檔名.jpg`。沒有照片時顯示品牌插畫。
- **正式活動**：`marketEvents.ts` 目前用 `dayOffset` 相對今天產生示意日期；取得正式行程後，改成固定日期即可。
- **真實螢火蟲調查**：依相同欄位替換 `fireflyObservations` 陣列，並把 `isDemo` 設為 `false`，同時更新頁面上的模擬資料說明。

## 資料標示原則

網站以 `siteConfig.ts` 的 `dataLabels` 統一標示資料性質：品牌資訊、示意內容、模擬生態資料、模擬分析數據、預期成果、提案構想、待農園提供。

- 螢火蟲分布與數量皆為模擬資料，地圖頁明確說明「並非實際棲地調查結果」，且不提供前往觀察點的導航。
- 擺攤活動為示意資料，不冒充農園正式公告。
- ESG 數字為預期目標或情境試算，不宣稱為實際成果。
- 不使用官方產銷履歷標章，不捏造成立年份、創辦人故事、合作單位或認證。
- 原住民族文化內容須經相關族人確認及授權，目前僅保留架構。

## 技術架構

- **Vite + TypeScript**，原生 ES Modules，無前端框架；打包後的 JS 約 140 KB（未壓縮前）。
- **Leaflet 1.9.4**（透過 unpkg CDN 載入）＋ **OpenStreetMap** 圖磚；Leaflet 必要樣式已內嵌在 `src/styles.css`。若圖磚無法載入，地圖會自動改用示意地理參考線並提示。
- **圖表**：`src/lib/charts.ts` 自製輕量 SVG 圖表（折線、長條、堆疊長條、水平長條、甜甜圈、散佈圖），有 Hover／觸控 Tooltip、圖例、單位與響應式重繪，不依賴外部函式庫。
- **行事曆**：自製元件（`src/pages/market.ts`）。
- **圖示**：內嵌 Lucide 風格的線條 SVG。
- **字體**：Google Fonts（Noto Serif TC、Noto Sans TC、Cormorant Garamond、Inter）。
- **動畫**：Scroll Reveal、統計數字動畫、螢火蟲緩慢漂浮、地圖光點微光；全部支援 `prefers-reduced-motion`。

> 規格書建議 React、Recharts、React Leaflet 與 Tailwind。本版改用無框架寫法，相依套件少、打包體積小，部署也更簡單，功能與規格一致。若團隊希望改用 React，資料檔（`src/data`）可直接沿用。

## 專案結構

```
├── index.html
├── public/images/          # 放置實拍照片
├── src/
│   ├── main.ts             # 導覽列、Footer、路由
│   ├── styles.css          # 全站樣式（含 Leaflet 核心樣式）
│   ├── data/               # 所有本地資料
│   ├── lib/
│   │   ├── ui.ts           # 共用元件、插畫、動畫、對話視窗
│   │   ├── charts.ts       # SVG 圖表
│   │   ├── firefly.ts      # 螢火蟲資料篩選與統計（地圖與數據頁共用）
│   │   └── reports.ts      # 民眾目擊回報：儲存、照片縮圖、位置模糊化
│   └── pages/              # 七個頁面
├── docs/apps-script.gs     # （選用）回報收件端：Google 試算表 + 雲端硬碟
└── package.json
```

## 部署

### Vercel
1. 把專案推到 GitHub。
2. Vercel → New Project → 匯入 repository。
3. Framework 選 **Vite**（Build Command `npm run build`、Output Directory `dist`），按 Deploy。

### Netlify
1. Add new site → Import from Git。
2. Build command：`npm run build`；Publish directory：`dist`。

### 其他靜態主機（GitHub Pages 等）
執行 `npm run build`，把 `dist/` 資料夾內容上傳即可。若部署在子路徑（例如 `https://帳號.github.io/repo/`），在專案根目錄新增 `vite.config.ts`：

```ts
import { defineConfig } from 'vite';
export default defineConfig({ base: '/repo/' });
```

## 外部資源

網站主要功能皆使用本地資料。僅以下項目需要網路：OpenStreetMap 地圖圖磚、Leaflet 函式庫（unpkg）、Google Fonts、Facebook 粉絲專頁外掛、YouTube 嵌入，以及（若有設定）目擊回報的 Google Apps Script。OpenStreetMap 圖資來源標示保留在地圖右下角。
