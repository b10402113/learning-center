# 把 Claude Code 當成你的 Agentic OS：ARMS 架構與 Workspace 底座

打開 Claude Code，下個指令，它把程式寫好。第一天你會覺得驚人。但到了第 100 天，多數人的用法跟第一天沒兩樣——還是在終端機裡問一句、答一句。要讓它越用越強，靠的不是背更多指令，而是換一個心智模型：把 Claude Code 當成你的「Agentic OS」（代理人作業系統）。

### 三層架構：模型、Harness 與你的 Context

不管你用的是 Claude Code、Open Claw、Hermes，還是 Codex 或 Anti-Gravity，所有 AI Agent 平台拆開來看，都是同樣三個東西：

![第 1 段配圖](./agent-os-mindset-assets/image-1.webp)

1. **模型（Model）**：Agent 的引擎與大腦。
2. **裝具（Harness）**：包住模型的框架與外殼。以 Claude Code 來說，它本質上是一組系統提示詞（System Prompts）與程式碼，負責把模型包起來，讓它能操作電腦、使用工具、修改檔案。
3. **上下文（Context）**：你的工作空間（Workspace）。

這裡有個事實要先認清：全世界的開發者用的是同一個模型、同一套 Harness。你打開 Claude Code 的那一刻，大家的起跑點幾乎完全一致。

那差距從哪來？只剩一個地方——你怎麼管理、怎麼設計你的 **Context**。這才是真正能拉開距離的競爭優勢（Edge）。

如果把全球約 80 億人口畫成金字塔，截至 2026 年 2 月為止：
- 絕大多數人從未接觸過 AI。
- 綠色區塊是免費聊天機器人的使用者（例如每週活躍用戶達 9 億的 ChatGPT），多半是親朋好友日常問問問題。
- 黃色區塊是極少數願意每月支付至少 20 美元使用進階模型的人。
- 紅色方塊則是站在最前端的極少數：正在使用真實 Coding Harness（如 Claude Code）的開發者。

你既然讀到這裡，多半已經站在紅色圈子裡。而這個圈子裡的每個人，模型和 Harness 都跟你一樣。想拉開十倍差距，唯一的途徑就是把 Context 架構好。

### 數位員工與作為底座的 Workspace

把 AI Agent 想成你聘來的「數位員工」：
- 他應徵進來時自帶大腦與引擎（Model）。
- 骨架與車體（Harness）也自帶。
- 身為雇主，你要準備的只有一樣：一間專屬的**辦公空間（Workspace）**。

在實體電腦上，Workspace 就只是一個資料夾。實際操作時，你可以在電腦裡指定一個名為 `Robo` 的資料夾當核心，把所有業務相關的 Context、自動化腳本、程式碼，甚至專案用到的圖片與影片都放進去。

![第 2 段配圖](./agent-os-mindset-assets/image-2.webp)

當這個資料夾的 Context 被你梳理得當，它就會成為你的「作業系統（Operating System）」。

作業系統的定義很單純：它是所有事情運作的「最底層（Base Layer）」。當你每天打開電腦的第一件事就是啟動 Claude Code，每個小時都跟它交談、協作、調度工作，它就已經取代傳統軟體，成為你個人工作與業務營運的核心底座。

### ARMS 四層架構：給 Agent 一雙動手做事的手臂

Workspace 有了，接下來的問題是：怎麼讓 Claude Code 真的發揮十倍生產力？這需要一套清楚的架構——**ARMS 框架**。

取名 ARMS，除了好記，也因為它就像給你的數位員工一雙手臂（Arms），讓他伸進你的 Workspace 與 Context 裡把事情做完。對應到新進員工的辦公環境，四個層級分別是：

![第 3 段配圖](./agent-os-mindset-assets/image-3.webp)

- **A - Applications（應用程式）**：員工電腦裡需要安裝與串接的工具軟體。讓 Agent 能連線並操控外部應用程式，甚至 24 小時為你服務。
- **R - Routines（例行流程）**：員工行事曆上的固定排程。讓 Agent 在你離開電腦或於背景執行時，照指定時間自動跑例行任務。
- **M - Memory（記憶庫）**：辦公室裡的檔案櫃。記錄過去所有的對話紀錄、專案成果與背景資料，需要時隨時抽調檢索。
- **S - Skills（技能卡片）**：員工手邊的工作筆記與操作手冊（Recipe Cards）。明確寫出特定任務該怎麼執行、規範與標準是什麼。

### 由下而上的建立路徑

要把 ARMS 系統化地組裝到 Workspace 底座上，最推薦的做法是由下而上（Bottoms-Up）逐步建立：

![第 4 段配圖](./agent-os-mindset-assets/image-4.webp)

1. **從 Skills 開始**：先定義清楚、模組化的技能與作業指示。技能是所有操作的基石，確保 Agent 做出來的成果符合你的預期標準。
2. **累積 Memory**：Agent 具備良好技能並持續執行後，會開始建立專案紀錄與對話記憶，逐漸形成專屬於你業務的知識庫。
3. **設定 Routines**：有了可靠的 Skills 和完整的 Memory，你就能放心把固定任務排進行事曆，讓系統在背景自動循環執行。
4. **串接 Applications**：最後把它跟日常工具全面打通。Agent 支援夠強之後，你甚至能讓它直接替你打造專屬的內部應用程式。

把 Model 與 Harness 放在底層，專注在 Workspace 裡用 ARMS 堆疊 Context，Claude Code 就不再只是偶爾幫忙寫程式的 CLI 工具，而是能為你帶來競爭優勢的數位核心。
