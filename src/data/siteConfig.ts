// 網站全域設定：品牌、社群網址、聯絡資訊、圖片。
// 空字串 '' 代表「待設定」：網站會顯示待設定狀態，不會產生不存在的連結。

export const siteConfig = {
  name: '北大柑園樂活農園',
  nameEn: 'Beida Ganyuan Lohas Farm',
  sloganLines: ['我很醜可是', '我很 Natural'],
  slogan: '我很醜可是、我很 Natural',
  tagline: '從土地出發，讓自然發光。',
  brandCopy: '自然不必完美，每一份土地的產物，都有值得被看見的價值。',

  // 社群連結（農園官方）
  facebookUrl: 'https://www.facebook.com/uglybuthealthy',
  youtubeUrl: 'https://www.youtube.com/@uglybuthealthy1',
  // YouTube 頻道 ID（UC 開頭）：用來嵌入「最新上傳影片」播放清單，頻道有新影片時網站自動更新
  youtubeChannelId: 'UC-ckT8vhLPQoTtt8rNcpyvw',
  // 是否嵌入 Facebook 粉絲專頁官方外掛（顯示最新貼文，不需 API 金鑰）
  facebookPagePlugin: true,

  // 螢火蟲目擊回報
  reports: {
    // 留空：回報只存在瀏覽者自己的瀏覽器（localStorage）。
    // 填入 Google Apps Script 網址（見 docs/apps-script.gs）：回報會送到團隊的 Google 試算表，
    // 審核通過（approved = TRUE）的回報會顯示給所有訪客。
    endpoint: '',
    photoMaxPx: 1280, // 上傳前自動縮圖，並移除照片中的 GPS 等 EXIF 資訊
    blurMeters: 100, // 公開顯示時將位置模糊到約 100 公尺，保護棲地與回報者隱私
  },

  // 聯絡資訊：待農園提供
  contact: {
    email: 'uglybuthealthy1@gmail.com',
    phone: '0935 309 130',
    address: '新北市樹林區西園里柑園街二段276巷',
    hours: '',
  },

  // 圖片：填入照片路徑（例如 '/images/hero.jpg'，放在 public/images）即會取代插畫
  images: {
    hero: '',
    story: '',
    firefly: '',
  },

  project: {
    name: '臺北大學 USR 永續共創計畫',
    note: '本網站為大學 USR 永續競賽之數位應用展示原型，部分內容為示意或模擬資料，均已於頁面中標示。',
  },
};

// 資料標示類型：網站所有區塊都用這組標籤區分真實與模擬資訊
export const dataLabels = {
  real: { text: '品牌資訊', tone: 'real' },
  sample: { text: '示意內容', tone: 'sample' },
  simEco: { text: '模擬生態資料', tone: 'sim' },
  simData: { text: '模擬分析數據', tone: 'sim' },
  expected: { text: '預期成果', tone: 'expected' },
  proposal: { text: '提案構想', tone: 'proposal' },
  pending: { text: '待農園提供', tone: 'pending' },
};
