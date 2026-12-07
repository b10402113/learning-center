# Plan-and-Execute 的運作取捨：何時該從一次規劃切換到 ReAct？

在建構單一代理人（single-agent）系統時，ReAct 不是唯一的選擇。

另一種更直覺、更單純的做法，叫做「先規劃後執行」（Plan-and-Execute）。

它的核心邏輯非常直接：代理人一開始先把所有步驟規畫好，接著照著清單一條一條做到底。

這種「一次規劃、依序執行」的模式能省下不少成本，但代價就是缺乏應變彈性。

搞懂它的局限，你才知道什麼時候該用它，什麼時候該換成具備動態調整能力的 ReAct。

## 成本更低，但失去動態調整的彈性

Plan-and-Execute 最明顯的優點，就是呼叫模型的次數比較少。

它不需要每走一步就呼叫一次規劃模型，迴圈輪數少，也不會隨便推翻計畫。

在同等條件下，整體的 token 消耗與執行成本通常比 ReAct 便宜許多。

![第 1 段配圖](./plan-and-execute-assets/image-1.webp)

但天下沒有白吃的午餐，這套架構最大的罩門就是缺乏適應力。

在 Plan-and-Execute 中，模型在最一開始就把整份計畫寫死了。

進入執行階段後，它只會「思考並行動（think and act）」。

它拿到工具的結果後，不會觀察現況、更不會去微調計畫（observe and adjust the plan）。

它只會頭也不回地，繼續執行當初定好的下一步。

這表示只有在任務步驟非常明確、完全能預先拆解時，這套架構才玩得轉。

## 既然能預先拆解，為什麼不用工作流？

你可能會好奇：如果任務早就知道該怎麼拆，為什麼不乾脆用寫死邏輯的 LLM 工作流就好？

在實際系統裡，Plan-and-Execute 規劃出來的步驟可能非常龐大，需要代理人自主跑上一段時間。

相較之下，工作流則是把控制權抓得死死的。

正因如此，Plan-and-Execute 在現在的單代理架構裡不算最主流的選擇。

但只要任務在一開始就能乾淨俐落地拆解，它依然是個又快又省錢的方案。

## 職涯諮詢代理人的執行流程

以職涯諮詢代理人為例，使用者提出了這樣的需求：

> 「我很有創意，而且喜歡幫助他人。有哪些適合我的職涯路線？有哪些課程或培訓能幫我達成目標？我又該如何支付這筆費用？」

如果採用 Plan-and-Execute 架構，代理人在一開始就會列出完整清單。

這正是它與 ReAct 最大的不同：計畫在最前面只產生一次。

![第 2 段配圖](./plan-and-execute-assets/image-2.webp)

代理人規劃出的執行清單如下：

1. **執行步驟一**：呼叫工具，找出符合使用者特質的職業路線。
2. **執行步驟二**：呼叫工具，針對這些職業搜尋對應的訓練營、大學或相關課程。
3. **執行步驟三**：呼叫工具，查詢對應的獎學金、補助金或貸款方案。
4. **輸出最終回覆**：統整出推薦的職業、培訓管道與資金方案。

為什麼會乖乖照這個順序執行？

因為計畫一開始就是這樣訂的。

整個過程中，系統沒有任何煞車機制去說：「等等，第一步查出來的東西怪怪的，我們改一下計畫吧。」

它規劃了，就只管硬著頭皮執行到底，然後輸出結果。

在程式碼層次，這個流程就是先跑一次規劃函式，接著用迴圈依序執行步驟，中途不會再找 planner 商量：

<!-- source: sources/ai-agent-workflows/20261204/supplement/practical-ai-agents-code-exercise-main/single-agents/careerPlanAndExecuteAgent.js#L181-L198 -->

```javascript
// --- THE AGENT: the LLM writes the plan up front, then it runs to the end ----
async function runCareerAgent(userInput) {
  const pastSteps = []; // The agent's memory: every finished step and its result.

  // PLAN: think through the whole task first. This happens ONCE.
  const plan = await makePlan(userInput);
  console.log(`--- Plan ---\n${plan.map((s, i) => `${i + 1}. ${s}`).join("\n")}\n`);

  // EXECUTE: work through the plan in order, with no planner call between steps.
  for (const step of plan) {
    const result = await executeStep(userInput, step, pastSteps);
    pastSteps.push({ step, result });
    console.log(`[Executed] ${step}\n  Result: ${result}\n`);
  }

  // RESPOND: no replanning. Just turn the results into the Final Answer.
  return respond(userInput, pastSteps);
}
```

## 關鍵判斷標準：何時必須切換到 ReAct？

ReAct 系統與 Plan-and-Execute 系統最關鍵的差別，就在於「發現走錯路時能不能自己回頭修正」。

![第 3 段配圖](./plan-and-execute-assets/image-3.webp)

在挑選架構時，你可以問自己兩個問題：
1. 執行過程中，是否可能查到出乎意料、需要臨時轉彎的新資訊？
2. 中間步驟拿到的答案有沒有可能是錯的、需要重試？

只要你對執行結果有疑慮，你就需要 ReAct 系統。

反過來說，如果流程非常乾淨、幾乎不會有意外，就可以放心採用 Plan-and-Execute。

寫程式的任務就是個很清楚的對照：

* **改用 ReAct 的情境**：如果要建立一個能幫整個專案重構程式碼的代理人，絕對要用 ReAct。因為寫程式很少一次過關，過程中一定要邊改、邊看編譯報錯與測試結果，再隨時調整作法。
* **適用 Plan-and-Execute 的情境**：如果任務只是把某個物件裡的幾個欄位名稱換掉，這種步驟在一開始就能拆得清清楚楚，一路跑完也不會出什麼大事。

只要任務單純、步驟不需要隨機應變，而且 LLM 能一次把步驟推導清楚，Plan-and-Execute 就是個省錢又好用的選擇。

而且因為它的路徑是固定的線性步驟，測試起來也比千變萬化的 ReAct 容易得多。

但只要任務隨時可能因為中間的結果而轉彎，就請交給能隨機應變的 ReAct。
