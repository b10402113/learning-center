# 依據變更規模選擇開發策略：One-shot、Grill with Docs 與 Wayfinder

跑完一整套 Wayfinder 流程，你得經歷盤問（grilling）、做原型（prototyping）、技術研究（research）、切 ticket、壓成規格（spec），最後才交給 Agent 實作。這是一套相當扎實、但也相對厚重的流程。雖然平常自己做時不用邊做邊跟別人解釋、速度快上不少，但在 Agent 真正動手寫 code 之前，依然得經歷密集的問答與驗證。

這就帶來了一個大家最常問的問題：拿到一項新任務，到底什麼時候該用 Grill with Docs？什麼時候該動用 Wayfinder？

除了這兩個選擇，其實還有第三種更直接的路線：什麼時候根本連 Grill with Docs 都不用，直接叫 Agent 一次到位（One-shot）把程式碼寫出來就好？

評估新任務時，只要看預期的程式碼變更大小（diff），就能理出一條簡單好記的決策路線。

## 第一道門檻：預期的 Diff 是否極小？

開一個新的 session 時，第一件要問自己的事就是：這次改動的 diff 到底大不大？是不是極小（tiny）？

所謂極小的 diff，指的就是改個按鈕顏色、修一個原本噴錯的測試案例、換個 icon、改一段文字，或是微調 UI 的 padding 與大小這類瑣事。這種改動通常在 code review 時一眼就看完了。

![第 1 段配圖](./choose-your-planning-mode-assets/image-1.webp)

如果 diff 真的很小，你根本不用擔心自己跟 Agent 出現認知落差。

Grill Me 或 Grill with Docs 最大的價值，是防止 Agent 吭哧吭哧寫出一大坨龐大的 diff 之後，你才發現它完全理解錯方向，平白浪費了一堆 token 和時間。但如果變更範圍本來就很小，就算 Agent 第一次不小心做歪了，重來一次也花不了幾秒鐘，容錯成本極低。

像是在 QA 階段遇到的零星 UI 微調，只要一句話叫 Agent 動手改，改完直接看結果就好。極小變更直接 One-shot，能省去所有前期的溝通成本，這也是實務上最常派上用場的做法。

## 只要不是極小變更，一律從 Grill with Docs 起手

只要預期的 diff 來到中等規模，也就是任何超過極小微調的任務，Grill with Docs 就非常管用。

更具體的操作原則是：**只要你不打算直接 One-shot，所有 session 一律從 Grill with Docs 起手。**

![第 2 段配圖](./choose-your-planning-mode-assets/image-2.webp)

這個起手式有兩個非常務實的好處：

### 1. 隨時能無痛升級成 Wayfinder
在跑 Grill with Docs 的時候，如果你發現雙方開始鬼打牆（進入 dumb zone），或是任務複雜度遠遠超出當初預期，你隨時可以在同一個對話裡對 Agent 說：「好，我們把剛才聊的這些整理成一張 Wayfinder 地圖。」

從 Grill with Docs 升級到 Wayfinder 非常順暢，前面的討論脈絡可以直接繼承，完全不用重講一次。

### 2. 起步決策變得極度單純
你一開始完全不用在三種方法之間天人交戰，只要二選一：這到底能「極小變更直接 One-shot」，還是「需要先坐下來對齊認知（Grill with Docs）」。

如果你一開頭就興師動眾打開 Wayfinder，嚴格走完一整套儀式、畫出一張大架構地圖，結果做到一半才發現這件事其實單純得要命，這時候你手上已經累積了一堆多餘的規格和流程負擔，反而難以抽身。

先用 Grill with Docs 起手，能用最低的溝通成本先對齊。只有在發現眼前的迷霧比想像中還要厚、牽扯範圍極大時，再把 Wayfinder 當成最後的升級逃生門。

## 開發節奏的取捨

面對 AI 輔助開發，你不需要事事都拿去 Grill with Docs，更絕對不需要每件事都搬出 Wayfinder 大陣仗伺候。

![第 3 段配圖](./choose-your-planning-mode-assets/image-3.webp)

看懂 diff 的大小，能幫你擺脫多餘的流程包袱：極小的 UI 調整或單純修正就大膽 One-shot；中大型任務先用 Grill with Docs 對齊邏輯與文件；真正複雜、充滿未知的架構難題，再升級成 Wayfinder 全面拆解。
