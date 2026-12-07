# 設計 Prototype 迭代迴圈：留言串歷史、Orchestrator 狀態分流與人類觸發入口

要叫 Agent 生出第一版 prototype，其實一點都不難。

難的是接下來的事情：任何 prototype 都得改過好幾次才像樣。

工程師自己在本機寫 code 時，想改什麼就改什麼，非常隨興。但如果我們想把這種隨手微調的能力，交給非技術背景的同事，該怎麼做？

最好的介面，就是大家本來就很熟的工單系統，例如 GitHub Issues。

讓非技術人員自己去玩拋棄式 prototype，好處非常多。這不是在辦家家酒，這些 prototype 其實是高品質的輸入材料，能直接餵進軟體工廠接下來的流程。

整套流程通常從 Agent 的探索出發。但要讓單向的產出變成雙向協作，關鍵就在於把「迭代迴圈」給串起來。

## 留言串就是對話歷史

當系統部署好第一版 prototype 之後，就輪到人類出場了。

<!--image:1-->

這時候，產品經理或非技術夥伴不需要去看 Git 上的程式碼，直接點開網址看成品就好。系統會在工單上主動標記當初關心這項功能的人：「你的 prototype 弄好了，快來看看！」

大家看完之後，一定會有一堆想法。

這時候他們完全不需要開 terminal，也不用碰本地環境。只要在該張工單底下留言，並且 tag Agent 就可以了。

一旦人類留言並 tag 了 Agent，系統就會立刻啟動下一台 Prototype Runner。

這個 Runner 會拿到兩樣東西：
1. 原本的 prototype 程式碼和分支狀態。
2. 這張工單從開立至今的所有留言紀錄。

你看，工單底下的留言串，不就是 Agent 最需要的完整對話歷史嗎？

所以這個 Runner 的任務，從來就不只是「建立 prototype」，而是「建立或更新 prototype」。它會根據前後文與最新要求，直接在既有的 code 上面繼續改。

在實務上，Runner 可以用工單系統的命令列工具，一口氣把所有留言拉下來：

<!-- source: sources/real-engineer/20261116/supplement/cohort-005-project/docs/agents/issue-tracker.md#L8-L8 -->
```markdown
- **Read an issue**: `gh issue view <number> --comments`, filtering comments by `jq` and also fetching labels.
```

## Orchestrator 的狀態分流與人類快速入口

要讓這個迴圈跑得順，背後的 orchestrator 必須夠聰明。它接收到事件時，得先看清楚兩件事：

<!--image:2-->

1. **從零建立新 Prototype**：如果目前根本沒有對應的分支，它就得從頭初始化，把第一版做出來並部署。
2. **更新既有 Prototype**：如果先前已經有做好的版本，它就要帶著先前的對話脈絡，繼續改 code 並重新部署。

除了分流狀態，我們還得留個後門給人類。

如果系統只能等 Agent 自己去探索需求、自己決定要不要做 prototype，那彈性真的太差了。

我們需要一條專門給人類的捷徑：工單監聽器。

任何時候，只要人類在工單上貼個標籤，例如 `needs prototype`，監聽器抓到之後，就會立刻把這張單子送進 prototype 的工作流程。

<!-- source: sources/real-engineer/20261116/supplement/cohort-005-project/docs/agents/issue-tracker.md#L11-L11 -->
```markdown
- **Apply / remove labels**: `gh issue edit <number> --add-label "..."` / `--remove-label "..."`
```

## 非技術人員寫原型的正確定位

有了這套機制，任何人都不用在自己電腦裝環境，也不用會寫程式。

只要在工單底下打字：「我覺得按鈕換個顏色比較好」、「右邊那個欄位移到左邊去」，Agent 就會在背景默默幫你改好。

等到大家討論告一段落，Git 系統上就已經躺著一份自動生成的 Draft PR。

很多人這時候會擔心：「讓非技術人員直接叫 Agent 寫 code，這樣妥當嗎？」

這當然沒問題，關鍵在於你要搞清楚這份 code 的本質。

它不是要直接上線跑正式環境的程式碼。講白話一點，它是一份**極度詳盡的動態規格說明書**。

這份拋棄式 prototype 徹底消除了口頭溝通的模糊空間。工程師接手時，不僅有畫面可以參考，還能回去看工單留言，搞懂當初為什麼這樣決定。

等 prototype 功成身退，它依然得回到正規的工程流程。該走的 code review、grilling 甚至 wayfinding，一樣都不能少。

## 軟體工廠架構設計的核心原則

從這套 prototype 的流程裡，我們可以抓出三個設計軟體工廠的重要心法：

- **迭代迴圈必須能辨識狀態**：負責幹活的 Runner 要同時具備「新建」與「更新」的能力。Orchestrator 則要追蹤對話進度，決定當下該走哪條路。雖然架構會稍微複雜一點，但邏輯其實非常直觀。
- **雙軌觸發原則**：只要某個流程能讓 Agent 自動觸發，你就一定要留一條手動觸發的入口給人類，例如手動貼標籤。
- **工單系統是絕佳的溝通橋樑**：工單原本就有非同步、好協作、完整保留留言歷史的特性。拿它來當人類直覺與 Agent 脈絡之間的橋樑，再適合不過了。
