# Dispatcher 模式：用分類器分流專門 Agent 與錯誤路由的代價

在設計 multi-agent 系統時，最常見的情況是使用者的需求其實落在幾個互不重疊的明確領域。

這時你不需要一個主管從頭到尾盯著對話，而是需要一套乾淨的分流機制。這種架構稱為分派器（Dispatcher），在不同地方也常被叫做路由（routing）、檢傷分類（triage）或分類器（classifier）。

Dispatcher 的運作很單純：它有一個分類步驟（classification step），負責看一眼使用者的輸入，直接決定交給哪一個專門 agent 處理。

## 分岔而非任務分解：Dispatcher 的運作特質

Dispatcher 就是把單一路由工作流搬到 multi-agent 領域。

當輸入可以清楚分類時，這種模式特別好用。模型能毫不猶豫地判斷「該走 A、走 B，還是走 C」。

它跟隨時在背後指揮多個下游的 Supervisor 不同。面對每一筆輸入，Dispatcher 永遠只會走一條路徑。一旦把工作派給某個 agent，任務就由它獨立完成，不會再轉發給別人。

這代表 Dispatcher 是一種「分岔」（fork），而不是「任務分解」（decomposition）。它不會去擬定多階段執行計畫再拆給不同人，它只在分岔路口選擇一條專屬路徑。

![第 1 段配圖](./dispatcher-assets/image-1.webp)

在程式實作上，分派器通常只要呼叫一次模型來決定交給誰，接著就功成身退：

<!-- source: sources/ai-agent-workflows/20261204/supplement/practical-ai-agents-code-exercise-main/multi-agent-systems/careerDispatcherMultiAgent.js#L227-L243 -->

```javascript
// One LLM call decides the hand-off. There is no loop: after this, the dispatcher is done.
async function dispatch(userInput) {
  const llmOutput = await callLLM("Dispatcher", [
    { role: "system", content: DISPATCHER_PROMPT },
    { role: "user", content: userInput },
  ]);
  console.log(`[Dispatcher]\n${llmOutput}\n`);

  // GATE: plain code (NOT an LLM) checks the choice. LLMs can name a specialist we don't have,
  // so fall back to a safe default instead of crashing.
  const requested = llmOutput.match(/Action Input:\s*(.+)/)?.[1].trim();
  const chosen = specialists.find((s) => s.name.toLowerCase() === requested?.toLowerCase());
  if (chosen) return chosen;

  console.warn(`Dispatcher picked unknown specialist "${requested}". Falling back to "${DEFAULT_SPECIALIST.name}".\n`);
  return DEFAULT_SPECIALIST;
}
```

這段程式碼展示了 Dispatcher 的核心：一次呼叫完成分流，接著用程式碼的閘門（gate）核對專家清單。如果模型回傳了不存在的專家，系統會退回預設選項，避免程式當掉。

## 致命傷：難以挽回的錯誤路由

Dispatcher 架構最大的罩門，就是走錯路（bad route）非常難救。

因為任務只會分給單一 agent，後面也沒有其他人監控。如果分類步驟出錯，把申請補助的問題派給了職涯媒合 agent，這個 agent 只能在自己的專業範圍內硬著頭皮回答，最後給出完全不相干的答案。

![第 2 段配圖](./dispatcher-assets/image-2.webp)

要從錯誤路由中脫身，通常只有兩種做法：

1. 額外掛一個檢查 agent，專門審查當前路徑是不是偏題了。
2. 讓分類器學會「承認不確定」。如果模型分不出來，系統應該提供一條專屬的安全路徑（例如「需要釐清」）。走上這條路時，agent 會主動向使用者追問，補齊資訊後再重新分類。

## 成本革命：從小模型分派到難度分流

過去開發者往往被迫在分派節點使用昂貴的頂級模型。因為分類一旦搞砸，後面就全毀了，分派器成了全系統的瓶頸。

但近年專門的分類模型大幅改變了這件事。這些模型速度極快、專門做分類，成本低到不行，能把每次呼叫的費用從幾美元壓到幾美分。

在請求量大或使用者眾多的系統裡，這個開銷差距非常驚人。

用難度分流的想法，其實就像工程師日常看 ticket。工程師整天都在看 ticket 有多難；而任務本來就有簡單與複雜之分。

沒有人希望不管大事小事都無腦塞給頂級模型，那純粹是在浪費 token。

理想的做法，是先用分類器判斷任務難度：簡單的直接交給便宜的小模型，困難的才留給頂級大模型。

![第 3 段配圖](./dispatcher-assets/image-3.webp)

這機制會百分之百準確嗎？當然不會。

工程師自己看 ticket，也常把自以為一天能做完的事做成三個星期。人類會看走眼，語言模型自然也會誤判。但在多數情況下，依難度分流能幫你省下大筆預算。

## 實例解析：有限選單的職涯諮詢系統

以職涯諮詢系統為例，使用者的輸入通常包含個人特質、興趣與問題類型。Dispatcher agent 會分析這段內容，從有限的選項中挑出最佳專門 agent：

- **職涯媒合 Agent（Career Agent）**：根據性格與興趣推薦職業走向。
- **培訓進修 Agent（Training Agent）**：提供課程與學校建議。
- **資金補助 Agent（Funding Agent）**：負責學費補助與貸款資訊。

如果使用者想問的是方向探索，系統就把請求丟給職涯媒合 agent。該 agent 運用自身專業回答完畢後輸出給使用者，這次任務就結束了。使用者發起新提問時，再做下一輪分派。

這再次證明了 Dispatcher 是單純的分流，不是「先做職涯分析、再做培訓規劃」的任務分解。

## Dispatcher 模式評分卡

評估 Dispatcher 模式在實務上的表現，可以看三個面向：

- **Context（良好）**：每個 agent 只要看自己領域的資料，context 保持得很小，不會被無關的對話塞爆。
- **可靠性（好壞參半）**：系統的可靠性完全卡在分類器上。分對了就皆大歡喜，分錯了就全盤皆輸。好在專用分類模型的進步讓這件事穩定了許多。
- **成本（極佳）**：它是所有多 agent 模式中最省錢的一種。先用小模型過濾，再把簡單任務導向便宜模型，能省下極大成本。

## 頂層指揮與顧問策略的架構取捨

長久以來，大家習慣讓「最聰明的大模型站在頂層」負責發號施令，就像 Supervisor 那樣。

但 Anthropic 在 2025 年提出了一種不同的「顧問策略」（advisor strategy）。

這種策略改由便宜輕量的小模型在前線執行任務、呼叫工具；只有當小模型卡關、發現自己搞不定時，才會主動往上呼叫大模型求救。這能顯著壓低營運成本。

也就是說，它不是由聰明模型決定誰該做什麼，而是讓便宜模型自己決定何時求救。

不過這種做法也有弱點：小模型通常很難準確判斷「自己何時做不來」。AI 團隊 Cognition 就發現，小模型往往抓不準求救的時機，甚至在升級呼叫大模型時，也講不清楚自己到底卡在哪裡。

每種架構都有取捨。如果面對的是選項明確的職涯諮詢，Dispatcher 依然是最理想的選擇。

原因很簡單：使用者的需求很明確，就只有職涯、培訓或資金這三種，頂多再加上「向使用者確認」這條分支。

Supervisor 當然也做得到同樣的分流，但既然選單早就固定了，何必花大模型的錢，去替系統挑一個原本就已知的選項？
