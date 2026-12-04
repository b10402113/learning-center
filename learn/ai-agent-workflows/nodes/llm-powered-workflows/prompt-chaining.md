# Prompt Chaining：把大任務拆成鏈式呼叫，用 Gate 與小模型換取準確度

很多人剛開始接觸 LLM 時，習慣寫一個超大提示詞。我們把所有需求塞進去，希望模型一次搞定。

但只要任務稍微複雜一點，模型就很容易顧此失彼，產出的品質也跟著飄移。

這時候，最管用的基礎招式就是「Prompt Chaining」（提示詞鏈）。

## 什麼是 Prompt Chaining？

Prompt Chaining 的想法非常簡單：把大任務拆成固定順序的步驟。

前一步 LLM 吐出來的結果，直接當成下一步的輸入。

這裡必須講白一句：**這是一個工作流（Workflow），不是代理（Agent）。**

在提示詞鏈裡，LLM 沒有決定下一步去哪裡的自主權。它不能自己挑工具，也不能自己決定要不要重跑。

每個節點只專心做一件事。整個流程的先後順序，完全由我們寫的程式碼掌控。

舉個「職涯顧問」的例子。使用者輸入個性、興趣與目標後，流程可以拆成三步：

![第 1 段配圖](./prompt-chaining-assets/image-1.webp)

1. **職涯適配**：提示詞扮演顧問，挑出最推薦的方向。
2. **培訓路徑**：拿著上一步挑出的職業，規畫具體的學習管道，看是要讀大學還是去訓練營。
3. **資金方案**：接收上一步的路徑，找出能搭配的獎學金、就學貸款或補助方案。

最後，系統把這三步的成果打包，整合成一份完整的建議回覆給使用者。

## 為什麼要鏈式呼叫？用延遲換取準確度

把這三件事寫在同一個提示詞裡，模型理論上也看懂。但真實世界的選項太多了。

如果一股腦全丟過去，模型在複雜推論中很容易分心或胡言亂語。

把任務拆開，能帶來兩個具體好處：

1. **準確度變高、結構穩定**：模型一次只解一個維度的問題，不容易產生幻覺。
2. **能換用更小、更便宜的模型**：單一步驟的負擔變輕，不必每步都呼叫最貴的旗艦模型。

這種做法唯一的代價，就是**延遲（Latency）**。

因為第二步得等第一步的結果，第三步又要等第二步，時間自然是線性疊加的。

![第 2 段配圖](./prompt-chaining-assets/image-2.webp)

這很像工程師在查線上 bug。你得先調出第一批數據看懂情況，才能決定下一份 log 要抓哪裡，根本不可能跳步並行。

如果你的應用需要幾毫秒內的極速反應，這招可能不適合。但如果你想用時間換取穩定與品質，提示詞鏈就是首選。

## 用 Plain Code Gate 設下關卡，防堵錯誤蔓延

Anthropic 在《Building effective agents》裡提出過提示詞鏈的關鍵概念：在每一步之間加入純程式碼的檢查關卡（Plain Code Gate）。

Gate 的目的很純粹：**為錯誤設下邊界，並保護你的荷包。**

![第 3 段配圖](./prompt-chaining-assets/image-3.webp)

Gate 不需要用 LLM 來跑，寫幾行普通程式碼就好。我們通常會把它擺在幾個地方：

* **起點的空值檢查**：使用者沒輸入內容，立刻擋下來，不要平白浪費 API 費用。
* **步驟之間的格式檢驗**：進入下一個 LLM 之前，檢查上一步的產出對不對。如果格式爛掉或沒回答，立刻拋出錯誤中斷，免得錯誤像滾雪球一樣滾到下一關。

為了讓 Gate 好做事，第一步通常會要求 LLM 輸出嚴格的 JSON 格式。

這樣一來，關卡就能直接解析 JSON，不用瞎猜內容。就算模型偶爾多講了客套話，程式碼也能順手把外層雜訊修整掉。

下面是一個簡化成兩步驟的實作範例：

<!-- source: sources/ai-agent-workflows/20261204/supplement/practical-ai-agents-code-exercise-main/workflows/careerPromptChainWorkflow.js#L1-L104 -->

```javascript
// This is a WORKFLOW, not an agent:
//   - The steps and their order are hard-coded by US (the developer).
//   - The LLM never decides what to do next, never picks tools, never loops.
//   - Each LLM call does ONE small job, and its output is passed as the input
//     to the next LLM call. That's what "prompt chaining" means.
...
// --- GATE: plain code (NOT an LLM) checks step 1 before continuing -----------
// Prompt chains often include "gates": cheap code checks that stop the chain
// early if an intermediate output is bad, instead of passing junk forward.
function gate(step1Output) {
  if (!step1Output?.career?.trim()) throw new Error("Step 1 did not return a career. Stopping chain.");
  return step1Output;
}

// --- STEP 2: LLM explains how to get to that career --------------------------
// Note the input here is the OUTPUT of step 1. This is the "chain".
async function buildRoadmap({ career, reason }) {
  return callLLM(ROADMAP_PROMPT, `Career: ${career}\nWhy it fits the user: ${reason}`);
}

// --- THE WORKFLOW: fixed order, decided by code, not by the LLM ---------------
async function runCareerWorkflow(likesAndDislikes) {
  const careerChoice = gate(await chooseCareer(likesAndDislikes)); // Step 1 + gate
  const roadmap = await buildRoadmap(careerChoice);                // Step 2
```

LLM 很擅長從使用者的閒聊中抓出關鍵喜好，但抓完之後，要靠 Gate 確保資料規格乾淨，再餵給下一個提示詞。

## 步驟獨立：各步驟可自由選用不同模型

在提示詞鏈裡，每個節點都不必綁死在同一個模型上。

每個步驟都能有自己的系統提示詞，甚至掛載不同等級的模型：

![第 4 段配圖](./prompt-chaining-assets/image-4.webp)

* **第一步（職涯推薦）**：分析基本興趣不需要外掛工具，模型的先備知識就夠了，用便宜的小模型就能做好。
* **第二步（進修路徑與工具呼叫）**：這步可能要查最新的開課資訊與錄取條件，需要搜尋功能，這時再換上支援 Tool Calling 的大型模型即可。

實作這類工作流時，也不一定要用龐大的框架。直接用熟悉的 JavaScript 或 Python 把流程寫清楚，程式碼反而乾淨透明，維護起來也最輕鬆。
