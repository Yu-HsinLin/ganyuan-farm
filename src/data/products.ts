// 僅列農園紅薏仁與團隊提案商品。未確認的規格與供應資訊不作販售承諾。
// image 空白時顯示品牌插畫；art 指定插畫樣式。
import redCoixImg from '../assets/red-coix.jpg';
import giftImg from '../assets/giftbox-concept.jpg';

export const productCategories = ['全部', '穀物', '提案商品'];

export const products = [
  {
    id: 'red-coix',
    featured: true,
    name: '紅薏仁',
    nameEn: 'Red Coix Seed',
    category: '穀物',
    art: 'grain',
    image: redCoixImg,
    status: '供應情況請洽農園',
    summary: '北大柑園樂活農園的紅薏仁，照片為農園產品實拍。規格與供應情況請向農園洽詢。',
    features: ['農園紅薏仁', '產品實拍展示', '規格與購買方式請洽農園'],
    spec: '包裝重量與售價請洽農園',
    usage: '請依實際包裝標示或農園提供的料理方式處理。',
    storage: '請依實際包裝標示保存，保存期限請向農園確認。',
    story: '從農園的紅薏仁出發，認識土地與穀物的故事。這裡以實拍照片介紹產品，購買資訊請洽農園官方粉絲專頁。',
    isDemo: false,
  },
  {
    id: 'coix-cookie',
    name: '紅薏仁全穀手工餅',
    nameEn: 'Whole-grain Red Coix Cookies',
    category: '提案商品',
    art: 'cookie',
    image: '',
    status: '提案構想，尚未販售',
    summary: '以物理格外品紅薏仁磨粉製餅，由具 ISO 22000／HACCP 認證的庇護工場烘焙的構想。',
    features: ['格外品全物利用', '每批 SGS 檢驗總黃麴毒素 ≤ 4 µg/kg', '庇護職人實質參與烘焙'],
    spec: '尚未定案',
    usage: '—',
    storage: '—',
    story: '這是一個還在發芽的想法：讓不完美的穀物，成為一份有溫度的禮物。',
    isDemo: true,
    proposal: true,
  },
  {
    id: 'esg-giftbox',
    name: 'ESG 庇護共好禮盒',
    nameEn: 'Red Coix ESG Gift Set',
    category: '提案商品',
    art: 'gift',
    image: giftImg,
    status: '提案構想，尚未販售',
    summary: '「我很醜，可是我很有溫度」：紅薏仁全穀手工餅、原住民族薏苡文化故事卡與薏苡種子手作吊飾，附 QR 永續數位履歷。',
    features: ['企業三節 ESG 採購', '對應公部門 10% 優先採購與 Buying Power', 'QR 永續數位履歷與區塊鏈影響力憑證'],
    spec: '尚未定案（企業客製）',
    usage: '請洽粉絲專頁了解企業採購構想。',
    storage: '—',
    story: '圖片為 AI 算圖之包裝概念示意。故事卡內容須經相關族人確認及授權；合作庇護工場尚未確定。',
    isDemo: true,
    proposal: true,
  },
];

export const getProduct = (id) => products.find((p) => p.id === id);
