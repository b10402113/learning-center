# 評估者與優化者架構：打造能自我修正且不卡死的回饋迴圈

讓大型語言模型處理複雜任務時，單次生成往往很難一步到位。回答可能漏掉關鍵細節，甚至出現邏輯漏洞。

要讓產出品質更穩定，常見的做法是建立回饋迴圈：由一個 agent 負責產出，另一個 agent 負責挑毛病並給建議。

這種模式叫做「評估者與優化者」（Evaluator-Optimizer）。在不同研究裡，它也常被稱為反思（Reflection）、自我精煉（Self-Refine）或批判者（Critic）。

## 評估者與優化者的運作機制

在一般 workflow 裡，我們可能只是連續呼叫兩次模型；但在 multi-agent 系統中，生成與評估被拆成兩個完全獨立的 agent。

負責動手產出的是優化者（Optimizer，也就是生成者 Generator），負責把關審查的是評估者（Evaluator）。兩者擁有各自的推論邏輯與工具，我們的工作就是把它們串成一個迴圈：

1. 優化者根據目前的任務說明與 context 產出解決方案。
2. 評估者審查這個方案，給出具體的修改意見。
3. 評估者如果滿意，迴圈結束；如果不滿意，就把批評連同上一輪的執行軌跡送回給優化者。
4. 優化者吸收回饋並修改內容，重複上述流程。

這種機制讓 agent 能在過程中不斷吸收意見自我修正，產出的品質通常遠高於單次生成。

![第 1 段配圖](./evaluator-optimizer-assets/image-1.webp)

## 為什麼必須設定停止條件？

在這種架構裡，停止條件（stop condition）不是選配的安全措施，而是系統活下去的底線。

因為這是所有 agent 設計模式中，最容易鬼打牆陷入無限迴圈（infinite loop）的一種。評估者可能老是在挑細微毛病，優化者改完又引發新的問題，兩邊永遠沒完沒了。

迴圈每跑一輪，模型呼叫次數就加倍。反思越多次品質可能越好，但 token 費用也會直線上升。

為了防止系統在背景瘋狂燒錢，你必須加上強制退出的安全網：

- **最大迭代次數上限（Max Iteration Cap）**：限制迴圈最多只能跑幾輪（例如三輪或五輪）。
- **逾時機制（Timeout）**：限制任務的總執行時間，時間一到就立刻中斷並交出當前版本。

實務上，控制迴圈的邏輯絕對不要交給 LLM 自己決定，交給純程式碼搭配明確規則才穩妥。

<!-- source: sources/ai-agent-workflows/20261204/supplement/practical-ai-agents-code-exercise-main/multi-agent-systems/careerEvaluatorOptimizerMultiAgent.js#L223-L247 -->

```javascript
// --- GATE: plain code (NOT an LLM) reads the reviewer's verdict --------------
// Only a verdict that starts with exactly "PASS" ends the loop early. Anything else, including
// a malformed answer, counts as "not good enough" instead of silently accepting a bad draft.
function passed(review) {
  return /^PASS\b/.test(review.trim());
}

// --- EVALUATOR-OPTIMIZER ORCHESTRATOR: plain code, a bounded loop, no LLM ----
// Runs the writer, then the reviewer, and repeats until the reviewer passes the draft
// or MAX_ROUNDS is reached.
async function runEvaluatorOptimizer(writer, reviewer, state) {
  for (let round = 1; round <= MAX_ROUNDS; round++) {
    console.log(`\n========== Round ${round}: ${writer.name} ==========\n`);
    state[writer.outputKey] = await writer.run(state);
...
    state[reviewer.outputKey] = await reviewer.run(state);

    // DONE? Code decides, based on the verdict.
    if (passed(state[reviewer.outputKey])) return { state, rounds: round, approved: true };
  }

  // Ran out of rounds: return the latest draft, but be honest that it never passed.
  return { state, rounds: MAX_ROUNDS, approved: false };
}
```

上面的實作展示了這一點：判定是否過關是用一般 regex 檢查結果是否以 `PASS` 開頭，迴圈次數也由 `MAX_ROUNDS` 寫死把關。即使評估者的輸出格式亂掉，系統也會視為未通過，並在次數用完時如實回報，絕不讓 agent 自己無限重試。

## 外部訊號：比花俏 Prompt 更可靠的評判標準

為什麼有些回饋迴圈改得很好，有些卻越改越偏？關鍵在於評估依據是「主觀感覺」還是「外部訊號」（External Signal）。

想想我們常用的寫程式 agent（coding agent），它的運作非常直覺：
1. 寫出程式碼。
2. 跑單元測試。
3. 測試失敗。
4. 讀取錯誤訊息。
5. 根據報錯修正程式碼。
6. 重新跑測試，直到全部過關。

寫程式 agent 之所以能精準修正，是因為它不是空泛地問自己「這段 code 寫得好不好？」，而是依賴測試環境回傳的客觀錯誤。這種確定性、看得見的外部訊號，才是打造可靠 agent 最穩固的基石。

![第 2 段配圖](./evaluator-optimizer-assets/image-2.webp)

如果只靠模型對著草稿發揮想像力，可靠度遠不如有外部回饋的系統。設計評估者時，不要花老半天寫華麗的批評提示詞，盡可能幫它找到具體、客觀的驗證標準才是重點。

## 案例解析：科技業職涯規劃諮詢

來看一個具體例子。假設使用者詢問：「我想轉職軟體業，想知道相關職涯路徑、培訓計畫與政府補助。」

第一輪運作開始：
- **生成者**產出初步草案，列了三種職涯路徑與相關課程。
- **評估者**看完給出意見：「部分選項太籠統，請加入具體的培訓專案，並附上預估費用。」

這項回饋連同上一輪的紀錄被送回給生成者。生成者知道缺了具體方案和費用，於是呼叫工具補齊資訊，重新產出第二版。

評估者再次審查，發現費用與計畫都補齊了，確認過關；或者此時已經達到了輪數上限。最後系統整理出完整回答交給使用者。

## 架構權衡與上下文壓縮

採用評估者與優化者架構時，各項指標的取捨很明顯：

- **可靠性（極強）**：安排專門角色反覆檢查，能大幅減少粗心錯誤。比起讓生成者自產自銷、盲目交件，品質穩定很多。
- **成本（極高）**：每跑一輪都在呼叫多個 agent，沒設好停止條件很容易無限空轉。
- **Context（表現較差）**：這是該模式最大的瓶頸。每一輪都得把前一輪的草稿、歷程與批評意見塞進 prompt，context 會急速膨脹。

當 context 被塞爆時，該怎麼做壓縮（compaction）？常見的做法有兩種：

![第 3 段配圖](./evaluator-optimizer-assets/image-3.webp)

第一種是**用另一個 LLM 做摘要**。你可以呼叫獨立模型把前幾輪的嘗試與批評整理成精簡摘要，並在 prompt 裡規定哪些資訊必須保留、哪些瑣碎步驟可以直接刪掉。這樣不需要維護額外的外部連線，架構更單純。

第二種是**把歷程存進外部快取（cache）**。不想每輪都帶著冗長歷史重新計算的話，可以把詳細內容暫存起來，需要查特定細節時再去調取。

善用外部訊號當評判標準、用停止條件把迴圈鎖好，再做好 context 壓縮，這套架構就能在成本受控的前提下，為系統帶來穩定的自動除錯能力。
