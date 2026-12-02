# 用一個 Label 觸發 Implementer：從撞上檢查到自動交 PR

把開發流程自動化之後，最讓人期待的時刻，就是看著 agent 接下一張語氣模糊的 issue，自己去改 code、撞上各種檢查、修好問題，最後把 pull request 送到你面前。

這個流程的起點很單純：只要在 GitHub Issue 上貼一個標籤。

## 先同步遠端倉庫

這些工作流程完全跑在 GitHub Actions 上，所以第一條鐵律是：本機的程式碼必須與 GitHub 完全同步。

在 VS Code 裡按 `Ctrl+Shift+G` 開啟原始碼控制面板。如果看到本機的 `main` 與遠端 `origin/main` 差了整整 90 個 commit（代表 fork 的倉庫還停在初始 commit，而本機已經走得很遠），就必須把本機狀態推上去。

在本機執行：

<!-- derived -->
```bash
git push --force-with-lease
```

這會用本機內容覆蓋遠端倉庫。完成後回到 GitHub，最新的 commit 會顯示為 `add factory workflows`，而且在 `.github/workflows` 目錄下會多出 `agent-explore.yaml` 和 `agent-implement.yaml` 等工作流程檔案。

## 模擬使用者回饋開一張 Issue

為了測試這套流程，我們利用 dev UI 裡提供的「Send feedback」功能。登入為 Emma Wilson 後，這個按鈕會出現在畫面下方，點下去會打開表單，直接在你的 repo 開一張 GitHub Issue。

你可以把這個表單當成真實使用者或講師送進來的回饋。舉例來說，目前介面上的「Your Notes」按鈕不太好看：上面有奇怪的間距、沒顯示字數上限，位置也很突兀，最好能移到頁面底部跟問答討論區整合在一起。整體 UI 顯得很擠很亂。

我們故意以講師的身分，寫下一段語氣主觀、用詞模糊的回饋：

- **標題**：`lesson notes look like garbage`
- **內容**：說明這段筆記區塊看起來很像半成品，給學生很不專業的印象，不知道當初是怎麼過審的，建議也許可以跟底部的區塊整合。

按下「File an issue」送出後，GitHub 上就會建立這張 issue，標明是由課程頁面（例如 Introduction to TypeScript）的回饋按鈕送出，並附上剛才寫的文字。

## 建立標籤並觸發 Agent

開完 issue 後，需要為倉庫建立後續會用到的所有 GitHub 標籤。跑完專案提供的標籤腳本後，回到剛才的 issue 頁面，展開標籤清單，就會看到一個名為 `agent:implement` 的標籤。

點下 `agent:implement` 標籤，流程就正式啟動了。

![第 1 段配圖](./first-implementer-on-a-label-assets/image-1.webp)

這時 issue 會立刻多出一個 `agent:in-progress` 標籤。如果同時跑很多張 issue，這個標籤能一眼看出目前哪些正在處理中。

切換到 GitHub 的 **Actions** 分頁，可以看到名為 `implement-ticket` 的工作流程已經被觸發並開始跑了。

## Workflow 內部如何運作

這個工作流程定義在 `.github/workflows/agent-implement.yaml` 裡，整個執行步驟如下：

1. **轉換標籤**：把標籤切換成進行中狀態。
2. **準備環境**：設定 Node.js 22、安裝依賴套件、安裝 Claude Code（並帶入 OAuth token）。
3. **初始化資料**：執行資料庫遷移（migrate）與種子資料寫入（seed）。
4. **讀取 Ticket**：分析 issue 的內容。
5. **建構 Ticket（最核心步驟）**：使用 `npx tsx` 執行 `implement.ts`。

在 `implement.ts` 裡面，Soundcastle 正式登場：程式呼叫了 `Soundcastle.run`，帶入 Claude agent 與旁邊的 prompt 檔案。

這個 prompt 本身不長，但規範非常清楚：
- Agent 必須在當前分支使用 `git commit` 提交。
- 絕對不可以使用 `--no-verify`，必須老實通過 pre-commit hook 檢查。
- 不可以改動 `.github` 目錄。
- 只要 UI 有改動，就要把前後的截圖存成 PNG 放進 `temp/evidence` 目錄。
- Agent 的任務結束在本地完成至少一個 commit；後續推分支和開 PR 由 GitHub workflow 接手。

工作流程接下來會把 `temp/evidence` 裡面的截圖上傳，讓 PR 可以直接引用這些圖片。審查的人不需要把程式碼拉下來跑，在線上就能看到改動前後的差異。

![第 2 段配圖](./first-implementer-on-a-label-assets/image-2.webp)

## 撞上自動檢查與自我修復

點進 Action 的「Building the ticket」步驟，你可以像在終端機一樣看到工具呼叫的過程，例如 agent 正在讀取課程頁面的筆記區塊程式碼。

接著，agent 會依照指示截取修改前的畫面，放大筆記卡片與討論區卡片，仔細比對哪裡不對勁。雖然是在遠端跑，但因為 agent 擁有完整的資料來源與截圖能力，整個反饋迴圈依然順暢。

當它改完程式碼準備送出 commit 時，撞上了專案預設的自動檢查：

![第 3 段配圖](./first-implementer-on-a-label-assets/image-3.webp)

1. **Token 限制檢查**：因為單一檔案太大，超過 pre-commit hook 規定的 token 上限（例如 5,000 tokens），commit 被退回。
2. **拆解與重構**：Agent 沒有略過檢查，而是老實把標題等子元件拆成獨立檔案。
3. **變異測試**：它主動跑了 `npm run test:mutation`，確認所有測試通過，每一個突變都被殺死（mutant killed）。
4. **再次撞牆**：重新 commit 時依然超過 token 限制，於是它繼續把元件拆得更細，直到整個 route 降到約 4,100 tokens 左右。
5. **瀏覽器最終驗證**：重構完後，它再次啟動瀏覽器做最後檢查，確認重構沒有改壞原本的畫面。

很多時候，agent 展現的嚴謹程度甚至超過真人工程師。真人遇到 pre-commit 擋下 5,000 tokens，好不容易重構通過後，可能就懶得再開瀏覽器重測一次；但 agent 會忠實地回頭跑一次瀏覽器驗證。

## 產出 PR 與改動成果

當全部檢查與驗證完成後，一連串動作會在短時間內發生：

![第 4 段配圖](./first-implementer-on-a-label-assets/image-4.webp)

- **Issue 留言**：Agent 在原始 issue 底下留言附上執行日誌連結，方便回溯 Action run。
- **建立 Pull Request**：Workflow 自動推分支並建立 PR。PR 標題帶著原始 issue 的回饋文字，內容包含摘要與豐富的證據。
- **對照截圖**：PR 內附上清楚的 Before 與 After 截圖。改動後的筆記區塊整合進問答討論區旁，補上了字數顯示，並標明「Only you can see these」與儲存時間。
- **變更範圍**：這次改動總共動了 22 個檔案。Agent 把原本龐大的課程元件拆出很多獨立元件，甚至在 `app/modules` 建立了新的課程檢視模組（lesson viewer）。

從一張語氣模糊、只有短短幾句話的 issue 回饋出發，只要貼上一個標籤，agent 就能在嚴格的測試與 pre-commit 限制下自動完成實作、重構與驗證，最後交出一份附帶完整截圖與測試證據的 PR，等待工程師審查合併。
