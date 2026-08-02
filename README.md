# portfolio

## IG 留言自動回覆 → 貨號查詢頁（shop-search.html）

給客人在 IG 貼文留言後，透過 Meta Business Suite 自動回覆傳送的網頁。客人輸入貨號，直接跳轉到蝦皮商品頁下單，商品資料透過 Google Sheets 更新，不用改網頁程式碼。

### 1. 建立 Google Sheet

新增一個 Google Sheet，工作表（分頁）建立以下欄位（第一列為標題，順序不限）：

| 貨號 | 商品名稱 | 價格 | 圖片網址 | 蝦皮連結 |
|---|---|---|---|---|
| A001 | 範例商品 | 299 | https://... | https://shopee.tw/product/xxx/yyy |

- **貨號**、**蝦皮連結**為必填，其餘可留空。連結欄位標題也接受 `LINK`、`連結`、`網址` 這幾種寫法。
- 目前實際使用的 Sheet 只有 `SID / 商品ID / 貨號 / LINK` 四欄，沒有名稱、價格、圖片，這樣完全可以運作，商品卡片只會顯示貨號和「前往蝦皮」按鈕（沒有商品名稱、價格、縮圖）。
- 右上角「共用」→ 一般存取權設為「知道連結的使用者」可檢視（重要：不設這個，網頁抓不到資料，會顯示同步失敗）。
- 網址列的 Sheet ID 是 `https://docs.google.com/spreadsheets/d/【這一段】/edit` 中間那一串；GID 是網址最後 `#gid=【這一段】`（指定要讀取哪個分頁）。

### 2. 設定 shop-search.html

打開 `shop-search.html`，修改最上方的 `CONFIG`：

```js
const CONFIG = {
  SHEET_ID: '你的 Sheet ID',
  SHEET_GID: '你的分頁 GID',
  SHOP_NAME: '你的賣場名稱',
  CACHE_MINUTES: 5,
};
```

### 3. 部署 & 串接 IG 自動回覆

1. 用 GitHub Pages（或任何靜態網頁空間）部署此 repo，取得 `shop-search.html` 的網址。
2. 在 Meta Business Suite 的自動回覆訊息中，把這個網址貼給留言的客人。
3. 客人點開後輸入貨號 → 找到商品卡片 → 按「前往蝦皮 →」跳轉到蝦皮商品頁。

### 限制說明

蝦皮沒有開放「直接把商品加入購物車」的公開連結格式，所以做不到「一鍵直接加入購物車」；這個頁面做到的是**貨號查詢後一鍵跳轉到正確的蝦皮商品頁**，客人只需再按一次「加入購物車」，是目前技術上能做到最短的路徑。