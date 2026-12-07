# 固定流程的兩大架構：循序與平行多代理人的運作機制與 Context 交換

當單一 agent 的 prompt 越寫越長、工具越塞越多時，把任務拆給多個 agent 分工是遲早的事。

但在放手讓模型自己決定下一棒之前，最實用、最好落地的兩種架構，其實是「循序」（Sequential）與「平行」（Parallelization）。

這兩種模式有一個根本的共通點：**系統執行的順序與流向（箭頭），完全由程式碼寫死**。Agent 只要專心把自己的工作做好，它既不能、也不需要決定下一棒是誰。

兩者最大的差別，在於 context 怎麼在各步驟之間傳遞，以及延遲與成本的取捨。

---

## 循序架構（Sequential）：線性委派與受控的 Context 傳遞

循序架構在不同文獻或框架中有許多別名。有人叫它 pipeline、prompt chaining、瀑布流程、cascade 或線性委派。微軟的官方文件就把它描述為「agent 依照預定義的線性順序串接」。

它的基本原則很直覺：**前一個 agent 的輸出，變成下一個 agent 的輸入**。

### 循序代理人與傳統工作流程有何不同？

從外觀來看，它跟純 workflow 的 prompt chaining 很像。但底層執行的實體有本質上的差異：

1. **Prompt chaining 工作流**：每一步都只是一次 LLM 呼叫。沒有外部工具，沒有內部循環，也不會自己做判斷。
2. **單一 ReAct agent**：把所有工具塞進同一個 agent，讓它在一個巨大的迴圈裡把事情做完。
3. **循序 multi-agent 系統**：管線上的每一個節點，都是一個**完整且獨立的 agent**。每個節點內部都可以跑完整的 ReAct 或 CodeAct 迴圈。每個 agent 都能使用不同的模型、專屬的 prompt，以及各自限定的工具箱。

因為節點本身就是完整 agent，它具備自主規劃、呼叫工具、反思（reflection）與錯誤重試的能力。

傳統 prompt chaining 一旦出錯，錯誤就直接往下丟；但在循序 multi-agent 架構中，agent 會在內部先反思、修正，確認結果滿意後，才把產出交給下一步。

![第 1 段配圖](./sequential-and-parallel-assets/image-1.webp)

### 專門化角色與 Context 的隔離傳遞

循序架構最適合「下一步高度依賴前一步成果」的情境。

以職涯規劃為例：系統如果不知道使用者想當技工還是工程師，根本無法推薦他該去哪間學校。

在這個情境中，我們可以拆出兩個專門角色：

* **Agent 1（職涯挑選器 Career Picker）**：專門分析使用者特質並挑選合適職涯。它使用專屬 prompt，搭配 `searchCareers`、`getJobOutlook` 等搜尋工具，模型選用 Claude Sonnet 4.5。它沒有任何教育體系相關的工具。
* **Agent 2（路徑顧問 Path Advisor）**：專門規劃該職涯的培訓路徑。它的提示詞被設定為教育顧問，工具只有 `getRequirements`、`findPrograms`。它無法回頭搜尋職涯。

由程式碼擔任的協調器（orchestrator），會嚴格控制傳給第二階段的 context：

<!-- source: sources/ai-agent-workflows/20261204/supplement/practical-ai-agents-code-exercise-main/multi-agent-systems/careerSequentialMultiAgent.js#L162-L184 -->

```javascript
// --- SEQUENTIAL ORCHESTRATOR: plain code, fixed order, no LLM ----------------
// Runs each agent in order and saves its answer into the shared state, so the
// next agent can use it. The orchestrator never decides anything on its own.
async function runSequential(agents, state) {
  for (const agent of agents) {
    console.log(`\n========== Running ${agent.name} ==========`);
    state[agent.outputKey] = await agent.run(state);
  }
  return state;
}

// --- ENTRY POINT -------------------------------------------------------------
// Take user input from the command line, or fall back to a sample input.
const userInput = process.argv[2] || "I love animals and science. I dislike sitting at a desk all day.";

runSequential([careerMatcher, roadmapAdvisor], { userInput })
  .then((state) => {
    console.log("\n========== FINAL RESULT ==========");
    console.log(`User input: ${state.userInput}\n`);
    console.log(`Career: ${state.career}\n`);
    console.log(`How to get there:\n${state.roadmap}`);
  })
  .catch((err) => console.error("Pipeline failed:", err.message));
```

交接時，協調器**絕對不要**把 Agent 1 的完整執行軌跡（transcript 或 trajectory）塞給 Agent 2。

Agent 2 不需要知道 Agent 1 查了幾次搜尋、重試了幾次，更不需要看見中間的推論碎屑。

Agent 2 只需要兩樣東西：**使用者的原始輸入**，以及 **Agent 1 最後整理的交接摘要（handoff）**。

![第 2 段配圖](./sequential-and-parallel-assets/image-2.webp)

透過這種方式，原本臃腫的 prompt 被拆成乾淨專注的小任務，每個 agent 的 context 都能維持小巧。

### 驗證關卡（Gate）與誤差疊加風險

循序架構的呼叫成本通常最低，因為它只執行必要的步驟。但它有兩個明顯的缺點：

* **延遲線性疊加**：第二棒必須等第一棒跑完才能啟動，總耗時等於所有 agent 耗時的加總。Agent 越多，等待時間就越長。
* **錯誤沿著鏈條滾雪球（compounding errors）**：LLM 彼此通常過度信任。當 Agent 1 語氣篤定地交出一個幻覺產生的職涯選項，Agent 2 通常會全盤買單，完全不會質疑前一步是否正確。

為了避免錯誤一路傳下去，在步驟之間加入**驗證關卡（validation gate）**非常重要。

用確定性的程式碼或驗證邏輯檢查資料是否合規。一發現異常就即刻攔截重試，防止壞資料污染下游。

---

## 平行架構（Parallelization）：扇出執行與結果聚合

平行架構在 multi-agent 體系中常被稱為聚合器（aggregator）或集成模式（ensemble）。

核心概念是：**同一筆請求同時分發給多個 agent 執行**。

平行架構主要有兩種子類型：

1. **分工／分段（Sectioning）**：把大任務拆成多個獨立子任務，由不同專長的 agent 同時並行處理。
2. **投票（Voting）**：多個 agent 各自嘗試解決「同一個」問題，最後比對並取得共識。這源自 Google 的自我一致性（self-consistency）論文，對同一個問題多次取樣並採多數決，能大幅提升準確度。

### 延遲與成本的鏡像對比

平行架構與循序架構的指標正好相反：

* **延遲大幅下降**：所有 agent 透過 `Promise.all` 等方式同時觸發，系統耗時取決於跑得最慢的那一位，而不是加總。
* **成本急遽攀升**：同時跑多個 agent 會成倍消耗 token。特別是在投票模式下，同一個問題被重複推算，開銷非常大。

### 平行架構的 Context 傳遞與狀態隔離

在平行架構中，所有 agent 共享同一份原始輸入，例如使用者的個性、興趣與目標。但它們彼此完全不知道對方的存在，也不會在執行期間互相通訊。

協調器負責確保寫入時不會互相踩腳：

<!-- source: sources/ai-agent-workflows/20261204/supplement/practical-ai-agents-code-exercise-main/multi-agent-systems/careerParallelMultiAgent.js#L223-L245 -->

```javascript
// --- PARALLEL ORCHESTRATOR: plain code, starts every agent at once, no LLM ---
// Promise.all starts all agents immediately and waits for the slowest one, so the
// total time is about that of ONE agent instead of the sum of all of them.
// If any agent throws, Promise.all rejects and the whole run fails. Use Promise.allSettled if you'd rather keep partial results.
async function runParallel(agents, state) {
  console.log(`\n========== Running in parallel: ${agents.map((a) => a.name).join(", ")} ==========\n`);
  const results = await Promise.all(agents.map((agent) => agent.run(state)));

  // Save results only AFTER all agents finish, each under its own key, so agents never overwrite each other.
  agents.forEach((agent, i) => (state[agent.outputKey] = results[i]));
  return state;
}

// --- THE SYSTEM: fan out (parallel), then gather (merger) --------------------
// Fixed order, decided by code: all parallel agents first, then the merger.
async function runCareerSystem(userInput) {
  const state = { userInput };
  await runParallel([interestMatcher, workStyleAnalyst, jobMarketAnalyst], state);

  console.log(`\n========== Running ${careerAdvisor.name} ==========\n`);
  state[careerAdvisor.outputKey] = await careerAdvisor.run(state);
  return state;
}
```

等所有平行 agent 執行完畢後，協調器才會把成果存進專屬欄位（例如 `state[agent.outputKey]`），完全避免彼此覆寫 context。

### 聚合步驟（Aggregator）的單點故障

所有平行 agent 結束後，系統會進入合併步驟（merge step）。這個步驟可以交給一個聚合 agent，也能用純程式碼進行多數決或資料拼接。

請注意，這個聚合節點本身是個**單點故障（single point of failure）**。

即使前面的平行運算大幅提升了前置結果的可靠度，但如果統整的聚合 agent 出現幻覺或漏看資訊，整套系統依然會給出錯誤答案。

因此，聚合階段若由 LLM 負責，務必選用推論能力最強的模型。如果邏輯允許，用純程式碼做比對與合併，是避開幻覺更保險的做法。

![第 3 段配圖](./sequential-and-parallel-assets/image-3.webp)

另外，隨著基礎模型推論能力提升，模型在同一個問題上的分歧已比早期少很多。

如果你實作平行投票時，發現 agent 幾乎每次都給出一模一樣的答案，就代表這套架構正在白燒 token。這時應當機立斷，退回更便宜的單一 agent 即可。

---

## 循序與平行的核心機制對照

這兩大多代理人架構的運作方式，可以用一張表清楚整理：

| 維度 | 循序架構（Sequential） | 平行架構（Parallelization） |
| :--- | :--- | :--- |
| **流程控制權（箭頭）** | 程式碼寫死線性順序，agent 無法決定下一棒。 | 程式碼同時觸發（fan-out），agent 無法決定順序。 |
| **Context 傳遞方式** | **只傳前一棒的交接摘要與原始輸入**。隔離前一步的思考軌跡與工具紀錄，讓 context 保持精準。 | **所有 agent 共享相同初始輸入**。各自在隔離環境執行，輸出寫入獨立欄位，最後送交聚合層。 |
| **延遲表現（Latency）** | 高，線性加總。 | 低，取決於耗時最長的那一個 agent。 |
| **呼叫成本（Cost）** | 最便宜，只消耗管線上必要的 token。 | 偏高，投票模式下會成倍增加。 |
| **可靠度風險** | 容易產生錯誤滾雪球（需靠關卡驗證攔截）。 | 聚合節點為單點故障，可能在統整時產生幻覺。 |

不論用哪一種，多代理人的本質都是職責劃分，讓專門的 agent 各自處理特定任務。

由純程式碼固定執行的管線，搭配嚴格的 context 隔離，能在享受自主能力的同時，維持系統的穩定與可預測性。
