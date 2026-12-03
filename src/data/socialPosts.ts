// Facebook 貼文「示意」資料：不串接 Graph API，手動維護。
// facebookUrl 填入原始貼文網址後，「閱讀原始貼文」按鈕才會啟用。

export const socialCategories = ['全部', '農園日常', '市集活動', '農產品資訊', '生態故事', '食農教育', '永續共創'];

export const socialPosts = [
  { id: 'p1', title: '清晨的田埂，紅薏仁開始轉色', date: '2026-07-21', category: '農園日常', art: 'field', image: '', excerpt: '入夏後的紅薏仁一天一個樣子。穗子從綠轉紅褐，是我們最喜歡的季節。', facebookUrl: '' },
  { id: 'p2', title: '這週末，我們在小農市集', date: '2026-11-08', category: '市集活動', art: 'market', image: '', excerpt: '帶著新一批紅薏仁和焙炒茶到市集，歡迎來聊聊怎麼煮最好吃。', facebookUrl: '' },
  { id: 'p3', title: '格外品，也是好穀物', date: '2026-09-15', category: '農產品資訊', art: 'imperfect', image: '', excerpt: '碎粒和小顆粒的紅薏仁，營養一樣不少，最適合打漿與燉煮。', facebookUrl: '' },
  { id: 'p4', title: '四月夜裡的微光', date: '2026-04-28', category: '生態故事', art: 'night', image: '', excerpt: '春夜的水圳邊，偶爾能看見一閃一閃的光點。減少燈光，是我們能做的小事。', facebookUrl: '' },
  { id: 'p5', title: '北大同學來田裡上課', date: '2026-10-17', category: '食農教育', art: 'class', image: '', excerpt: '從脫殼到分級，同學們第一次知道一碗薏仁湯背後有這麼多步驟。', facebookUrl: '' },
  { id: 'p6', title: 'ESG 禮盒提案初登場', date: '2026-11-25', category: '永續共創', art: 'gift', image: '', excerpt: '和團隊一起構想以格外品紅薏仁製作的三節禮盒，正在尋找合作夥伴。', facebookUrl: '' },
].map((p) => ({ ...p, isDemo: true }));
