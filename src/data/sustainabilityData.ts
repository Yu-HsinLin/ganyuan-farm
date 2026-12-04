// 永續共好：內容依團隊 USR 提案書整理。皆為「提案構想」或「預期成果」，不代表已正式合作、販售或達成。
import springImg from '../assets/gift-spring.png';
import dragonImg from '../assets/gift-dragon.png';
import autumnImg from '../assets/gift-autumn.png';

export const traceFlow = [
  { step: '種植', en: 'Plant', text: '記錄田區、播種日期與耕作方式。' },
  { step: '採收', en: 'Harvest', text: '記錄採收日期與批次。' },
  { step: '分級', en: 'Grade', text: '區分一般規格品與格外品。' },
  { step: '加工', en: 'Process', text: '乾燥、脫殼、挑選或烘焙。' },
  { step: '包裝', en: 'Pack', text: '標示批次編號與包裝日期。' },
  { step: '消費者', en: 'Table', text: '掃描 QR Code，看見這袋穀物的來處。' },
];
export const giftFlow = [
  '物理格外品紅薏仁',
  '帶殼低溫冷藏・分批碾磨',
  'SGS 黃麴毒素逐批檢驗',
  '庇護工場烘焙與組裝',
  '企業三節禮盒＋QR 永續履歷',
  '區塊鏈 ESG 影響力憑證',
];

export const mrThemes = [
  { key: 'firefly', title: '螢火蟲生態', en: 'Firefly Ecology', art: 'night', points: ['生命週期', '棲地環境', '光害影響', '生態保育'], text: '在教室裡走進夜晚的水圳邊，看見螢火蟲從卵、幼蟲到成蟲的變化，理解燈光如何影響牠們。' },
  { key: 'coix', title: '紅薏仁食農教育', en: 'From Seed to Bowl', art: 'field', points: ['種植過程', '農作物生長', '採收與分級', '格外品再利用'], text: '用混合實境把一整年的農事縮短成一堂課，親手「分級」一批紅薏仁，認識格外品的價值。' },
  { key: 'culture', title: '原住民族文化', en: 'Land & Culture', art: 'culture', points: ['土地故事', '地方文化', '傳統農業智慧', '自然與文化的關係'], text: '本主題內容必須由相關族人參與規劃、確認並授權後才會製作；在此之前僅保留架構，不呈現任何特定族群的文化內容。', needsConsent: true },
];

export const courseFlow = ['課前數位學習', '農園實地參訪', 'MR 沉浸式體驗', '學生專題實作', '成果回饋農園'];

// ---------- 「我很醜，可是我很有溫度」ESG 庇護共好禮盒 ----------
export const giftProposal = {
  name: '「我很醜，可是我很有溫度」ESG 庇護共好禮盒',
  theme: '自然共好・全穀升級再造紅薏仁禮盒',
  en: 'IMPERFECT BY NATURE, BEAUTIFUL BY HEART',
  intro: '把外觀不均或去殼碎裂、但符合食用標準的紅薏仁「物理格外品」磨粉製餅，由具國際食安認證的庇護工場烘焙組裝，成為企業三節的 ESG 採購禮盒。',
  imageCaption: 'AI 算圖・包裝概念示意。圖中的認證圖示為設計位置示意，實際須以合作庇護工場之有效證書為準。',
};

// 市場分析（來源見 references）
export const marketFacts = [
  { figure: '9 成', label: '市售薏仁仰賴進口', text: '本地生產比例低，國產紅薏仁格外品又常被大幅折價，小農難以靠初級農產支撐生態維護成本。', ref: 'proposal' },
  { figure: '10%', label: '公部門法定優先採購比率', text: '依《優先採購身心障礙福利機構團體或庇護工場生產物品及服務辦法》，自 2025 年 1 月 1 日起，義務採購單位的優先採購比率為 10%。', ref: 'law' },
  { figure: 'GRI 204-1', label: '企業社創採購揭露', text: '經濟部中小及新創企業署「Buying Power」社會創新採購獎勵機制；企業可於永續報告書以 GRI 204-1（當地供應商採購比例）揭露。', ref: 'buyingpower' },
];

// 三方共生商業模式（CSV × 商業模式畫布）
export const bmcParties = ['供給端：北大柑園樂活農園', '製造端：庇護工場', '需求端：企業與機構採購方'];
export const bmcRows: { k: string; v: [string, string, string] }[] = [
  { k: '核心定位', v: ['友善耕作紅薏仁的物理格外品', '具國際食安認證的烘焙生產與企業履約夥伴', '尋求減廢影響力、員工福利與採購指標達標的企業與機構'] },
  { k: '價值主張', v: ['全物利用提升農產毛利，支撐綠保螢火蟲棲地', '以三節常態化客製禮盒平抑淡旺季', '單筆預算同時達成環境循環與社會共融雙重揭露'] },
  { k: '痛點緩解', v: ['解決碎粒／次級品去化難題，建立穩定 B2B 通路', '降低對中秋單一檔期依賴，以標準化製程減緩人力負荷', '對應公部門 10% 優採比率與企業 Buying Power／GRI 204-1 需求'] },
  { k: '法規與執行前提', v: ['嚴守物理分級、低溫冷藏儲藏與第三方真菌毒素逐批檢驗', '庇護員工須實質參與烘焙或組裝，嚴禁外部成品進貨轉售', '欲申報 Buying Power 者，須向「社會創新組織登錄資料庫」登錄之單位採購'] },
];
export const benchmarkNote = '提案以鄰近、具 ISO 22000 與 HACCP 雙認證的喜憨兒新北新莊庇護工場作為品管與效益標竿參考；目前尚未洽談或簽訂任何合作。';

// 高溫暖度 × 高能力度 雙軌信號
export const dualSignals = [
  { k: '能力度 Competence', t: '專業品質看得見', d: '在禮盒外盒與簡報最顯眼處呈現合作工場的 ISO 22000／HACCP 認證，與逐批 SGS 檢驗報告。' },
  { k: '溫暖度 Warmth', t: '守護與共融說得出', d: '守護北大柑園螢火蟲棲地、支持庇護職人手作；以「自然性線索」把外型差異重新詮釋為無農藥友善耕作與風土的印記。' },
];

// 禮盒內容
export const boxContents = [
  { t: '紅薏仁全穀手工餅', d: '以物理格外品紅薏仁磨粉製餅，消除視覺瑕疵，回歸精品農產點心的標準。' },
  { t: '原住民族薏苡文化故事卡', d: '介紹薏苡與土地文化的故事卡；內容須經相關族人確認及授權後才會製作。', consent: true },
  { t: '薏苡種子手作吊飾', d: '以篩選剩餘的帶殼薏苡種子製成小吊飾，讓禮盒成為「實體禮盒＋文化手作」。' },
  { t: '永續數位履歷 QR Code', d: '外盒專屬 QR Code，一掃即可查閱農園、工場與影響力三端的批次紀錄。' },
];

// B2B ESG 採購指南（單頁規格書）
export const procurementGuide = ['報價與最低訂購量', '交期與三節檔期排程', '食安檢驗報告（逐批 SGS）', '社創／優先採購核銷資格說明', '減碳估算與庇護工時數據模板'];

// 食安與配方紅線
export const foodSafety = [
  { k: '原料', v: '限收粒徑不均或碎裂之「物理性」格外品，不收發霉、蟲蛀等品質瑕疵品' },
  { k: '儲存', v: '帶殼低溫冷藏、分批碾磨，降低真菌毒素風險' },
  { k: '驗收', v: '每批委託 SGS 檢驗，總黃麴毒素 ≤ 4 µg/kg 方可驗收' },
  { k: '製程', v: '庇護員工實質參與烘焙或組裝，不得以進貨轉售方式販售' },
];

export const giftBoxes = [
  {
    season: '春節',
    name: '福穀共好',
    en: 'Spring Festival',
    color: '#A65D45',
    image: springImg,
    text: '以穀物象徵豐收與分享，送出新年第一份共好的心意。',
  },
  {
    season: '端午',
    name: '穀香自然',
    en: 'Dragon Boat Festival',
    color: '#82936C',
    image: dragonImg,
    text: '初夏的穀香與草葉氣息，適合作為員工與客戶的節令問候。',
  },
  {
    season: '中秋',
    name: '微光團圓',
    en: 'Mid-Autumn',
    color: '#E8D27A',
    image: autumnImg,
    text: '以螢火蟲微光為設計意象，把團圓與土地守護放進同一個禮盒。',
  },
];

// 科技應用與數位信任架構
export const techLayers = [
  { key: 'qr', title: 'QR Code 永續數位履歷', en: 'Digital passport', text: '每盒外盒配置專屬 QR Code，採購方與受禮者一掃即可查閱農園端、工場端與影響力端的批次紀錄。', link: '#trace', linkText: '看看履歷頁長什麼樣子' },
  { key: 'sbt', title: '區塊鏈 ESG 影響力憑證', en: 'Soulbound ESG badge', text: '訂單驗收後，把減碳估算值、格外品再利用重量與庇護工時寫入區塊鏈，鑄造不可轉讓的「永續影響力數位憑證（SBT）」，供企業附於永續報告書（GRI 204-1）或 Buying Power 評選佐證，避免漂綠質疑。' },
  { key: 'firefly', title: '螢火蟲數位共創地圖導流', en: 'Guard the fireflies', text: '履歷頁尾設置「守護柑園火金姑」入口：受禮者領取數位生態徽章後，一鍵進入螢火蟲數位共創地圖與 MR 虛實互動展區資訊，從 B2B 受禮者成為長期的 B2C 社群與保育參與者。', link: '#map', linkText: '前往螢火蟲共創地圖' },
];

// 預期成果與 SDGs
export const outcomes = [
  { dim: '環境面', en: 'Environmental', sdgs: [12, 15], text: '讓國產紅薏仁物理格外品升級再造回到食物鏈，減少農損，並取代長途海運進口薏仁以降低食物里程；以穩定農產收益支撐柑園無農藥棲地與螢火蟲保育。' },
  { dim: '社會面', en: 'Social', sdgs: [8, 10], text: '把企業三節預算轉化為庇護員工常態培訓工時與穩定就業。', refs: ['華碩 2017 年喜憨兒麵包坊專案 SROI 達 1.37:1（提案引用之參考基準）', '新北市勞工局引述：導入技術輔助後，每投入 1 元約可創造 2.01 元社會價值（聯合新聞網報導）'] },
  { dim: '治理面', en: 'Governance', sdgs: [2, 17], text: '建立「小農—庇護工場—企業」非對立的商業合作與區塊鏈透明溯源治理，提升本土雜糧韌性與社創自給能力。' },
];

export const esg = {
  E: {
    title: 'Environmental', zh: '環境',
    items: [
      { name: '格外品升級再造', target: '可加工物理格外品轉為食品原料', metric: 80 },
      { name: '降低食物里程', target: '以國產紅薏仁取代部分進口薏仁', metric: 40 },
      { name: '支撐無農藥棲地', target: '以穩定收益維護綠保螢火蟲棲地', metric: 60 },
      { name: '螢火蟲數位共創監測', target: '累積民眾目擊回報與觀察區域', metric: 50 },
    ],
  },
  S: {
    title: 'Social', zh: '社會',
    items: [
      { name: '庇護員工培訓工時', target: '三節常態訂單轉為穩定培訓工時', metric: 50 },
      { name: '優先採購與社創採購', target: '協助採購方對應 10% 優採與 Buying Power', metric: 40 },
      { name: '受禮者轉為保育社群', target: '數位生態徽章導流至共創地圖與 MR 展區', metric: 30 },
      { name: '原住民族文化教育', target: '經族人確認授權後共同製作故事卡', metric: 20 },
      { name: '臺北大學學生參與', target: '學生團隊協助數位行銷與教育推廣', metric: 60 },
    ],
  },
  G: {
    title: 'Governance', zh: '治理',
    items: [
      { name: 'QR 永續數位履歷', target: '每批禮盒具農園、工場、影響力三端紀錄', metric: 50 },
      { name: '逐批食安檢驗揭露', target: 'SGS 總黃麴毒素 ≤ 4 µg/kg 報告公開', metric: 60 },
      { name: '區塊鏈 ESG 憑證', target: '每筆驗收訂單鑄造不可轉讓 SBT', metric: 20 },
      { name: 'B2B ESG 採購指南', target: '單頁式規格書整合報價、交期與核銷資格', metric: 70 },
    ],
  },
};

export const sdgs = [
  { no: 2, name: '消除飢餓', color: '#DDA63A', text: '促進永續農業，提升本土雜糧韌性。' },
  { no: 4, name: '優質教育', color: '#C5192D', text: '食農、生態與文化的 MR 沉浸式課程。' },
  { no: 8, name: '尊嚴就業與經濟成長', color: '#A21942', text: '三節訂單轉為庇護員工的常態培訓工時與穩定就業。' },
  { no: 10, name: '減少不平等', color: '#DD1367', text: '以「高溫暖度 × 高能力度」翻轉身障製品的刻板評價。' },
  { no: 12, name: '責任消費與生產', color: '#BF8B2E', text: '格外品升級再造、減少農損與食物里程。' },
  { no: 15, name: '陸域生態', color: '#56C02B', text: '支撐無農藥棲地與螢火蟲保育。' },
  { no: 17, name: '多元夥伴關係', color: '#19486A', text: '小農、庇護工場、企業與大學共創。' },
];

// 參考資料（提案書引用）
export const references: { id: string; text: string; url: string }[] = [
  { id: 'law', text: '優先採購身心障礙福利機構團體或庇護工場生產物品及服務辦法（全國法規資料庫）', url: 'https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=D0050066' },
  { id: 'buyingpower', text: '經濟部中小及新創企業署｜Buying Power 社會創新產品及服務採購獎勵機制', url: 'https://startup.sme.gov.tw/sitaiwan/Home/buyingpower/introduction' },
  { id: 'asus', text: '華碩永續｜社會投資策略：價值創造與共融', url: 'https://esg.asus.com/zh/innovation-and-value-creation/society/social-investmentstrategy' },
  { id: 'udn', text: '聯合新聞網（2026）｜屢遭檢討績效 庇護工場背後的社會意義也很重要', url: 'https://udn.com/news/story/7323/9399587' },
  { id: 'grewal', text: 'Grewal et al. (2019). The self-perception connection: Why consumers devalue unattractive produce. Journal of Marketing.', url: 'https://doi.org/10.1177/0022242918816319' },
  { id: 'xiao', text: 'Xiao, Jiang & Cao (2023). The beauty in imperfection: How naturalness cues drive consumer preferences for ugly produce. Frontiers in Sustainable Food Systems.', url: 'https://doi.org/10.3389/fsufs.2023.1313814' },
  { id: 'canton', text: 'Canton, Hedley & Spoor (2023). The stereotype content model and disabilities. The Journal of Social Psychology.', url: 'https://doi.org/10.1080/00224545.2021.2017253' },
  { id: 'cao', text: 'Cao & Tang (2026). Deconstructing perceived risk to predict suboptimal food purchase. Sustainability.', url: 'https://www.mdpi.com/2071-1050/18/9/4192' },
];

// 永續數位履歷（QR Code 開啟頁）示意資料
export const passportDemo = {
  boxId: 'DEMO-2026-MA-0128',
  season: '中秋・微光團圓',
  farm: {
    origin: '新北市樹林區・北大柑園樂活農園',
    method: '友善無農藥栽培',
    batch: 'DEMO-2026-RC01',
    harvested: '2026-08-06',
    greenLabel: '綠色保育標章紀錄（證書字號待農園提供）',
    sgs: { item: '總黃麴毒素', limit: '≤ 4 µg/kg', result: '未檢出（示意）', date: '2026-08-20', no: 'DEMO-SGS-0820' },
  },
  workshop: {
    name: '合作庇護工場（待洽談）',
    certs: ['ISO 22000（須為合作工場之有效證書）', 'HACCP（須為合作工場之有效證書）'],
    bakeDate: '2026-09-02',
    process: ['低溫碾磨', '調配麵團', '庇護職人手作成形', '烘焙', '冷卻與包裝', '禮盒組裝'],
  },
  impact: { rescuedKg: 12.6, trainingHours: 46, boxes: 100, co2: '估算方法建立中' },
};
