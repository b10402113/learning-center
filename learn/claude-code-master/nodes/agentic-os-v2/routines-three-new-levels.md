# 讓 Claude Code 排程自動化更進階：主動／被動、成本上限與自動建議

當你開始把工作交給排程任務，很快就會碰壁。

排程一多，每天產出的報告多到看不完。而且每個任務都在燒你的方案用量或 API 額度，最貴的那個往往悄悄躲在清單裡。

這篇文章要帶你把 routines（排程任務）推向三個進階層次：先分清主動與被動，接著替昂貴的任務設上限，最後讓系統自己建議新的排程。

## 什麼是 routines

Routines 就是 Claude 照排程幫你跑的任務。你不用打任何字，時間一到它自己會執行。

想把它們用得好，第一階要先分清楚：**主動 routines** 和**被動 routines**。

## 第一層：主動 vs 被動

兩者的差別非常簡單：

<!--image:1-->

* **主動 routine**：幫你做完一件事，交出一份輸出等你審查。
* **被動 routine**：在背景默默跑，只有發現該注意的事情才會 ping 你；平常完全不打擾。

舉個主動的例子：我的 Claude app 裡有個每日收件匣摘要任務。它每天讀我的 email，把重點整理好傳到 Telegram 給我。這就是主動 routine，因為它每次執行都會交出成果給我看。

但不是每個任務都需要天天產出報告。

以我自己業務上的例子來說，我設了一個叫做 brand watch 的 routine。它每週上網巡邏一次，檢查有沒有網站未經授權盜用 RoboNuggets 這個品牌。有抓到就發通知；沒事的話，它一聲不吭。

這個觀念非常關鍵。

想想看：如果你的 routines 越來越多，而且每個都採主動模式，每次都丟一份報告出來。等你有 50 個 routines，每天或每週就有 50 份東西要看，這反而變成負擔。

弄懂被動 routine 的概念後，你就能設計出更有彈性的排程。這裡有兩個很適合的例子：

* **網域偵察**：替你盯著業務相關的網域名稱或 TLD，有好名字釋出時才通知你。
* **電腦健檢**：在背景清掉暫存檔案，或是有應用程式拖慢系統時才發出警告。

## 第二層：設上限的 routines

第二階要管好成本。每個排程都在花你的錢，不是吃 plan 用量，就是燒 API credits。任務一多，你很難一眼看出誰是吃用量怪獸。

我的做法是在自己的系統裡做一個 routines 管理面板，攤開整週的排程任務。

最棒的是，我可以按照「每週消耗的 tokens」來排序。這樣就能一眼揪出哪些任務狂吃用量、卻沒帶來對應的價值。面板上也能看到各任務的執行時間，方便一併排程調整。

<!--image:2-->

當你抓到某個 routine 特別燒錢，下一步就是請 Claude 優化它，把 token 用量壓下來。

最直接的做法就是**設上限（cap）**。

舉例來說，某個 routine 每週燒掉大約 1,800 萬 tokens，換算下來大約是 $10 的 API 額度。你可以直接請 Claude 把成本上限砍到每週 $4 以內。很多時候它真的辦得到，會主動刪掉排程裡一大堆多餘的廢話和步驟。

## 第三層：會建議 routines 的 routine

第三階，是讓系統自己建議新的 routines。

說穿了，最值得自動化的工作，就是你平常每天手動在做的事。問題是我們常常習慣成自然，根本沒意識到自己一直在重複。

以我的 workspace 為例：每週五早上它會跑一個排程任務，翻看我過去一週的所有 sessions。它會抓出我反覆手動執行的瑣事，把建議的 routines 整理進一個叫做 RUBRIC Recos 的 micro app。

<!--image:3-->

這個 app 是我們為社群打造的工具之一。

我的使用習慣是：每到週末用量重置前，我會打開它，看看 Claude 這週推薦了哪些好點子。我覺得合理的就放進購物車。確認完畢後直接結帳，把清單複製給 Claude，請它幫我寫進排程設定裡。

它是跑在 localhost 的瀏覽器應用程式，直接在我的本機電腦上運作。打開裡面的 routines 頁面，就會看到一整排值得自動化的任務點子。這等於是讓 Claude 動腦幫我想：「還有什麼工作可以自動化？」

這就是我們提過的自我改進循環：每週讓它跑一次，你的作業環境就會越來越聰明。

## 三段可以直接用的 prompt

想動手嘗試很簡單，三個層次各有現成的 prompt，你可以截圖或直接貼給你的 agent。

第一層，將現有排程分類成主動與被動：

<!-- source: sources/claude-code-master/20261203/supplement/The Claude Code Masterclass/11-Volume G - Agentic OS/1-Module G1 - Intro- My Agentic OS v2/resources/arms-agentic-os-v2-guide.txt#L345-L354 -->

```
go through my scheduled tasks and sort them into active and passive.
- active: hands me an output to review every run
- passive: only messages me when it finds something worth flagging
- turn any that don't need my review every time into passive ones
- suggest 3 new passive routines for my business, like a brand watch, a domain scout or machine care
change nothing until i pick.
```

第二層，抓出最貴的排程並壓低成本上限：

<!-- source: sources/claude-code-master/20261203/supplement/The Claude Code Masterclass/11-Volume G - Agentic OS/1-Module G1 - Intro- My Agentic OS v2/resources/arms-agentic-os-v2-guide.txt#L356-L364 -->

```
find which of my scheduled tasks costs the most.
- check each one's recent runs: tokens per week, and what that would cost on the api
- rank them, most expensive first
- for the top one, cut the fat until it fits a cap i set, like $4 a week
- show me the cost before and after, and what it still does
don't drop anything i rely on without asking.
```

第三層，讓系統每週五自動挖掘新 routines：

<!-- source: sources/claude-code-master/20261203/supplement/The Claude Code Masterclass/11-Volume G - Agentic OS/1-Module G1 - Intro- My Agentic OS v2/resources/arms-agentic-os-v2-guide.txt#L366-L376 -->

```
every friday, suggest routines for jobs i keep doing by hand.
- check my past week of sessions for jobs done 3+ times
- one short card each: what it does, when, what it saves
- show the cards on a page with a cart i copy back to you
- set up only the ones i pick, before my usage resets
change nothing until i pick.
```

這三段 prompt 都有同一個原則：在你親自拍板前，Claude 不會擅自更動任何設定。

先把任務分好主被動、把昂貴的排程壓在成本上限內，再讓系統每週主動發掘新機會。這樣一來，你的自動化排程就不只是能跑，而是跑得聰明又省錢。
