# portfolio

## IG 留言自動回覆 → 貨號查詢頁

給客人在 IG 貼文留言後，透過 Meta Business Suite 自動回覆傳送的網頁。客人打開網頁輸入貨號，會自動跳轉到蝦皮的商品頁面，客人只要再按一下「加入購物車」就好。

**你不用寫任何程式碼、也不用碰網頁檔案，只需要維護一份 Google Sheet。**

### 這個網頁已經在運作了

網頁連結：`https://script.google.com/macros/s/AKfycbxkehKr13JaSbsgFnCMM-5RXg6-RwjMwZMcbZ8TYzFbLSQdaAjNNVrRwAlK_zdzy3Ld6g/exec`

用法：
1. 客人打開這個連結，會看到一個輸入框
2. 輸入貨號（例如 A001），按「查詢」
3. 網頁自動跳轉到對應的蝦皮商品頁
4. 如果貨號打錯或找不到，會顯示提示訊息，不會壞掉

### 怎麼新增/修改商品

打開 Google Sheet「連結查詢表」分頁，只有兩欄要填：

| 貨號 | LINK |
|---|---|
| A001 | https://shopee.tw/product/xxx/yyy |

- 新增一列 = 新增一個可查詢的貨號
- 改 LINK 那格 = 換這個貨號跳轉的蝦皮連結
- 存檔後立刻生效，網頁下次查詢就會讀到新資料，完全不用重新部署

### 怎麼串接到 IG 自動回覆

在 Meta Business Suite 設定「留言自動回覆」時，把上面那個網頁連結貼進自動回覆的訊息內容裡即可。

### 程式碼放在哪裡

實際運作的程式碼是一份 Google Apps Script，部署在 Google 那邊（不是這個 GitHub repo 在跑的）。這個 repo 的 [`ig-search-appscript/Code.gs`](./ig-search-appscript/Code.gs) 只是把同一份程式碼存一份備份，方便之後要修改或還原時查找，平常不需要動它。

若真的需要改程式邏輯：在 Google Apps Script 編輯器裡改好、重新部署，再麻煩把改完的版本貼回來，我幫你同步進這份備份。

### 限制說明

蝦皮沒有開放「直接把商品加入購物車」的公開連結格式，做不到完全跳過客人動作的自動加入購物車；這個頁面做到的是**貨號查詢後自動跳轉到正確的蝦皮商品頁**，客人只需再按一次「加入購物車」，是目前技術上能做到最短的路徑。
