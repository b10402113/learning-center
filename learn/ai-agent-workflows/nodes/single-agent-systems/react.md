# 拆解 ReAct 代理架構：讓模型自主思考、呼叫工具與決定何時結束

如果你寫過以大型語言模型（LLM）為核心的工作流（Workflow），一定很習慣用程式碼定死每一步。

第一步解析需求，第二步打 API 查資料，第三步整理回覆。

這種流程就像火車鐵軌，模型的任務只是在指定的格子裡填空。

但「代理（Agent）」的玩法完全不同。

在單代理系統中，最具代表性的模式就是 ReAct。

這裡的 ReAct 代表推理與行動（Reasoning and Acting），不是前端那個寫網頁的框架。

它最早出現在 2022 年的研究論文裡。

它把「思維鏈（Chain of Thought）」與「環境行動（Acting）」綁在一起。

直到今天，它依然是許多單代理系統的底層骨幹。

## Thought → Action → Observation 迴圈的核心運作

ReAct 的精神很單純：讓模型邊想邊做，看見結果後再想下一步。

![第 1 段配圖](./react-assets/image-1.webp)

整個迴圈主要由三個動作組成：

1. **Thought（思考 / 推理）**：模型根據目前的狀況與歷史紀錄，在心裡推敲，決定下一步要做什麼。
2. **Action（行動 / 呼叫工具）**：模型發出具體的動作指令，例如指定工具名稱並傳入參數。
3. **Observation（觀察 / 接收回饋）**：背後的程式碼去執行工具，再把執行結果（不管是資料還是報錯）當作觀察回傳給模型。

舉個日常例子。使用者問：

「我很有創意、喜歡幫人，適合什麼工作？有哪些訓練課程？我又該怎麼申請經費？」

在 ReAct 架構下，代理會這樣跑：
- **Thought**：我應該先摸清使用者的特質，找出適合推薦的職業。
- **Action**：呼叫職涯搜尋工具 `searchCareers`，傳入「創意、助人」。
- **Observation**：程式執行工具，回傳 UX 設計師、教師、心理諮商師。
- **Thought**：有了職業選項，接下來該查對應的課程，最後再查經費補助。
- **Action**：呼叫課程搜尋工具，查詢相關課程。

這個過程會一直重複，直到代理蒐集完足夠資訊，整理出答案為止。

## 工作流與代理的本質差異：自主權由誰掌控？

ReAct 系統與一般的 LLM 工作流（例如 Prompt Chain）有著根本差異。

在傳統工作流裡，先後順序與工具呼叫都是工程師寫死的。

第一步挑職業，第二步挑課程，絕對不會脫軌。

![第 2 段配圖](./react-assets/image-2.webp)

但在 ReAct 單代理系統中，我們只給工具箱與目標，剩下的全交給模型自己決定：
- **模型決定呼叫哪個工具**：看它當下最缺什麼資料。
- **模型決定傳什麼參數**：由它自己從前後文抽取出關鍵字。
- **模型決定要繞幾次迴圈**：查一次不夠，它可以自主查第二次；如果工具出錯，它能把錯誤當作 Observation 讀進去，在下一次 Thought 檢討修正。
- **模型決定何時收工**：當它覺得資訊齊全了，就會輸出特殊的結束標記（例如 `Final Answer`），通知系統結束對話。

在這個過程中，背後的程式碼只負責當迴圈引擎。

它負責執行工具，把輸出接在對話紀錄後方，再整包餵回給模型。

整個系統只有一個 LLM、一份紀錄、一個迴圈，沒有多餘的管理者在旁邊指手畫腳。

## 程式碼如何實現 ReAct 迴圈

大型語言模型本身是沒有狀態的（Stateless）。

它根本記不住自己剛剛做過什麼。

為了讓它知道先後順序，我們必須把使用者的問題、模型的每次 Thought、Action，以及程式回傳的 Observation，全部拼成一份完整的「對話紀錄（Transcript）」。

這份紀錄就是代理的短期記憶。

在實際程式碼中，迴圈通常長這樣：

<!-- source: sources/ai-agent-workflows/20261204/supplement/practical-ai-agents-code-exercise-main/single-agents/careerReActAgent.js#L115-L134 -->

```javascript
  for (let loop = 1; loop <= MAX_LOOPS; loop++) {
    // REASON: the LLM looks at everything so far and writes its next Thought + Action.
    const llmOutput = await callLLM(messages);
    messages.push({ role: "assistant", content: llmOutput });
    console.log(`--- Loop ${loop} ---\n${llmOutput}`);

    // DONE? If the LLM wrote a Final Answer, the agent has decided to stop.
    const finalAnswer = llmOutput.match(/Final Answer:\s*([\s\S]*)/);
    if (finalAnswer) return finalAnswer[1].trim();
...
    // ACT: read which tool the LLM chose, run it, and record the result.
    const action = llmOutput.match(/Action:\s*(.+)\s*Action Input:\s*(.+)/);
    const tool = action && tools[action[1].trim()];
    const observation = tool
      ? await tool.run(action[2].trim())
      : "Invalid action. Use one of the listed tools with the exact format."; // Lets the LLM fix its own mistake.

    // OBSERVE: feed the tool result back so the LLM can reason about it next loop.
    messages.push({ role: "user", content: `Observation: ${observation}` });
    console.log(`Observation: ${observation}\n`);
```

每進入新的一輪，LLM 就會把整份紀錄重新看過一遍。

它看著過去的軌跡重新推敲，接著決定輸出下一組 Thought 與 Action，或是輸出 `Final Answer` 結束對話。

這也帶來了不可忽視的成本問題。

隨著迴圈次數增加，紀錄會急遽膨脹。

每次送給模型的 Prompt 也會越來越大包，上下文視窗很容易被快速吃光。

## 如何教會模型使用 ReAct 並確保安全停止？

LLM 輸出本質上只是純文字，它生來並不懂什麼叫「代理」。

它能乖乖照著格式輸出 Thought 與 Action，全是靠系統提示詞（System Prompt）教出來的。

我們必須在提示詞裡講清楚：

「請用交錯的 Thought、Action 與 Observation 來解題；一次只輸出一組 Thought 與 Action，接著停下來等待 Observation。」

為了讓輸出更穩，通常還會附上一到兩個完整的範例（Few-shot prompting）。

有了範例對照，模型就能很準確地照貓畫虎。

最後，既然代理擁有自主決策權，要怎麼防止它鬼打牆、陷入無限迴圈？

答案就是「雙重停止條件」：
1. **模型主動停止**：當任務完成，模型主動輸出約定好的 `Final Answer`，程式抓到標記就跳出迴圈。
2. **硬性上限保底**：程式碼必須寫死最大迭代次數（例如 `MAX_LOOPS`）。一旦超標就強制中斷，避免 token 燒光與荷包失血。

![第 3 段配圖](./react-assets/image-3.webp)

透過這套機制，ReAct 打破了死板的工作流程。

讓單一模型在「思考、行動、觀察」之間不斷嘗試，靈活搞定未知步驟的複雜問題。
