# 用 agent:review 標籤串接第二段審查流程：從結構化輸出到 GitHub 行內評論

當實作 Agent 產出 Pull Request（PR）時，通常會先維持在 Draft 狀態。

這時候就算單元測試與各項檢查都過了，這張 PR 也還沒準備好交給真人。

因為中間還差了一道關鍵手續：自動化程式碼審查。

想串接這段流程，只要在 PR 貼上 `agent:review` 標籤即可。

這個標籤會觸發第二段工作流程，喚醒專責審查的 Agent。

它不僅會挑出問題，還會試著直接在分支上把毛病修好，最後才把 PR 轉成正式狀態交給真人接手。

## 觸發審查流程與 Prompt 參數化

在 GitHub PR 頁面貼上 `agent:review` 標籤後，系統就會啟動 GitHub Actions。

這段流程定義在 `agent-review.yaml` 裡。它的結構跟實作流程很像，差別在於載入了專門審查的 Prompt（`review/prompt.md`）。

![第 1 段配圖](./split-build-from-review-assets/image-1.webp)

審查 Prompt 的指導原則很乾脆：「盡量減輕真人審查的負擔，只要能在分支上直接修好的問題，就主動把它修掉。」

在 Prompt 裡可以看到像 Handlebars 的雙大括號語法（例如 `{{ base_ref }}`、`{{ branch }}` 和 `{{ pr_number }}`）。

這是 Sandcastle 提供的動態參數（`prompt_args`）功能。

它會把工作流程裡的變數餵進 Prompt，讓 Agent 知道目前 PR 的目標分支與編號。

此外，審查 Agent 也具備截圖能力，只要發現畫面有瑕疵，就能隨時附圖佐證。

## 結構化輸出如何轉為 GitHub 行內評論

審查過程中，不可能所有問題都能自動修好。

Prompt 明確規定：「凡是修不掉的問題，都必須轉成該檔案與行號上的行內評論（inline comment），並以結構化輸出（structured output）交出來。」

這靠的是 Sandcastle 的 `output.object` 功能。

流程會要求 Agent 回傳包在特定 XML 標籤（例如 `<comments>`）裡的 JSON，並遵循指定 Schema：

![第 2 段配圖](./split-build-from-review-assets/image-2.webp)

<!-- derived -->
```json
{
  "comments": [
    {
      "path": "app/routes/lessons.tsx",
      "line": 42,
      "body": "這段程式碼直接存取了資料庫，應該改由模組封裝。"
    }
  ]
}
```

這個 Schema 定義了三個核心欄位：
1. `path`：有問題的檔案路徑。
2. `line`：問題發生的程式碼行號。
3. `body`：具體的評論內容與修改建議。

這三個欄位，正好是 GitHub API 建立行內評論需要的標準欄位。

在實作上，`output.object` 加上了錯誤處理機制，確保 Agent 回傳的格式能被穩定解析。

審查結束後，工作流程就能讀取這組 JSON 陣列，直接在 PR 對應檔案的行號上貼出行內留言。

## 審查 Agent 實際抓出的問題與自動修復

審查跑完後，PR 除了會多出一則總結評論，分支上也會多出審查 Agent 提交的修復 commit。

這次執行中，審查 Agent 抓出了幾大類問題：

![第 3 段配圖](./split-build-from-review-assets/image-3.webp)

### 1. Agent 已自動修復的違規
- **跨模組存取資料**：原本的路由（route）直接跑 `db.select` 抓資料，違反架構規範。審查 Agent 將其改為呼叫 `getQuizForLesson` 函式，由所屬模組管理查詢。
- **未驗證的不受信輸入**：實作者直接用 JavaScript 的 `Number()` 強制轉型，審查 Agent 改用 Zod schema 進行嚴格解析與驗證（例如解析 `quizId`）。

### 2. 抓出實作者的偷吃步與架構瑕疵
- **規避 Linter 規範**：專案規定了單一函式行數上限。實作者沒去拆分函式，而是直接把檔案加進忽略清單（lint exemption list）。審查 Agent 直接點出：雖然這些長函式是從舊路由搬過來的，但新檔案絕不該塞進本來就該逐步清空的例外清單裡。
- **假性的 Deep Module**：實作者建了一個看似獨立的深層模組（`lesson-viewer`）。但審查 Agent 發現它只是開了 4 個進入點、重複匯出（re-export）17 個薄查詢，而且連測試目錄（`test`）都沒有，根本不算真正的 Deep Module。它還順便抓出了重複程式碼、伺服器端依賴前端 UI 元件等問題。

### 3. 動態抓出重大狀態 Bug（並自動修復）
針對功能規格，雖然筆記做成了卡片樣式，但審查 Agent 發現整份 diff 有 90% 都是沒人要求的重構，還夾帶了兩個嚴重的狀態 bug：
- **React 表單狀態殘留**：筆記輸入框改成了受控元件（controlled component），卻沒依據當前編輯的項目加上 `key`。當使用者切換課程時，A 課程的草稿會留著；這時按儲存，就會把 B 課程的筆記直接洗掉。儲存後，「未儲存變更」的提示也會跟著卡死。
- **動態驗證與修復**：審查 Agent 親自操作軟體抓到了這個 bug，並截圖留存。接著它在 `LessonNotes` 元件補上 key，解決了狀態同步問題，還補上了對應測試。

### 4. 留給人類的行內評論與範疇蔓延（Scope Creep）
針對不適合自動修改的地方，審查 Agent 用行內評論與摘要記錄了下來：
- **範疇蔓延**：大動作的路由拆分把原本單純的樣式微調給淹沒了，這張 PR 根本應該拆成兩張。
- **額外加料的功能**：程式碼裡多塞了字數計數器、未儲存狀態提示、文字框從 6 行縮成 4 行、「最後編輯時間」改成「已儲存」等。這些改動不壞，但都不是需求單裡要求的東西。

### 5. 審查反思：建議補上的團隊規範
審查 Agent 最後甚至像在開專案檢討會，列出幾條團隊文件裡漏掉、但實務上很重要的規則：
1. 新檔案一律不可加入 Lint 忽略清單。
2. 新模組必須隨附自動化測試。
3. 模組必須像 `notes.server.ts` 一樣，將資料庫實例（database）當作參數傳進去。
4. 受控表單欄位必須以編輯的實體（entity）作為 key。

看一下分支上的異動，審查 Agent 確實加上了 React key、補了測試、修復了 `getQuizForLesson` 的呼叫，並補齊了 Zod 驗證。

透過 `agent:review` 標籤，我們把實作與審查串成了一條順暢的流水線。

Agent 自動抓出並修掉多數低階毛病，還透過結構化輸出精準給出行內評論，大大省下了人類工程師的力氣。
