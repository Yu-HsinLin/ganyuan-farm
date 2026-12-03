/**
 * 螢火蟲目擊回報｜Google Apps Script 收件端（選用）
 *
 * 用途：讓網站的回報送到團隊的 Google 試算表，照片存進 Google 雲端硬碟；
 *       團隊在試算表把 approved 欄改成 TRUE 後，該筆回報才會公開顯示在網站地圖上。
 *
 * 設定步驟：
 * 1. 建立一個 Google 試算表，點「擴充功能 → Apps Script」，把本檔內容整個貼上。
 * 2. 在雲端硬碟建立一個資料夾放照片，把資料夾網址最後那串 ID 填到下面的 PHOTO_FOLDER_ID。
 * 3. 點「部署 → 新增部署作業 → 網頁應用程式」：
 *      執行身分：我　／　誰可以存取：所有人
 * 4. 複製部署後的網址（https://script.google.com/macros/s/.../exec），
 *    貼到網站 src/data/siteConfig.ts 的 reports.endpoint，重新 build 部署即可。
 */

const SHEET_NAME = '回報';
const PHOTO_FOLDER_ID = '在這裡填入雲端硬碟資料夾 ID';
const HEADERS = ['id', 'createdAt', 'date', 'time', 'latitude', 'longitude', 'countRange', 'habitat', 'note', 'nickname', 'photo', 'approved'];

function sheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(SHEET_NAME);
  if (!sh) { sh = ss.insertSheet(SHEET_NAME); sh.appendRow(HEADERS); }
  return sh;
}

function json_(data) {
  return ContentService.createTextOutput(JSON.stringify(data)).setMimeType(ContentService.MimeType.JSON);
}

function clean_(v, max) { return String(v == null ? '' : v).slice(0, max); }

// 網站送出回報
function doPost(e) {
  const r = JSON.parse(e.postData.contents);
  const lat = Number(r.latitude), lng = Number(r.longitude);
  if (!(lat > 21.8 && lat < 25.4 && lng > 119.3 && lng < 122.1)) return json_({ ok: false, error: 'location' });

  let photoUrl = '';
  if (r.photo && String(r.photo).indexOf('data:image/jpeg;base64,') === 0 && r.photo.length < 4e6) {
    const bytes = Utilities.base64Decode(r.photo.split(',')[1]);
    const file = DriveApp.getFolderById(PHOTO_FOLDER_ID).createFile(Utilities.newBlob(bytes, 'image/jpeg', clean_(r.id, 40) + '.jpg'));
    file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
    photoUrl = 'https://drive.google.com/thumbnail?id=' + file.getId() + '&sz=w1000';
  }

  sheet_().appendRow([
    clean_(r.id, 40), new Date().toISOString(), clean_(r.date, 10), clean_(r.time, 5), lat, lng,
    clean_(r.countRange, 20), clean_(r.habitat, 20), clean_(r.note, 300), clean_(r.nickname, 20), photoUrl, false,
  ]);
  return json_({ ok: true });
}

// 網站讀取「審核通過」的回報
function doGet() {
  const rows = sheet_().getDataRange().getValues();
  const head = rows.shift();
  const list = rows
    .map(function (row) { const o = {}; head.forEach(function (k, i) { o[k] = row[i]; }); return o; })
    .filter(function (o) { return o.approved === true || String(o.approved).toUpperCase() === 'TRUE'; })
    .map(function (o) {
      delete o.approved;
      // 試算表可能把日期、時間自動轉成日期格式，這裡轉回文字
      if (o.date instanceof Date) o.date = Utilities.formatDate(o.date, 'Asia/Taipei', 'yyyy-MM-dd');
      if (o.time instanceof Date) o.time = Utilities.formatDate(o.time, 'Asia/Taipei', 'HH:mm');
      return o;
    });
  return json_(list);
}
