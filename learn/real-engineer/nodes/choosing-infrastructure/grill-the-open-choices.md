# 用一次一題的 Grilling 決定軟體工廠基礎設施與控制權

打造軟體工廠時，最讓人頭痛的往往不是寫出第一支 Agent，而是幫它挑好底層的基礎設施。

很多人一開始都拿 GitHub Actions 硬湊出一套雛形。但隨著任務變複雜，這種拼裝車很快就會撞牆。這時你必須踏出這一步，替工廠補齊真正的基礎設施槽位（slots）。

在選型階段，先別急著開機器或部署。現階段的目標，是在合理範圍內挑出第一批候選名單，讓之後畫系統架構圖時，腦中有具體的服務可以對照。

## 鎖定待定的三大槽位

在想架構時，多數人其實已經有現成的偏好。例如習慣用 Linear 管工作，用 GitHub 託管程式碼。

真正懸而未決、還空在那裡的，通常是剩下的三個核心槽位：

![第 1 段配圖](./grill-the-open-choices-assets/image-1.webp)

1. **執行器（Runner）**：負責啟動環境、提供運算資源來跑 Agent。
2. **協調器（Orchestrator）**：負責接事件、管流程狀態與調度任務的控制大腦。
3. **可觀測性平台（Observability Platform）**：負責追蹤執行紀錄、算錢與除錯的監控系統。

為了讓 AI 能在相同語境下幫忙評估，可以先在專案裡載入技能定義：

<!-- derived -->
```bash
npm run cherry pick add software factory skill
```

載入後可以在 `skills/software-factory` 目錄看到參考定義。這份技能文件規範了各槽位的標準術語，也在旁邊的文件整理了常見產品型態，像是 CI runner、microVM API、整合型平台，以及自己帶 worker（bring your own worker）等架構。

市面上的工具規格跟報價變得極快，文件不可能永遠跟得上最新資訊。這份文件的重點在於幫我們建立分類座標，接下來再讓 AI 實際去查最新的定價與功能。

## 為什麼 Grilling Session 必須「一次問一題」

面對這種選項無限發散的架構選型，直接叫 AI「幫我推薦架構」，只會換來一整篇空泛的產品型錄。

這時候最有效的方法，就是開啟嚴格審查模式（Grilling Session）。

![第 2 段配圖](./grill-the-open-choices-assets/image-2.webp)

你可以這樣對 AI 下指令：

<!-- derived -->
```text
grill me about creating a new /software-factory.
I want to move off this github actions based setup onto new infrastructure.
Let's not worry about any new tasks yet.
Let's just think about the services and because this is quite a complicated grill me session I'm going to tell it to ask me one question at a time.
```

這道指令有兩個核心要求：
- **專注在服務本身**：先不發想新的自動化任務，專門聚焦在撐起任務的底層服務。
- **嚴格規定一次只問一個問題（one question at a time）**：這種決策牽涉到計費模式與預期頻率，資訊量極大。如果 AI 一口氣丟五個問題，回答通常會變得很敷衍；收緊節奏一次一題，才能在每個節點深入探討。

這種探索未知路徑、需要大量調研的情境，本質上很適合像 Wayfinder 這類的探索工具，但單純用一次一題的 grilling session 同樣能達到極佳的效果。

## 校正術語：讓 AI 站在工廠架構的視角提問

進入對話後，先給它已知的條件：明確說出工單用 Linear、Git 用 GitHub，剩下的 Runner、Orchestrator 與 Observability 全面開放評估。

AI 通常會去讀現有專案的設定（例如分析 `.github/workflows` 下的四個 workflow 檔案），理解現行架構的邏輯。

這時可能會碰上一個小插曲：AI 沒用技能定義裡的標準詞，而是自己白話解釋：

> 「誰來運行控制平面（control plane）？必須有某個東西負責接收 Linear 的 webhook、決定下一步做什麼、啟動 agent run、等待執行結果，並套用產出的程式碼。」

這段話講得完全沒錯。但為了討論保持聚焦，我們要直接叫它修正用詞：

<!-- derived -->
```text
software factory use the language here
```

這種 skill 屬於使用者呼叫（user-invoked），AI 第一輪有時不會主動套上術語。只要提醒它切回標準詞彙，AI 就會把問題精準收斂成：

> 「那麼，誰來填補協調器（Orchestrator）這個槽位？」

## 控制權的取捨：Orchestrator 的三種架構選擇

針對協調器這個槽位，AI 通常會理出三種完全不同的架構路線：

- **選項 A：持久工作流產品（Durable workflow product）**：專門處理狀態、重試機制與分散式流程的託管或開源平台。
- **選項 B：自建伺服器配資料庫（Your own server）**：自己寫後端與資料庫，全權掌控排程與觸發邏輯。
- **選項 C：單一產品直接通包 Orchestrator 與 Runner**：例如某些新興沙盒平台，自己就內建了 trigger 跟佇列機制。

面對這三個選項，核心問題在於**控制權的分配**：你願意把多少掌控權交給第三方，又想在手裡保留多少主導權？

![第 3 段配圖](./grill-the-open-choices-assets/image-3.webp)

- 選**選項 C**，廠商把協調跟執行全包，開發起來最輕鬆，但代價就是嚴重的供應商鎖定，以後想拆都拆不掉。
- 選**選項 B**，掌控度是百分之百，但你得扛下維護伺服器、管資料庫高可用性，以及修補漏洞的所有維運苦工。

要是你當下無法決定哪條路最好，千萬別硬猜。正確的作法是坦白告訴 AI 你的顧慮：

<!-- derived -->
```text
I need more information on the pros and cons here.
I don't really know the trade offs between A and B, although I'm most suspicious about C.
```

這就是「一次問一題」最大的好處。面對陌生領域，你不需要一開始就看清整張架構圖；只要專注釐清眼前的關鍵取捨，剩下的 Runner 跟可觀測性選擇，自然會順著這個節點推導出來。
