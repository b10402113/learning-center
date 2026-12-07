# 串接整座軟體工廠：用三種 Verdict 讓探索自動走向實作

在軟體工廠裡，探索（Explore）雖然已經能自己跑，但整條流程還是處處要人介入。

探索結束後，你得手動挑出哪些工單要實作。實作完成開出 Draft PR 後，你又得手動貼上 `agent:review` 標籤。最後，還是得靠你手動點合併。

這哪叫自動化？老實說一點都不順手。

因為你得隨時守在螢幕前盯著，工廠才不會半路熄火。

想讓工廠真正流暢運轉，必須把兩個環節自動化：實作完成後自動請求審查，以及讓探索 Agent 自行決定哪些工單可以直接送去做。

## 取得端到端串接的變更

我們先把準備好的串接提交合併進來。在分支上執行 cherry-pick：

<!-- derived -->
```bash
npm run cherry pick
```

在選單裡挑選 `chain factory end-to-end` 這個提交。這會在本地的 main 分支產生一個新提交，接著把它推送到 GitHub：

<!-- derived -->
```bash
git push
```

## 替探索加入 Verdict 裁決機制

打開 `agent:explore` 的提示詞，會看到裡面多了一個叫裁決（verdict）的步驟。

系統會幫每個 issue 標記一個狀態，後續的工作流程就照這個狀態分流。

裁決狀態一共有三種：

![第 1 段配圖](./chain-explore-to-implement-assets/image-1.webp)

1. **`easy call`（明確無虞）**：改動方向太清楚了，沒人會有意見。就算這個 PR 在你不知情的情況下直接上線，你也完全睡得著。這種工單會直接送給實作 Agent。
2. **`needs a human`（需要人介入）**：必須先等人拍板。像是資料庫遷移（migration）、改名、商業邏輯調整、規格取捨，或是 issue 的說法根本不成立。
3. **`blocked`（受阻）**：卡在外部因素。例如在等外部依賴，或是需要回報者提供更多資訊。

這段提示詞非常關鍵。它給了 Agent 做決定的清楚尺標。

在實際營運工廠時，你隨時能微調條件。甚至可以在提示詞裡多塞範例，教它哪些情況算 `easy call`，哪些該標為 `needs a human`。

## 工作流程如何依裁決流轉

這項判斷會記錄在規劃綱要（plan schema）裡，每個 issue 都會被打上對應標籤。

進到工作流程邏輯，只要偵測到標籤是 `easy call`，系統就知道這件事能直接做，不用問人。

具體動作是：拔掉原本的 `agent:in-progress` 標籤，直接換成 `agent:implement`。

第一段流程就這樣打通了。探索 Agent 只要點頭，就會自動呼叫實作 Agent 動工。

![第 2 段配圖](./chain-explore-to-implement-assets/image-2.webp)

再來看看實作完成後的串接。

打開 `agent:implement`，裡面多了一個把 PR 送交審查的步驟。它會呼叫 `github.pr.edit`，替該 PR 自動補上 `agent:review` 標籤。

整條管線這下徹底通了：只要工單掛上探索標籤，它就會自己查證、自己做完、再自己送交審查。

## 從前端回報直接啟動工廠

這套機制還結合了一個改動：只要從應用程式裡送出回饋（feedback），新建立的 issue 就會自動掛上 `agent:explore` 標籤。

這代表使用者只要在前端點送出，整座工廠就自己開工了。

你在測試其他功能時順手報個問題，Agent 就會自己把 bug 修掉並開好 PR。你連切換工具的力氣都省了。

![第 3 段配圖](./chain-explore-to-implement-assets/image-3.webp)

現在可以直接在介面上開個 issue 來驗證看看。

我們選個很單純的視覺調整當範例：目前的首頁（landing page）採用置中對齊，看起來有點俗氣，也不夠吸睛，改成靠左對齊會俐落很多。

你可以直接用類似的描述送出，或是自己想一個容易通過 `easy call` 門檻的 issue。

按下記錄工單（file issue）的那一秒，整座工廠就會從探索、實作一路狂奔到開出 PR。
