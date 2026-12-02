# 將 Wayfinder Map 壓成 Spec：在動工前確認測試 Seam

你在 Wayfinder 上的探索告一段落，地圖（Map）上的迷霧全都清乾淨了，下一步就是把這張地圖轉成明確的規格（Spec），交給 Agent 著手實作。

如果你直接把整張地圖和一堆決策 ticket 丟給 Agent，叫它「照著做」，它就得在各個子任務（sub-issues）跟落落長的討論紀錄裡來回翻找，很容易迷路。比較穩妥的做法，是先跑一次 `/to-spec`，把散在地圖和各張 ticket 裡的細節一口氣「壓扁」，濃縮成單一的 spec 文件。

## 什麼是 to-spec？

`to-spec` 本身其實不知道 Wayfinder 的完整流程，但它能讀取地圖中的大量決策 ticket，將所有內容爬梳一遍並統整起來。

![第 1 段配圖](./spec-flattens-the-map-assets/image-1.webp)

執行時非常簡單，只要把 Wayfinder 地圖餵給它：

<!-- derived -->
```bash
/to-spec <wayfinder-map>
```

在讀取這些決策 ticket 時，`to-spec` 會先幫你把關一件關鍵小事：**主動提議之後寫測試要切入的接縫（seam）**。

## 在寫入 Spec 前確認測試 Seam

接縫（seam）大致勾勒出即將被建立的模組切面，讓你在動手寫程式碼之前，對整個模組結構心裡有數。

![第 2 段配圖](./spec-flattens-the-map-assets/image-2.webp)

當 `to-spec` 提出測試 seam 的建議時，你只要先看兩件事：
- 模組之間的邊界切得夠不夠清楚？
- 提議的這個 seam，適不適合用來寫測試？

只要確認切面方向沒問題，就可以放手讓 `to-spec` 繼續產出完整的 spec 文件。

## 產出後的 Spec 包含哪些內容？

產出來的 spec，講白了就是這張地圖的「壓縮精華版」。以 Cadence 的站內通知功能（In-app notifications for Cadence）為例，產出的 spec 一開頭就清楚點出核心痛點：使用者在 Cadence 裡收不到自己的最新動態，站內也完全沒有展示通知的 UI。整份規格會條理分明地包含以下內容：

![第 3 段配圖](./spec-flattens-the-map-assets/image-3.webp)

- **大量 User Stories**：條列出具體的使用者需求（例如多達 61 個 user stories）。
- **實作決策（Implementation Decisions）**：明講選定的合作服務（像是以 NOC 當供應商、通知只留在 NOC）、通知目錄（notification catalog）、觸發通知的各個後端服務、使用者偏好設定（preferences）、使用者同步（user sync）、客戶端 feed 介面以及前端 Feed UI。
- **參考資料與原型分支**：文件底部會附上額外備註、原本的 Map issue 連結，並標明對應的 prototype 分支。

這份 spec 會隨時連回最初的 Wayfinder 地圖，之後拆出來的所有 tickets 也都會回頭指著地圖與原型。

## 為什麼要特地「壓」成一份 Spec？

你當然可以偷懶把 Wayfinder 地圖整包丟給 Agent，叫它直接開工。但把地圖壓平成單一規格，就是幫 Agent 省去在多個子 issue 之間來回翻找的力氣。

這就像把散落各處的零碎資料整理成一份好消化的懶人包，Agent 能一口氣抓到最精確的脈絡，自然不會寫出離譜的程式碼。

## 後續步驟

當 Spec 確認完成後，後續的推進流程如下：

![第 4 段配圖](./spec-flattens-the-map-assets/image-4.webp)

1. **拆解 Tickets**：在 Agent 裡跑 `/to-tickets`，把規格細切成具體的工作項目。
2. **清空上下文開工**：清空對話 context，接著執行 `/implement-spec`。
3. **發 PR 驗收**：Agent 手上握有完整的地圖、Spec、Tickets 和原型連結，開發脈絡一清二楚，最後會把寫好的程式碼包成 Pull Request，讓你親自 QA 驗收。
