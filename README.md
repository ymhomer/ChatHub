<div align="center">
  <h1>ChatHub</h1>
  <p><strong>把筆記、連結和檔案先收進 Inbox，需要時再整理或分享。</strong></p>
  <p>一個在電腦和手機瀏覽器都能使用的私人工作區。</p>
  <p><a href="https://ymhomer.github.io/ChatHub/"><strong>開啟 ChatHub →</strong></a></p>
  <p><a href="#快速開始">快速開始</a> · <a href="DEPLOYMENT.md">自行部署</a> · <a href="LICENSE">MIT License</a></p>
</div>

## 從 Inbox 開始

在手機貼上一段文字，在電腦拖進一張截圖，或先存下等一下要用的連結。之後可加上說明和標籤，用搜尋找回內容，或從 Inbox 把它移到對應的分類空間。

```mermaid
flowchart LR
    Capture["貼上文字或上傳檔案"] --> Inbox["Inbox"]
    Inbox --> Organize["分類與搜尋"]
    Inbox --> Share["建立到期分享連結"]
    Transfer["Temporary Transfers"] --> Share
```

| 功能 | 可以怎麼用 |
| --- | --- |
| **Inbox 與搜尋** | 儲存筆記、連結、圖片、影片和附件。用檔名、說明或標籤搜尋，或把純文字轉成 TXT。 |
| **檔案預覽與多選** | 點縮圖放大預覽。進入 **Select files** 後可勾選檔案，桌面也可用滑鼠跨畫面框選。一次最多分享 20 個檔案。 |
| **Sharing** | 建立有期限的上傳或下載連結，在 **Settings → Sharing** 複製或撤銷連結。 |
| **Temporary Transfers** | 建立臨時資料夾並上傳大檔，發布後取得限時下載連結。上限為每檔 1 GiB、每個資料夾 2 GiB。 |
| **Chats** | 加入好友後可傳送私人訊息和附件，也可把收到的附件存回自己的 Inbox。 |

## 快速開始

1. 開啟 [ChatHub 網頁版](https://ymhomer.github.io/ChatHub/)，用 Email 建立帳號或登入。註冊後請保存畫面上的 Recovery Codes，再進入主畫面。
2. 在 **Files → Inbox** 輸入文字、貼上連結或加入檔案。一般附件每檔上限 10 MB，較大的檔案可使用 **Temporary Transfers**。
3. 在輸入框鍵入 `/` 查看指令。例如 `/move picture` 將圖片移到 **Pictures**，`/search` 可搜尋所有空間。
4. 從右上角齒輪打開 **Settings**，可管理帳號與 Passkey、分享連結，或在 **About ChatHub** 查看更新紀錄。

明確建立分享連結後，持有該連結的人可依連結用途上傳或下載，直到到期或撤銷。分享前可在 **Settings → Sharing** 確認連結類型與到期時間。

## 自行部署

GitHub Pages 提供網頁介面，Cloudflare Workers 提供 API。D1 儲存帳號及訊息等資料，R2 儲存檔案。自行部署時請準備自己的 D1 資料庫與 R2 儲存桶。GitHub Actions 變數、Secrets 和部署順序見[部署指南](DEPLOYMENT.md)。

## 授權與回報

ChatHub 以 [MIT License](LICENSE) 發布。隨附的第三方程式碼保留其[原授權聲明](vendor/shadcn-tailwind-4.13.0.LICENSE.md)。

[回報問題](https://github.com/ymhomer/ChatHub/issues) · [開啟 ChatHub](https://ymhomer.github.io/ChatHub/)
