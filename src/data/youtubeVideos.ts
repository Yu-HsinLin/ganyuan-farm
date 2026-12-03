// YouTube 精選影片：留空時，首頁自動嵌入頻道（siteConfig.youtubeChannelId）的「最新上傳影片」播放清單。
// 想固定播放某支影片時，填入 videoId（影片網址 watch?v= 後面那串）即可，第一支有 videoId 的影片會被使用。

export const youtubeVideos: { id: string; videoId: string; title: string; description: string }[] = [
  { id: 'v1', videoId: '', title: '精選影片', description: '' },
];
