# 用 Printing Press 挑現成 CLI，還是印一個自己的？

你有沒有遇過這種情況：想自動化某個服務，但它根本沒有公開的 API，或者有 API 卻難用到讓人卻步？這時候一個好用的 CLI（命令列介面）往往就是解方。

問題是，不是每個工具都有人幫你寫好 CLI。

這正是 Printing Press 想解決的事。它的網站在 printingpress.dev，本質上是一套工具箱——你可以把它想成給 agent 用的一組技能（skill）。只要在 Claude Code 裡叫用這個工具箱和技能，它就能引導你的 Claude Code，從任何東西印出一個頂尖的 agent 設計 CLI。舉例來說，就算某個網站沒有對外的 API，照著 Printing Press 的流程走，Claude Code 會一步步帶你做出連接該工具的最佳 CLI。

而且它印出來的不只是一個省 token 的 Go CLI（Go 是 Google 開發的程式語言），還會附贈一個 Claude Code skill、一個 OpenCode skill。你想要的話，連 MCP server 都可以給你。

## 從哪裡開始？

要入門，建議先看兩個連結：一個是官方 GitHub repository，工具箱本身就在那裡；另一個是 library，社群已經幫各種新工具印好的 CLI，都收藏在裡面。

<!--image:1-->

安裝方式和平常在 Claude Code 裝東西一樣，把 repository 的連結丟給 Claude Code 就行。不過與其直接叫它幫你安裝，更好的做法是讓 Claude Code 根據你的環境做個人化推薦。我用的 prompt 很簡單：「用這個工具，根據你對我的所有了解，我最可以印出哪三個 CLI？」

這招之所以有用，是因為 Claude Code 會根據它對你的認識給建議。以我為例，它推薦了：

- **YouTube analytics CLI**——因為我做 YouTube 內容
- **Substack 相關的 CLI**——因為我也在 Substack 上發文
- **個人待辦事項的 CLI**——因為我過去常用 Claude Code 處理個人 to-do

它甚至還想到了 MyFitnessPal。不過那個 CLI 之前已經一起做過了，所以現在直接可用。每個人用 Claude Code 的場景不同，同樣的 prompt 給它，建議的東西很可能完全不一樣。先試試這種簡單的問法，通常會有意外的收穫。

## 直接逛現成的 library

如果你不想自己印，只想看看社群已經印出了哪些 CLI，可以到另一個 repo——Printing Press Library。

要注意的是，這個工具箱推出大概才一兩天，所以 library 裡的東西還不算多。與其自己慢慢逛，我的建議還是交給 Claude Code：把 library 連結給它，問它「這裡面有哪些 CLI 以我現在的情況來說會有用？」

<!--image:2-->

它會直接告訴你目前有哪些現貨，例如：

- **Notion**——想自動化 Notion 就能用
- **Slack**
- **Linear**——專案管理用
- **Fireflies AI**——如果你用它做會議逐字稿

因為 Printing Press 把做 CLI 這件事變得非常容易，library 裡已經累積了不少可能對你有用的東西。

## 網站上也能逛，連披薩都有

基本上有這兩個 repo，你就可以開工了。如果想要更視覺化的瀏覽方式，也可以直接到他們的網站上，逛逛各種印好的 CLI。裡面甚至有一個能讓你向 Domino's 訂披薩的 CLI——相當有趣，我本人還沒試過。

看起來現在真的什麼都能做成 CLI 了。不過，這個工具真正的威力，還是在你自己動手印一個 CLI 的時候。那具體該怎麼做？我們接著往下看。

<!--image:3-->
