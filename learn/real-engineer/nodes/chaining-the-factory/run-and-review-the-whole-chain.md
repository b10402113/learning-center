# 串聯軟體工廠：從 Explore、Implement 到 Review 的全自動流程與驗收

把軟體開發拆成「探索（Explore）」、「實作（Implement）」與「審查（Review）」三個 Agent 後，這座工廠到底怎麼串聯運轉？

最後又是怎麼把成果交到人類手上驗收的？

我們用一個簡單的前端畫面修改當例子：目前的首頁置中對齊有點呆板，抓不太住使用者目光，感覺像半成品。我們想把它改成偏靠左對齊。

只要在 GitHub 上開好這張 Issue，整條自動化產線就會正式啟動。

## 第一階段：Explore 代理人驗證與人工介入串接

Issue 送出後，GitHub Actions 瞬間觸發了 Explore 流程。因為只是一張視覺調整工單，只要做基礎驗證，大約三分鐘就跑完了。

這次跑完後，Explore 給 Issue 貼上了 `needs a human`（需要人工介入）的標籤。

它在報告裡說得很清楚：這雖然是隨時能復原的「雙向門」改動，也沒有重複回報，但這本質上是個設計需求。在動手前，必須有人先拍板改動範圍，講清楚「靠左對齊」到底要改成怎樣。它甚至附上了現有畫面截圖，並列出一連串需要釐清的問題。

這次 Explore 雖然沒有直接往下衝，但正好示範了遇到需要人類定奪時，該怎麼手動推它一把：

![第 1 段配圖](./run-and-review-the-whole-chain-assets/image-1.webp)

1. **在 Issue 留言指路**：直接回答問題，例如霸氣留一句「照你覺得最好的方式試試看（give it your best shot）」。Agent 後續會把這則留言當上下文讀進去。
2. **切換標籤**：拔掉 `needs a human` 標籤，改貼上 `agent implement`。

這種狀況未來也能透過 Retro 繼續調優。比如加個規則，遇到這類情況就自動串接開 Prototype PR 的工作流程，讓 Agent 直接刻一個原型給你看。

## 第二階段：Implement 代理人自動實作與移交

貼上 `agent implement` 標籤後，GitHub Actions 的實作工作流程立刻接手。

這次實作花了 4 分鐘 37 秒。Agent 一口氣把這些事做完了：

![第 2 段配圖](./run-and-review-the-whole-chain-assets/image-2.webp)

1. 開好分支並寫完程式碼。
2. 自動建立 Draft Pull Request。
3. 幫 PR 加上審查標籤（加上 `agent review`，觸發後換成 `agent in progress`）。

PR 送出的那一瞬間，Implement Agent 就俐落地完成了交棒，直接交給 Review Agent。

這時打開 PR，會看到描述裡已經貼心附上了修改前後的對照截圖（Before / After Evidence），變動一目了然。

## 第三階段：Review 代理人自動修復與回饋

Review Agent 接手後，會乖乖照著我們在 Retro 訂好的規範檢查：摘要精簡，盡量留行內註解。

最爽的是，Review Agent 不只會碎碎念挑毛病，它還會捲起袖子直接修，修完自己發 Commit。

審查跑完後，PR 上的留言少得可憐，因為大部分問題早就被它順手修掉了：

![第 3 段配圖](./run-and-review-the-whole-chain-assets/image-3.webp)

* **抓包作弊手段**：實作 Agent 想用 `max lines per function exemption` 偷吃步跳過函式行數限制，審查 Agent 當場抓包並修正。
* **落實程式碼規範（Derive don't store）**：首頁預覽原本寫死了「40% 完成度」，審查 Agent 把它改成從預覽課程動態計算。
* **跨裝置驗證測試**：測試規格全數過關。Agent 還附上截圖證明沒搞爛現有功能，甚至自己在手機版尺寸跑了一遍並附圖。

改完之後，PR 會被貼上標籤，標記為已經準備好讓人類審查（ready for human review）。

## 人類工程師如何進行最後驗收？

產線跑完全程，送到你眼前的不是一堆雜亂的程式碼，而是一份清爽的決策報告。

Review Agent 會把屬於「產品與設計決策」的事情特別挑出來（標為 Decision needed）：

![第 4 段配圖](./run-and-review-the-whole-chain-assets/image-4.webp)

1. **視覺風格定位**：原始需求希望版面「更吸睛」。Agent 說明它保留了部分設計，因為這牽涉到產品風格，它不該擅自大改。
2. **空狀態（Empty State）處理**：首頁把 4 個分類計數放在正中央。但在剛部署的新環境下，會顯示成「0 門課程、0 堂單元、0 位講師、0 個分類」，畫面慘不忍睹。Agent 指出了這個架構死角，交給人類決定要放什麼預設畫面。
3. **編碼標準的取捨**：針對兩個內部規範的小衝突，列出權衡點讓人類裁決。

驗收時，你只要花幾分鐘看一眼前後截圖、滑一下手機版效果，再針對那幾個決策問題拍板。

你可以直接在 PR 留言讓 Agent 繼續修，也可以直接把分支拉回本地快速收尾。

從發 Issue、查證需求、自動實作、開 PR、跨 Agent 程式碼審查、自動修復問題，到列出決策摘要，整個過程你幾乎不用敲半行 code。

這座以 GitHub Actions 為骨幹的軟體工廠，讓你能隨時喚醒遠端的機器群。探索、實作與審查全自動搞定，工程師終於能把腦力留給最關鍵的決策與合併關卡。
