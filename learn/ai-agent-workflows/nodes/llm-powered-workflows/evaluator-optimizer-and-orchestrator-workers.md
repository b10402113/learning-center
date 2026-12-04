# Evaluator-Optimizer 與 Orchestrator-Workers：固定評估迴圈與動態拆解任務的差別

設計 LLM 應用時，單次呼叫往往搞不定複雜需求，我們多半會把任務拆成多個步驟。

在常見架構中，最常拿來對照的是 **Evaluator-Optimizer（評估者—優化者）** 與 **Orchestrator-Workers（協調者—工作者）**。

這兩種模式都會呼叫多個模型，但「誰來決定下一步」的邏輯截然不同：一個走寫死的固定迴圈，另一個則把拆解步驟的權限交給模型。

## Evaluator-Optimizer：把「反思」內建在固定迴圈中

Agent 讓人覺得厲害，主因是它懂得自我反思（Reflection）。

很多人以為工作流很死板，沒辦法自我修正。Evaluator-Optimizer 打破了這個印象：它直接用程式碼把反思機制固化下來。

這個迴圈的邏輯很清楚：
1. 第一個 LLM 負責生出初步答案（Generator / Optimizer）。
2. 第二個 LLM 對照標準打分數，並給出具體回饋（Evaluator）。
3. 生成端拿到回饋後重新修改，反覆循環，直到評估通過或達到上限。

![第 1 段配圖](./evaluator-optimizer-and-orchestrator-workers-assets/image-1.webp)

這套模式的取捨很直接：**用更多的 API 呼叫次數，換取更穩、更好的產出**。

### 最適合的應用情境：標準明確且客觀

這套模式最適合用在評估標準清楚的場景。

反思要有用，必須對照具體、確定的依據，而不是放任模型漫無目的地挑自己毛病。

以科技職涯諮詢為例：
- 使用者想了解科技業職涯、相關學程與補助。
- **第一輪生成**：第一個 LLM 產出推薦草稿。
- **評估回饋**：評估模型檢視後回報：「內容太籠統，請補上具體學程名稱與預估費用。」
- **第二輪修正**：生成模型拿到建議，針對缺漏補上內容。
- 再次評估，過關後輸出完整方案。

在實作上，這個循環由外層程式碼嚴格掌控：

<!-- source: sources/ai-agent-workflows/20261204/supplement/practical-ai-agents-code-exercise-main/workflows/careerEvaluatorOptimizerWorkflow.js#L1-L155 -->

```javascript
// This is a WORKFLOW, not an agent:
//   - The loop structure is hard-coded by US (the developer): generate -> evaluate -> maybe revise.
//   - The LLM never picks tools and never decides whether the loop keeps going.
//     The evaluator only returns a verdict; plain CODE reads it and decides to
//     stop or retry, and CODE enforces the round limit.
...
async function runCareerWorkflow(likesAndDislikes) {
  let draft = null;
  let evaluation = null;

  for (let round = 1; round <= MAX_ROUNDS; round++) {
    // OPTIMIZE: write a draft (using the last feedback, if any).
    draft = await generate(likesAndDislikes, draft, evaluation?.feedback);
    console.log(`[Round ${round}] Draft:\n${draft}\n`);
...
    evaluation = await evaluate(likesAndDislikes, draft);
    console.log(`[Round ${round}] Verdict: ${evaluation.verdict}\nFeedback: ${evaluation.feedback}\n`);

    // DONE? Code decides, based on the verdict.
    if (passed(evaluation)) return { draft, rounds: round, approved: true };
  }

  // Ran out of rounds: return the best we have, but be honest that it never passed.
  return { draft, rounds: MAX_ROUNDS, approved: false };
```

### 為什麼這依然是工作流，而不是 Agent？

在這套架構裡，模型可能會調用工具，甚至兩個模型來回對話，外表看起來很像 Agent。

但兩者有一個根本差異：**整個流程圖，在程式執行前就由開發者完全畫好了。**

LLM 只在固定好的「格子」裡做判斷：
- 寫出內容。
- 判斷是否合格（Pass 或 Fail）。
- 決定傳給工具的參數。

模型**絕對沒辦法改變步驟本身**。它不能跳過檢查，也不能自己發明一個新步驟。

在工作流中，外層程式碼搭好了格子與走道，模型只是裡面的運算元件。

但在 Agent 裡，模型是邊跑邊替自己畫格子。它手握工具箱，根據上一步的結果，動態決定下一步呼叫誰。那張流程圖在執行前根本不存在。

![第 2 段配圖](./evaluator-optimizer-and-orchestrator-workers-assets/image-2.webp)

在 Evaluator-Optimizer 裡，模型看似在決定「要不要重跑」，但本質上只是在 Pass 與 Fail 兩條既有路線中做二選一。

在既有格子裡選路，跟自己開路完全是兩回事。

---

## Orchestrator-Workers：由模型動態決定子任務

並不是所有問題都能在事前把步驟寫死。當任務規模完全無法預測時，就該輪到 **Orchestrator-Workers** 出場了。

在這種架構下，有一個中央協調模型（Orchestrator）。它負責拆解使用者的需求，動態生出一連串子任務（Subtasks），分派給底下的工作模型（Workers）去跑，最後再把成果彙整回傳。

![第 3 段配圖](./evaluator-optimizer-and-orchestrator-workers-assets/image-3.webp)

這跟提示詞鏈不同。提示詞鏈的每個關卡是寫死的；而 Orchestrator-Workers 的子任務數量與內容，是協調模型當場算出來的。

這也是為什麼大家常說，它是**工作流與 Agent 之間的過渡邊界**。

### 最適合的應用情境：無法預測步驟規模的任務

寫程式與修程式碼就是最典型的例子。

使用者的需求可能只是「幫我在這行加個 if 判斷」，也可能龐大到「重構整個認證模組，改動 13 個檔案與上千行 code」。

開發者不可能事前寫好一張涵蓋所有可能性的固定流程圖。

![第 4 段配圖](./evaluator-optimizer-and-orchestrator-workers-assets/image-4.webp)

在同樣的職涯諮詢情境下，若改用 Orchestrator-Workers 運作：
1. 使用者輸入個人特質與目標。
2. **協調模型拆解需求**：判斷需要哪些資料，動態派給「職涯路徑 Worker」。
3. 職涯結果回來後，協調模型發現還缺學習管道，再動態發起「學校學程 Worker」。
4. 接著協調模型判斷還缺預算規劃，又指派一個「學費補助 Worker」。
5. 所有子任務收工後，協調模型打包整合成一份個人化報告。

雖然拆解任務的工作交給了模型，但外層程式碼依然可以加上「安全閘門（Gate）」，限制子任務的數量上限，避免模型失控把帳單刷爆：

<!-- source: sources/ai-agent-workflows/20261204/supplement/practical-ai-agents-code-exercise-main/workflows/careerOrchestratorWorkersWorkflow.js#L1-L177 -->

```javascript
const ORCHESTRATOR_PROMPT = `You are the lead career planner. Read the user's message and break the job into
2-${MAX_SUBTASKS} independent subtasks that, together, give them a complete career plan.
Choose subtasks that fit THIS user. A first-time job seeker and someone changing careers need different things.
Respond ONLY with JSON: {"subtasks": [{"type": "short_snake_case_name", "instruction": "what the worker must do"}]}`;
...
// --- STEP 1: ORCHESTRATOR LLM plans the subtasks -----------------------------
// The code never says "do a roadmap, then do an outlook". The LLM decides this at runtime.
async function plan(userInput) {
  const raw = await callLLM(ORCHESTRATOR_PROMPT, userInput);
  return JSON.parse(raw).subtasks; // -> [{ type, instruction }, ...]
}

// --- GATE: plain code (NOT an LLM) checks the plan before spending money -----
// The orchestrator's plan controls how many LLM calls we make, so we validate it.
// Drop malformed subtasks and cap the count instead of trusting the LLM blindly.
function gate(subtasks) {
  const valid = (Array.isArray(subtasks) ? subtasks : [])
    .filter((s) => s?.type?.trim() && s?.instruction?.trim())
    .slice(0, MAX_SUBTASKS);
  if (valid.length === 0) throw new Error("Orchestrator returned no usable subtasks. Stopping workflow.");
  return valid;
}
```

---

## 核心差異總結

兩者最根本的差別，就在於**誰有權決定步驟**：

| 特性 | Evaluator-Optimizer | Orchestrator-Workers |
| :--- | :--- | :--- |
| **結構決定者** | 開發者預先用程式碼固定 | 中央協調模型在執行時動態決定 |
| **模型角色** | 在固定迴圈中分別負責生成與檢查 | 像主管一樣拆解任務，再由員工分頭執行 |
| **分支機制** | 只能在寫好的分支（如合格／重試）中切換 | 模型自主規劃需要跑哪些子任務 |
| **適用場景** | 標準明確、需要反覆打磨品質的任務 | 複雜度浮動大、事前無法確定步驟數量的情境 |
| **架構定位** | 標準工作流（內建反思機制） | 介於工作流與 Agent 之間的邊界設計 |

只要分清楚結構是程式碼寫死，還是模型現場規劃，就能替系統選出最適合的架構。
