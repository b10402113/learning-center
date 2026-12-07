# 打造軟體工廠的五個組件：職責拆解與替換選擇

想用 AI Agent 打造軟體工廠時，很多人第一個想到的就是 GitHub Actions。

但嚴格說起來，GitHub 只是剛好把很多功能包在一起。它只是一整套解法裡的其中一種實作。

一套運作順暢的軟體工廠，背後其實可以拆成五個互相獨立、隨時能替換的基礎設施組件。

搞懂這五個組件各自負責什麼，你就能回頭檢視團隊現有的工具箱。看看哪些東西能直接沿用、哪些該換掉。

接著你就能為自己的工廠寫出具體規格，讓 Agent 正式進場幹活。

## 1. 任務追蹤器（Task Tracker）

任何工廠都需要人機協作的溝通介面。

任務追蹤器的核心職責很單純：記錄待辦事項、讓人類給反饋、派發任務給不同角色，並當作人類與 Agent 交流的集散地。

![第 1 段配圖](./five-parts-of-a-factory-assets/image-1.webp)

如果你用 GitHub，這個角色就是 GitHub Issues。但你完全可以換成其他工具，例如：

- Jira
- Linear
- Trello
- Asana

挑選任務追蹤器的關鍵標準，在於它有沒有票券清單、指派成員和標籤分類等組織機制，而且必須讓人類與 Agent 都能讀寫狀態。

以串接來說，GitHub 的好處是 Agent 能直接下 CLI 指令。而 Linear 與 Jira 這類現代工具，現在也陸續提供 MCP（Model Context Protocol）伺服器，讓 Agent 可以高效率協作。

## 2. 程式碼代管空間（Git Host）

任務建好、排進時程後，工廠就需要一個地方放分支、開 PR（Pull Request），並進行程式碼審查。

程式碼代管空間的任務，就是集中存放程式碼本體，並提供介面讓大家檢查修改、討論方向，最後拍板合併。

在 GitHub 生態系裡，這件事由 GitHub Pull Requests 與 Git 分支包辦。常見的替換選項還有：

- **GitLab**
- **Bitbucket**：如果團隊本來就重度依賴 Atlassian 生態系，通常會拿來配 Jira。
- **Forgejo 或 Gitea**：如果公司有嚴格的合規限制，程式碼完全不能出內網，這種私有自建平台就是首選。

## 3. 執行環境（Runner）

有了票券跟程式碼庫，Agent 總得有個地方實際跑起來。它需要讀取程式碼、下指令並產生結果。

這就是 Runner，也就是一個被隔離的沙盒環境（sandboxed environment）。

在 GitHub 的世界裡，Runner 就是 GitHub Actions 提供的拋棄式虛擬機器。例如 Agent 跑一次 PR 審查，就是跑在 GitHub Actions Runner 上的單次 Run。

不過，Runner 的選擇其實非常多元：

- **專用沙盒服務**：例如 E2B 或 Daytona。它們能用程式快速開關乾淨的沙盒，自由度比傳統 CI 高出不少。
- **自建 VPS 或容器**：在團隊自己的 VPS 上，每次任務來了就動態開個乾淨容器，跑完立刻銷毀。

Runner 最核心的設計原則，就是**盡可能保持拋棄式（disposable）**。

Agent 執行期間產生的所有狀態，都不要留在 Runner 肚子裡。它們必須即時推回程式碼代管空間（像是發 commit、推分支、開 PR），或者回傳存到任務追蹤器。

![第 2 段配圖](./five-parts-of-a-factory-assets/image-2.webp)

## 4. 編排協調者（Orchestrator）

當工廠要同時跑好幾個任務時，必須有個角色負責盯緊所有 Runner 的死活。它要控管並行數量、監聽外部事件來觸發工作，並在出錯時接手處理。

這就是編排協調者。

![第 3 段配圖](./five-parts-of-a-factory-assets/image-3.webp)

如果全部交給 GitHub，GitHub Actions 本身就兼任了協調者。例如你在 Issue 貼上 `Agent Explore` 或 `Agent Implement` 的標籤，GitHub Actions 抓到事件後，就會去啟動對應的 Runner。

想換掉協調者，你可以選：

- **傳統 CI 平台**：像 GitHub Actions 或 GitLab CI。
- **自建伺服器與資料庫**：自己寫協調邏輯。例如 OpenAI 提出的 Symphony 規範，就是專為這種場景設計的參考架構。
- **託管式 Agent 平台**：如果重度使用特定模型，也可以直接用現成的託管平台（例如網頁版的 Claude Code）。

不管挑哪種，一個合格的協調者必須具備三種能力：能根據外部事件觸發 Runner、能即時掌握外部狀態，而且能處理排程與循環運作（loops）。

## 5. 可觀測性平台（Observability Platform）

最後一個少不了的拼圖，就是全域的可觀測性。

團隊需要算出整體跑了多少成本、統計任務成功率，並客觀看出哪種 Agent 策略管用、哪種動不動就翻車。

GitHub Actions 在這方面只能看個大概。你能點進單一 Run 看 log，但看不到跨任務的全域統計指標。

想把觀測能力補齊，通常會接上專門的工具：

- **AI 專用觀測平台**：例如 Langfuse 或 LangSmith。
- **模型供應商的原生後台**：如果整座工廠徹底綁定單一模型商，可以直接看官方提供的用量與追蹤後台。
- **直接做在自建協調者裡**：自己寫協調伺服器時，因為它本來就知道每個 Runner 的起死時間，順手把監控指標做進去也是常見的做法。

---

從任務追蹤器、程式碼代管、執行沙盒、編排協調，到最後的可觀測性，這五個組件湊齊了自動化軟體工廠的完整骨架。

理清這五層結構後，你就能拿著現有的工具逐一比對。看看哪些能留、哪些要換，一步步畫出規格，讓你的 Agent 正式上線。
