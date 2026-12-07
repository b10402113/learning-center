# 用 agent implement 標籤觸發 Implementer：從使用者抱怨到全自動修復 PR

在設定好自動化流程與 Agent 環境後，最讓人期待的，就是看它自己跑起來。

但動手之前有一個大前提：這些工作流程是跑在 GitHub Actions 上的。

也就是說，本機的所有檔案跟設定，必須先完整推送到遠端儲存庫。

在 VS Code 按快捷鍵 `Ctrl+Shift+G` 開啟原始碼控制面板。

你可能會發現本機的 `main` 分支跟遠端的 `origin/main` 差了整整 90 個 commit。

這是因為你的 Fork 還停在最剛開始的狀態，但本機早就往前走了好大一段。

這時請在終端機執行強制推送：

<!-- derived -->
```bash
git push --force-with-lease
```

這會用安全覆蓋的方式，把遠端同步到最新狀態。

推送完回到 GitHub，最新 commit 會顯示為 `add factory workflows`。

在儲存庫的 `.github/workflows` 目錄下，也能看到 `agent-explore` 與 `agent-implement` 等流程定義檔了。

## 模擬一則模糊的使用者回饋 Issue

為了測試系統，開發伺服器畫面底部新增了一個「Send Feedback」按鈕。

用 Emma Wilson 的帳號登入後點擊它，會彈出表單，直接在儲存庫建立一則 GitHub Issue。

你可以把它當作外部使用者或非技術同事回報意見的管道。

這次要解決的介面問題在「Your Notes」區塊：

* 上方有奇怪的留白（padding）。
* 沒有字數上限的計數器。
* 排版卡卡的，感覺移到最下方跟「問題與討論」合在一起比較順。
* 整體看起來有點凌亂、東西太多。

我們模擬非工程師的抱怨口氣，把標題設為「lesson notes look like garbage」，內容寫得模糊又帶點情緒：

> 「The lesson notes section looks like hot garbage. I don't know how this got approved. It looks amateurish and gives a bad impression to students. Maybe it could be more integrated with the bit at the bottom.」

點擊送出後，GitHub 就會建立一則新 Issue，裡面會附帶來自 `courses/introduction-to-typescript` 頁面的來源備註與這段抱怨。

## 建立標籤並觸發工作流

交給 Agent 處理前，專案裡要有對應的標籤。

請執行專案附帶的標籤建立腳本，一次把後面會用到的標籤全建好。

接著回到剛建好的 Issue，在 Labels 掛上 `agent implement`。

![第 1 段配圖](./first-implementer-on-a-label-assets/image-1.webp)

如果 API 金鑰或環境變數有缺，工作流程這時就會報錯（遇到問題可以到 Discord 發問）。

如果設定一切正常，掛上標籤的瞬間，背後的自動化流水線就會啟動。

## 深入 Agent Implement 工作流

一旦貼上 `agent implement`，GitHub Actions 便會立刻被喚醒。

工作流程的第一步，會先把標籤換成 `agent in progress`。

有了這個狀態轉換，就算同時有好幾個 Issue 在跑，大家也能一眼看出進度。

點進 GitHub Actions 的執行畫面（例如 `implement ticket` 這步），能看見它在遠端虛擬機裡跑的完整流程。

這些步驟寫在 `.github/workflows/agent-implement.yaml` 裡，順序如下：

![第 2 段配圖](./first-implementer-on-a-label-assets/image-2.webp)

1. **更換狀態標籤**：換上 `agent in progress`。
2. **準備環境**：安裝 Node.js 22、專案相依套件與 Claude Code。
3. **初始化資料庫**：執行 migration 並匯入 seed 資料。
4. **讀取工單並實作**：透過 `npx tsx` 執行 `implement.ts`。

`implement.ts` 是整套機制的核心。

它會呼叫 `Soundcastle.run` 並把 Claude Agent 帶進去，旁邊放著提示詞檔案。

提示詞雖然簡短，但訂出了幾條硬性規定：

* **不准繞過檢查**：明確規定跑 `git commit` 時嚴禁加上 `--no-verify`，所有 pre-commit 檢查都得乖乖通過。
* **維持環境乾淨**：嚴禁改動 `.github` 目錄下的任何檔案。
* **職責劃分清楚**：Agent 只要負責產出至少一個 commit；推送分支和發 PR 是後面 GitHub Action 步驟的事。
* **保留介面改動佐證**：UI 若有變更，Agent 必須把前後畫面截圖，以 PNG 存在 `temp/evidence/`。後續步驟會把圖傳到 PR 裡，審查者不必把 code 拉回本機就能確認畫面。

## 撞上自動檢查與自主修復迴圈

從 Action 的執行日誌能看到，Agent 一步步讀取筆記區塊，照著要求截下修改前的畫面，甚至把卡片放大看細節。

修改完後它嘗試提交（`git commit`），立刻撞上了專案預設的自動檢查：

![第 3 段配圖](./first-implementer-on-a-label-assets/image-3.webp)

1. **Token 上限被攔截**：單一檔案的 Token 數超過了 pre-commit 門檻，commit 被直接擋下。Agent 沒有擺爛，而是自己決定把 header 元件獨立拆出去。
2. **跑突變測試**：日誌顯示它主動執行了測試指令：

<!-- derived -->
```bash
npm run test mutation
```

測試順利通過，所有的突變體都被成功消滅。

3. **再次撞牆與深度重構**：它再次嘗試 commit，結果又踩到 Token 上限檢查。Agent 繼續把龐大的元件拆成更小的單元，直到該檔案的 Token 數降到大約 4,100，順利低於 5,000 的上限。
4. **最後的瀏覽器驗證**：做完一連串重構後，Agent 重新走了一次瀏覽器檢查，確認所有改動都沒有搞壞既有功能。

這段紀錄呈現出 Agent 有時甚至比人類更老實。

一般人被 pre-commit hook 擋下後，可能拆完元件就直接推上去了。但 Agent 會乖乖回到瀏覽器把端對端流程再走一遍，確認畫面沒問題。

## 檢視產出的 Pull Request

任務完成後，原本的 Issue 會自動新增一則留言，附上 GitHub Action 的日誌連結與新 PR 的網址。

這張 PR 的品質相當高：

![第 4 段配圖](./first-implementer-on-a-label-assets/image-4.webp)

* **PR 標題與摘要**：直接引用了原始 Issue 的內容，並自動整理好改動摘要。
* **完整的截圖佐證**：內嵌修改前後的對比圖。「Your Notes」已經整併到底部討論區，多了字數上限，補上了「Only you can see these」的說明，還會顯示「Saved 6 minutes ago」等即時狀態。
* **風險評估**：這屬於典型的「雙向門」改動，影響範圍很小，只動到了課程播放頁面。
* **檔案異動清單**：整張 PR 一共動了 22 個檔案。Agent 為了符合 Token 規範把大元件拆開，甚至在 `app/modules/lesson-viewer` 下建立了深層模組（這個新模組還沒補上測試，審查時可以多留意）。

只要貼上一個標籤，一句語意模糊的使用者抱怨，就這樣全自動變成了一張通過測試、通過檢查、附帶截圖佐證還重構好的 PR，安靜地等著工程師審查合併。
