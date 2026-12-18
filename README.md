# 個人網站起步包（blog 型，GitHub Pages）

這包就是妳剛問的那種網站：repo 是放原始碼的資料夾，GitHub Pages 把它變成公開網站。
不用等網站「做好」才開 repo，先上傳這包，網站就活了，之後慢慢加文章和旅行。

## 上傳步驟（約 5 分鐘）

1. github.com 登入 → 右上 **+ → New repository**
2. Repository name 填 `妳的帳號.github.io`（這是個人網站的特殊名稱，網址就是 `https://妳的帳號.github.io/`），選 **Public**，不要勾任何初始化選項
3. 建好後點 **uploading an existing file**，把解壓縮後 `site/` 裡面的**所有檔案和資料夾**拖進去（注意：拖的是裡面的內容，不是 `site` 資料夾本身），按 **Commit changes**
4. **Settings → Pages** → Source 選 **Deploy from a branch**，Branch 選 `main`、資料夾 `/ (root)`，Save
5. 等一兩分鐘，開 `https://妳的帳號.github.io/`，手機 Safari 開了之後分享 → 加入主畫面

## 裡面有什麼

```
index.html 首頁（最新文章 + 旅行入口）
about.html 關於我（有的地方換成妳的版本）
style.css 全站樣式，改顏色字體改這裡
posts/travel-handbook.html 第一篇文章草稿（旅行手冊怎麼做）
travel/index.html 旅行列表頁
travel/template/index.html 旅行手冊模板 v2（記帳 + 分帳，京都範例，無個人資料）
```

## 之後怎麼加東西

- **新文章**：複製 `posts/travel-handbook.html` 改名改內容，再到 `index.html` 複製一張文章卡改連結
- **新旅行**：複製 `travel/template/` 資料夾改名（例如 `travel/kyoto-2027/`），在 `travel/index.html` 加一張卡。檔案裡有註解範例
- **公開某一趟的真實花費**：旅途中在手機記帳 → 回來匯出 JSON 給 Bucky → 做成寫死數字的公開頁放進該趟資料夾，不用重記

## 注意

- 這包沒有妳的真實行程、住宿或日期，可以直接公開。妳自己的普吉版先不要放上來，等回來整理成公開版再加
- 手機記帳紀錄存在該網址底下，固定在同一個網址記完一趟，不要中途搬家
- 之後想換 Jekyll / Hugo / Astro 也是同一個 repo 換工具，內容搬得過去，不用現在決定
