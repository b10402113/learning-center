# Supervisor 模式：動態任務拆解、Context 隔離與高昂成本的權衡

當你設計的多 agent 系統開始處理複雜需求時，寫死的流程往往會卡住。

使用者的問題可能橫跨好幾個領域：有的要查資料，有的要運算，甚至得先看前一步的查詢結果，才能決定下一步做什麼。

這時很多團隊會選擇導入 **Supervisor（主管）模式**。

Supervisor 模式的核心，就是把「規劃」（planning）這件事獨立拆出來，交給一個專職調度的 agent。它直接面對使用者，把大任務動態拆成子任務，委派給專門的子 agent（sub-agent），最後再把結果整合回報。

## 像企業組織一樣運作的調度架構

Supervisor 就像一間公司的主管。

只有 Supervisor 會直接跟使用者對話。底下的子 agent 完全不知道使用者的原始提問，彼此也不用互相認識或溝通。子 agent 唯一的對象就是給它派工的主管，做完任務就把成果往上交。

![第 1 段配圖](./supervisor-assets/image-1.webp)

這種架構甚至可以層層嵌套（nested）。一個 Supervisor 底下的子 agent，本身也可以是另一個小團隊的主管，管轄更基層的執行者（individual contributors）。資訊一層層往上傳，最後由最頂層的主管給出答案。

這和平行處理不同。在傳統平行處理中，要跑的分支是預先寫死的；但在 Supervisor 模式中，**子任務是執行當下由 Supervisor 根據狀況動態決定的**。

沒有人寫死順序，Supervisor 就是系統裡的總指揮。它收到需求後動態決定派工給誰，等結果回來再判斷：「資訊夠了嗎？該叫下一個人，還是可以直接回答了？」

## 動態拆解與工具化委派

在程式實作上，Supervisor 通常沒有任何直接存取業務領域的工具（domain tools）。它手上的工具就只有一種：**派工工具（delegation tools）**。

底下的每一個專家 worker，都被包裝成 Supervisor 可以呼叫的一個 tool。

![第 2 段配圖](./supervisor-assets/image-2.webp)

<!-- source: sources/ai-agent-workflows/20261204/supplement/practical-ai-agents-code-exercise-main/multi-agent-systems/careerSupervisorMultiAgent.js#L211-L232 -->

```javascript
const delegationTools = Object.fromEntries(
  workers.map((worker) => [
    `delegate_to_${worker.name.toLowerCase().replace(/ /g, "_")}`,
    {
      description: `${worker.name}: ${worker.description}`,
      run: (task) => worker.run(task),
    },
  ])
);
...
// The supervisor has NO domain tools of its own. It can only delegate and then combine results.
const supervisor = createAgent({
  name: "Supervisor",
  description: "Manages the team.",
  role:
    "You are the supervisor of a career advice team. You have specialist workers, each available as a tool. " +
    "Decide which worker to call next based on what you have learned so far. Workers cannot see the user's " +
    "message or each other's results, so put EVERYTHING a worker needs into its task. " +
    "When you have enough information, give the user the final answer: the ONE best career, why it fits, " +
    "and how to get there (school, certifications, experience, timeline).",
  tools: delegationTools,
});
```

從程式碼可以看到，每個 worker 被呼叫時都是獨立運作的。

那主管該給子 agent 多少 context？

這完全看你的系統提示詞（system prompt）和外層框架設計。

如果你沒特別規範，Supervisor 就得自己判斷該塞哪些背景資訊；但更好的做法是在 prompt 裡寫清楚規則，例如要求它「委派任務時，必須附上先前查到的相關文件」。

## 記分板分析：換到了什麼，又付出了什麼？

評估 Supervisor 模式時，可以從三個維度來看：

### 1. Context（極佳）
Supervisor 掌握全域視野與對話歷史，擁有寬廣的 context；底下的子 agent 則只需要維持極窄、極專注的 context。你不需要讓每個 agent 都記住落落長的對話，底層 worker 只要專心做好份內事就好。

### 2. 可靠性（強韌）
任務切得越小越單純，LLM 就越不容易做錯。此外，Supervisor 具備全局視野，一旦子 agent 回傳的格式或內容怪怪的，它有能力當場攔截、重新指派或修正，扮演了第一道品管防線。

### 3. 成本（非常高昂）
這是 Supervisor 模式最大的代價。

要理解全局、拆解任務、管理多個子 agent，還要在出錯時重導向，擔任 Supervisor 的模型必須非常聰明。這代表它必須用能力最強、context 夠大、價格最貴的高階模型。

如果架構層層嵌套，每一層主管都得用這種模型，token 消耗量會成倍暴增。

根據 Anthropic 的統計，單一 agent 系統消耗的 token 大約是傳統單次對話的 4 倍；但換成 multi-agent 系統，消耗量通常會飆到一般對話的 **15 倍** 左右。

![第 3 段配圖](./supervisor-assets/image-3.webp)

在導入 Supervisor 之前，最關鍵的問題不是「它厲不厲害」，而是：**這個任務的價值，值得你花 15 倍的 token 成本嗎？**

## 兩個常見的落地陷阱

在評估 Supervisor 模式時，有兩個非常容易踩到的雷：

### 陷阱一：蓋橡皮圖章（Rubber Stamps）與幻覺層層放大
當主管層級越疊越多，很容易出現企業官僚的毛病：**蓋橡皮圖章**。

底層 agent 產生了幻覺，上層主管如果沒有搭配扎實的反思機制（reflection）與具體驗證工具，往往只會自信滿滿地認可下層的錯誤，一路背書回頂層。

雖然高階模型能看出明顯破綻，但如果缺乏客觀驗證依據，疊床架屋只會讓錯誤被放得更大。

### 陷阱二：在高度相依或固定流程中硬套 Supervisor
Supervisor 最適合的場景是**廣度優先研究（breadth-first research）**。例如去十個互不相關的資料庫爬梳獨立文獻，再交給主管統整。

但在寫程式或固定業務流程中，它通常是個糟糕的選擇：

* **寫程式任務（Coding Tasks）**：寫 code 具有強烈的前後依賴與 context 共享需求，很難平行拆分給互不相識的子 agent。
* **強順序依賴的流程**：以轉職諮詢為例，流程通常是「推薦職涯」、「尋找學校」、「申請補助」。你如果不先決定想做什麼，根本挑不出學校；不知道讀哪間學校與學費，也無法申請補助。

這種前一步是後一步前提的任務，路徑本來就固定那幾條。硬塞一個 Supervisor 去「動態拆解」，只是把本來幾行程式碼就能跑完的順序邏輯，硬塞給一個昂貴又容易出錯的高階模型。

如果任務只是常見的客服 FAQ，或是步驟明確的固定流程，傳統的單 agent 或 pipeline 架構會便宜且可靠得多。

只有在工作真正能獨立拆分、且需要動態應變多樣化請求時，Supervisor 帶來的靈活性才值得你付出那 15 倍的成本。
