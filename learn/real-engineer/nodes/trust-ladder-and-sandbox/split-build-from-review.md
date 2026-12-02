# 透過 agent:review 標籤觸發審查流程並產出行內留言

當 Pull Request（PR）剛建立時，就算專案裡的自動化檢查全過，PR 通常還是處於 draft 狀態。

因為我們剛才只完成了程式碼的實作與基礎檢查，還沒執行自動化審查（automated review）。在過這道關卡之前，PR 還不適合直接交給真人看。

為了解決這個問題，我們可以把整個建置與審查拆成兩段流程，用 GitHub 標籤（label）無縫接軌。

## 用 agent:review 啟動第二段流程

在儲存庫的設定中，我們準備了一個名為 `agent:review` 的標籤。只要在 draft PR 上貼這個標籤，就會觸發對應的 GitHub Action。

![第 1 段配圖](./split-build-from-review-assets/image-1.webp)

這段 Action 會啟動內建的 code review skill，全面檢查當前 PR 的改動。它的任務主要有兩項：

1. **直接修好能修的問題**：盡可能在分支上把發現的缺點修掉，減少真人審查的負擔。
2. **整理無法自動修復的問題**：把剩下的問題轉成結構化輸出，標在具體的檔案與行數上，讓 PR 轉為 ready for review。

Action 的核心邏輯寫在 `agent-review.yml` 裡，結構跟之前的 implementer 很像，差別主要在 prompt。看 `review/prompt.md` 就會發現，prompt 明確交代 agent：運用 code review 技能檢視改動，盡量少留工作給真人，並把分支上所有能修的項目全修好。

Prompt 裡還用了 Sandcastle 提供的 Handlebars 語法，例如 `{{base_ref}}`、`{{branch}}` 和 `{{pr_number}}`。這些參數會動態塞進 prompt 裡，讓審查 agent 精準掌握要比對的基礎分支與目標 PR。審查流程同樣可以附加截圖，方便在發現畫面或操作有問題時附上證據。

## 結構化輸出如何轉換成行內留言

當審查 agent 遇到沒辦法自動修的問題時，它必須在 PR 的特定檔案與行數留下行內留言（inline comment）。

為了讓 GitHub 能精準放置這些留言，prompt 利用了 Sandcastle 的 `output.object` 功能。系統會要求 agent 把沒修掉的缺點包在 XML 標籤（如 `<comments>`）中，並符合特定的 JSON schema。Agent 回傳的結構大致長這樣：

![第 2 段配圖](./split-build-from-review-assets/image-2.webp)

<!-- derived -->
```json
{
  "comments": [
    {
      "path": "app/routes/lesson.tsx",
      "line": 42,
      "body": "這裡直接使用 db.select 查詢，應改用模組封裝好的函式。"
    }
  ]
}
```

這個 schema 包含三個關鍵欄位：
- `path`：有問題的檔案路徑。
- `line`：問題所在的行數。
- `body`：留言的詳細說明。

有了這三個欄位，GitHub API 就能把 JSON 裡的每一筆資料，直接對應並建立成 PR 上的 inline comment。在實作上，這段 `output.object` 包含額外的錯誤處理，確保 agent 產出的結構可以被穩定解析。

## 審查執行的實際成果

當 Action 跑完，agent 會完成兩件事：送出修好的 commit，並在 PR 留下整體摘要與各檔案的 inline comment。

從實際產出的審查結果中，可以看到審查 agent 抓出了許多細節問題：

![第 3 段配圖](./split-build-from-review-assets/image-3.webp)

- **架構違規與自動修復**：路由層（route）不應該直接查其他模組擁有的資料。原本寫 `db.select`，審查 agent 改成呼叫 `getQuizForLesson`；原先直接用 `Number` 把非受信任的輸入硬轉型，也被改成用 Zod schema 驗證。
- **抓出偷跑的 Lint 豁免**：針對單一函式行數上限的 lint 規則，實作時直接把新檔案加入豁免清單，而不是把函式拆開。審查 agent 針針見血地指出新檔案不該直接加進原本為了清空而存在的豁免清單。
- **模組設計不完整**：新增的深層模組（`lesson-viewer`）開了四個進入點重新導出 17 個薄查詢，但完全沒附測試資料夾。
- **重現狀態 Bug**：實作把筆記區塊改成受控元件（controlled component），卻引發了經典的 React 狀態錯誤。當使用者切換上一課、下一課或點側邊欄時，A 課的草稿會留在 B 課的文字框裡，一按儲存就把 B 課的筆記蓋掉了。審查 agent 實際操作重現了這個問題，並在筆記元件加上正確的 `key` 修好它。
- **範疇蔓延（Scope Creep）**：PR 包含未經要求的重構與行為變更，例如加了字元計數器、未儲存狀態提示等，agent 把這些記為非預期的變更。
- **反思規範（Retro）**：審查 agent 列出這次審查想要但規範文件裡還沒寫的規則，例如「新檔案不可加入 lint 豁免清單」、「新模組必須附帶測試」、「受控表單欄位必須以編輯的實體作為 key」等，作為後續編碼規範的參考。

去看 `Files changed` 裡的審查 commit，可以清楚看到審查 agent 補上的 Zod 驗證、元件 key、額外測試與輔助查詢函式。藉由 `agent:review` 標籤與結構化輸出的搭配，PR 在交給真人看之前，就已經先跑過一輪扎實的自動修復與初步檢驗了。
