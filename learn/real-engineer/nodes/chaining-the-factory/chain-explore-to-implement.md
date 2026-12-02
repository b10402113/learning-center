# 替 Explore 加入 Verdict 判斷，串起端到端自動化

在上一篇裡，我們讓 Agent 在 Explore 階段釐清了問題，並產出漂亮的技術報告。

但仔細一看，目前的流程其實只走到一半。很多地方還是得靠人工推一把：

1. Agent 探索完之後，工程師必須手動挑出哪些票可以進入實作（implement）。
2. 實作完成並開好 Draft PR 後，又得手動替 PR 貼上 `agent:review` 標籤。
3. 最後，依然得由人決定要不要把這份 PR 合併。

每一步都要等人類按按鈕，這座軟體工廠就少了一種全自動運轉的暢快感。

要解決這個斷點，我們需要補上兩個關鍵的自動化環節：一是實作完成後自動送審，二是最核心的一步——讓 Explore 階段的 Agent 學會自己判斷，哪些票可以直接交給實作。

## 引入串接變更

專案裡已經準備好了串接管線的 commit。在本地分支上執行 cherry-pick：

<!-- derived -->
```bash
npm run cherry pick
```

在清單中選取 `chain factory end-to-end` 這個 commit。完成後，本地的 `main` 分支就會多出一筆變更。接著把它推送到 GitHub：

<!-- derived -->
```bash
git push
```

## 透過三種 Verdict 決定 Issue 走向

打開 `agent.explore` 的 Prompt，你會發現裡面多了一個裁決（verdict）步驟。

Agent 在分析完 Issue 之後，必須從三種標籤中擇一，工作流程會依此分流：

![第 1 段配圖](./chain-explore-to-implement-assets/image-1.webp)

- **`easy call`（明確可做）**：該做什麼改動非常清楚，大家都不會有爭議。就算這個 PR 沒有你經手就直接合併，你也完全放心。這類票會直接送進實作。
- **`needs a human`（需要人工判斷）**：有某些事情必須先由人類定奪。例如資料庫遷移（migration）、命名、政策、取捨平衡，或是 Issue 描述的事實與現況不符。
- **`blocked`（受阻）**：正在等待外部相依項目，或是卡在只有回報者才知道的關鍵資訊。

這段判斷標準，是引導 Agent 做出正確決策的核心。在實際運作軟體工廠時，你可以微調這些敘述，甚至在 Prompt 裡加上具體範例，示範哪些算是 `easy call`、哪些屬於 `needs a human`。

## 讓 Explore 自動觸發 Implement

在輸出的 Plan Schema 中，每個 Issue 都會帶上剛才評定出來的標籤。

![第 2 段配圖](./chain-explore-to-implement-assets/image-2.webp)

工作流程會檢查這個標籤：如果標籤是 `easy call`，系統就會認定這題十拿九穩，完全不必先問過人類。

這時工作流程會自動拔掉 Issue 上的 `agent:in-progress`，換上 `agent:implement` 標籤。

如此一來，Explore 與 Implement 之間的斷點就接上了。只要 Agent 判定沒問題，它就會自己把票推給 Implementer 動工。

## 實作完成後自動送交 Review

接通前半段之後，實作結束到審查的交接也補上了自動化。在 `agent.implement` 中多了一個新步驟：將 Draft PR 交給 Reviewer。

![第 3 段配圖](./chain-explore-to-implement-assets/image-3.webp)

具體做法是呼叫 GitHub API（例如 `github.pr.edit`），自動在剛開好的 PR 上貼上 `agent:review` 標籤。

到這裡為止，整條管線終於一路暢通。

只要一個 Issue 被貼上 `agent:explore`，Agent 就會一路分析、實作，並在完成時自動送出審查。

## 從使用者回饋直通 PR

這項調整還帶來了一個超棒的副作用：應用程式內送出的任何使用者回饋，在轉成 Issue 時都會自動標上 `agent:explore`。

![第 4 段配圖](./chain-explore-to-implement-assets/image-4.webp)

這代表只要在 App 裡填寫回饋表單，就能直接啟動整座軟體工廠。

平常你在測試其他功能時，一旦發現介面有小問題，順手送出回饋。後台的 Agent 就會默默開始探索、寫程式碼並送出 PR。

你可以現在試著在系統內送出幾筆回饋，親眼看看它如何一路自動推進到 PR。
