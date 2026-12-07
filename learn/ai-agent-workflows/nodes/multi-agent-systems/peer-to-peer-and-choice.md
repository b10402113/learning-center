# 誰畫箭頭？從 Peer-to-Peer 的除錯困境談多代理人架構選擇

設計 multi-agent 系統時，最直覺的想法往往是：「既然每個 agent 各有所長，不如讓牠們像專家團隊一樣自由討論，需要誰就找誰。」

這種讓 agent 平起平坐、互相呼叫的設計，稱為點對點（Peer-to-Peer，也常被叫做 any-to-any、網狀 mesh 或去中心化架構）。表面上它彈性極高，但在實際工程中，它通常是除錯最痛苦、最難控制的架構。

要搞懂它為什麼容易失控，以及面對具體需求該怎麼挑架構，關鍵只在一個核心問題：「系統在跑的時候，到底是誰在畫控制流程的箭頭？」

---

## 代理人的「會議室討論」：Peer-to-Peer 的運作方式

Peer-to-Peer 和主管模式（Supervisor）正好相反。主管架構由一個中央協調者掌控全域並派工，而 Peer-to-Peer 完全沒有中央指揮官。

在這種架構下：
- 所有 agent 地位平等。
- 每個 agent 都必須知道其他成員的存在、專長與責任。
- Agent 之間直接互丟資訊，直到滿足停止條件為止。

這種架構在傳統 workflow 裡找不到對應的寫法。傳統程式碼講究確定性，但 Peer-to-Peer 充滿了隨機性——由 agent 自己決定何時開口、跟誰講話、下一步交給誰。真要用傳統程式寫，大概只能用 `Math.random()` 隨機叫下一個函式。

這就像把一群工程師關進會議室討論：每個人都有自己的專業，誰隨時能發言，也能隨時 cue 別人接話。說穿了，這就是 agent 版本的「對話分流（conversation triage）」。

![第 1 段配圖](./peer-to-peer-and-choice-assets/image-1.webp)

以轉職諮詢為例，使用者問：「我想轉職科技業，想聊聊方向、進修課程和補助資金。」

系統裡有四個 agent：職涯（career）、進修（education）、補助（funding），以及掌握市場趨勢的 trend agent。在這個網路裡，任何 agent 都能向其他人發起交接，最後由整個網路產出結論。

在程式實作上，agent 通常靠共享對話紀錄與交接機制（handoff）來運作：

<!-- source: sources/ai-agent-workflows/20261204/supplement/practical-ai-agents-code-exercise-main/multi-agent-systems/careerPeerToPeerMultiAgent.js#L235-L255 -->

```javascript
async function runSwarm(agents, defaultAgent, userInput) {
  const byName = Object.fromEntries(agents.map((agent) => [agent.name, agent]));
  const history = [{ role: "user", content: userInput }]; // ONE history, shared by every agent.
  let active = defaultAgent;
  const path = [active.name]; // For the final printout only.

  for (let stepNumber = 1; stepNumber <= MAX_STEPS; stepNumber++) {
    const result = await active.step(history);

    // DONE? The active agent wrote the Final Answer.
    if (result.type === "final") return { answer: result.answer, answeredBy: active.name, path };

    // HANDOFF: the agent chose a peer, so that peer becomes the active agent.
    if (result.type === "handoff") {
      console.log(`---------- Handoff: ${active.name} -> ${result.to} ----------\n`);
      active = byName[result.to];
      path.push(active.name);
    }
  }
  throw new Error(`Swarm did not finish within ${MAX_STEPS} steps.`);
}
```

Agent 執行時如果覺得自己還給不出最終答案，就會發出 `handoff` 指定下一個 agent 接手；直到某個 agent 認為資訊齊全了，才輸出最終結果。

---

## 為什麼 Peer-to-Peer 最難除錯？

這種架構沒有單一聚合節點，避開了中央節點壞掉就全盤皆輸的單點失效風險，也很適合步驟完全未知、沒有階層關係的探索任務。但它在工程維護上的代價極大。

### 1. 上下文成本隨關係數量暴增
在主管架構中，加一個新 agent 只要主管認識它就好；但在 Peer-to-Peer 系統中，每加一個人，既有的 $N$ 個 agent 都得認識新成員並學會跟它溝通。

系統負擔不是線性增加，而是隨著「關係數量」暴增，每個 agent 的 prompt 與 context 負擔都會直線上升。

### 2. 協調失敗與多輪循環費用
當一堆 agent 同時嘗試跟彼此講話時，交接失敗（coordination failure）的機率非常高。加上 agent 之間常常來回丟球好幾輪，token 消耗量與成本會居高不下。

### 3. 我們放棄了所有的箭頭
這正是 Peer-to-Peer 最難除錯的根本原因：**工程師在設計時，完全放棄了控制流程的箭頭**。

系統跑起來時，是模型在執行期自己畫箭頭——A 找了 B，B 又呼叫 C，C 突然決定回頭找 A。

在系統啟動前，你根本無法預測它的執行軌跡。當最後答案出錯時，你很難查清到底是誰先開始胡說八道，又是在哪一次交接把錯誤擴大的。

![第 2 段配圖](./peer-to-peer-and-choice-assets/image-2.webp)

AI 團隊 Cognition 曾在 2025 年寫過一篇《Don't Build Multi-Agents》；大約十個月後，他們發了追蹤文章承認某些 multi-agent 很有效，但依然強調：讓 agent 自由互叫的任意網路（arbitrary networks），實務上大多只是噱頭，在正式環境中極難穩定落地。

如果要用這種架構，務必把它當成最後手段。各個 agent 的 prompt 必須把分工定義得極度精準，盡可能把失控的風險壓到最低。

---

## 多代理人系統的共通工程陷阱

評估要不要導入 multi-agent 架構時，請先想清楚這些現實問題：

### Context 管理是雙面刃
Multi-agent 讓我們能把大任務拆給小模型處理，各節點各自推理檢索、產出簡短結論，能避免單一大型 agent 塞滿 context 而失焦。但相對地，工程師必須維護與追蹤多個 agent 的 context 狀態。

### 「無人驗證」是系統崩潰的主因
Agent 預設會完全相信上一手交過來的資料。如果架構裡沒有刻意安排審查員、批判者或第二意見機制，前面的 agent 一旦給出幻覺，後面的 agent 就會踩著錯誤繼續推論。

### 除錯必須回溯軌跡
當系統最後輸出荒謬的答案時，犯錯的通常不是產出答案的那位，而是兩三步前某個 agent 查資料或推論時出現偏差，順流而下誤導了後面的人。在動態通訊的架構下，追查這類問題非常浪費時間。

### 業務性質決定架構走向
Cognition 主張「別做 multi-agent」，而 Anthropic 不久後卻發表案例說 multi-agent 在正式環境跑得很好。兩邊都沒說謊，差別只在業務型態：

Anthropic 當時做的是開放性研究（research），而 Cognition 面對的是要求極高精準度、低容錯的寫程式任務（coding）。

如果你做的是醫療、金融這種直接影響生命或財產的領域，絕對不要用隨機性極高的架構。

若真要用 multi-agent，請選帶有投票聚合（voting）機制的平行架構，靠多次執行和多數決來換取確定性；同時把 temperature 與 top P 調低，盡量壓制模型亂猜的隨機性。

---

## 用「誰畫箭頭」挑選架構

在實際開發中，multi-agent 很少單獨存在。你可能會在評估-優化迴圈裡包一個協調者，或在節點內部跑 ReAct 或程式碼執行。

面對複雜需求，到底該怎麼挑？最實用的判斷標準就是：**「控制流程的箭頭由誰決定？」**

隨著架構從嚴謹走向開放，我們讓渡給模型的控制權也越來越多：

![第 3 段配圖](./peer-to-peer-and-choice-assets/image-3.webp)

1. **循序架構（Sequential）**：箭頭完全由工程師在程式碼裡寫死，A 跑完接著跑 B。
2. **平行化（Parallelization）**：箭頭依然由工程師定義，各任務平行跑完後交給聚合器統整。
3. **分發器（Dispatcher）**：所有路徑與箭頭由工程師事先建好，模型只當分類器，在執行期挑選要走哪一條既定箭頭。
4. **評估-優化（Evaluator-Optimizer）**：工程師寫好迴圈的箭頭，模型只負責決定「何時達標、跳出迴圈」。
5. **主管架構（Supervisor）**：工程師第一次把畫箭頭的權力讓給模型——主管模型在執行期根據現況，自主決定叫哪一個下屬。
6. **點對點（Peer-to-Peer）**：工程師交出所有箭頭的控制權，由所有模型在執行期互相隨意畫箭頭。

架構設計的黃金準則，是**永遠挑選能滿足需求的最簡單架構**。

能用寫死箭頭的工作流解決，就不要交給分類器；能用主管階層協調的任務，就絕不要讓 agent 在點對點的會議室裡自由發揮。

只有在事前完全無法拆解步驟、且缺乏任何自然階層結構時，才考慮讓模型自己去畫箭頭。
