# 用 /mcp 接上 MCP server：官方連接器的優勢與能力上限

想像一下：你想在 Claude Code 裡直接生成圖片，不想離開工作視窗去開另一個工具。這時候 MCP（Model Context Protocol，一種讓 Claude 連接第三方應用的協定）就是答案。

但實際接上去的時候，你會發現有幾種做法。每種做法的代價和限制不太一樣。這篇就帶你把 MCP server 接上，並說清楚它「官方」的一面，以及它做不到的事。

## 接上 MCP server，其實很簡單

實務上，透過 MCP 連接一個應用程式真的非常簡單。你可以直接叫 Claude 幫你找，例如說：「幫我找 HiggsField 的 MCP，然後連上去。」它會先做一些研究，再給你連接的步驟。

<!--image:1-->

這個方法唯一的問題是：它要先做研究，會消耗比直接給網址多得多的 token。

所以如果你已經知道某個 MCP server 存在，更好的做法是像第一次設定 HiggsField MCP server 那樣：先快速搜尋一下，拿到 MCP server 的 URL，直接把網址貼給 Claude Code。這樣省 token，也更快。

## 用 /mcp 確認連線狀態

網址送出去之後，怎麼確認真的連上了？在 VS Code 擴充功能裡，你可以輸入 `/mcp`，或直接點介面裡的 MCP servers 選項。打開來就能看到 HiggsField 已經在連線清單裡了。

<!--image:2-->

MCP connector 的本質，就是讓你在 Claude Code 的工作階段裡，直接使用那個第三方工具。

## 實際用一次：從 Claude Code 生成圖片

以 HiggsField 為例，連上之後，只要請它用 `/robo-design` 生成一張圖片，它就能理解你的意思，甚至會運用那個技能。

它還能引導你知道有哪些圖像模型可用。例如你知道 OpenAI 最新的 GPT Image 2，就直接叫它用那個模型。

接著它會跟你確認要消耗多少 credits。你確認之後，它就開始生成。到 HiggsField 那邊一看，圖片已經生成好了。

就這麼簡單，你現在可以直接從 Claude Code 控制 HiggsField。

## MCP connector 的官方優勢

用 MCP connector 連接應用程式有好處，也有缺點，而這些不是很多人意識得到的。

第一個好處是：透過 MCP 連接的應用程式比較「官方」。

以 Claude 桌面應用程式為例，進到 customize（自訂），再進到 connectors（連接器）——它們基本上就跟 MCP 是同一回事。你會看到裡面已經有幾個 connector，介面呈現得比較漂亮，圖示都完整顯示。如果你想加一個 Anthropic 商店裡沒有的自訂 connector，就在這裡新增：給它一個名字（例如 HiggsField），把之前拿到的那個 MCP server URL 貼進去，按新增即可。如果那個網址已經存在，系統不會讓你重複新增。

<!--image:3-->

## 為什麼要把 HiggsField 接到桌面應用：Claude Design

特別把 HiggsField 接到 Claude 桌面應用，原因是 Claude Design。

Claude Design 的好處在於：你透過 MCP connector 連接的應用程式，在 Claude Design 裡也用得到。Claude Design 現在可以在 co-work 或 chat 底下找到。打開之後點你的個人頭像、再點 connectors，就會看到所有連接過的應用程式——包括 HiggsField——都出現在這裡。

這在設計工作上非常重要。假設你正在設計幾張投影片、一些影片動畫，甚至一個網站原型，過程中需要加一張圖片或一段影片，你可以在 Claude Design 的同一個聊天視窗裡直接完成，直接呼叫 HiggsField。

舉個實際例子：有一張投影片，就是用 Claude Design 只靠一個 prompt 做出來的。然後再加第二個 prompt，請它新增一張標題投影片，並用 HiggsField 的 GPT Image 2 生成一張合適的圖片。它照做了。回到第一張投影片，就能看到那張圖片已經渲染出來、加進投影片裡了。

## 能力上限：Gmail connector 的例子

MCP connector 也有缺點：有些 connector 對 Claude 能做什麼、不能做什麼，是有限制的。

回到桌面應用的 connectors，看 Gmail connector——這是 Claude 桌面應用內建、開箱即用的。連上之後可以看到一些工具權限：它可以讀你的信件；經過你的同意（這裡還可以調整），它甚至可以幫你寫信。

但有一件事它做不到：以錄製當下的版本來說，它沒辦法把信件標記為已讀。

這會造成實際的麻煩。假設你想設定一個自動化流程：每天讀取你或你團隊的信箱，只看未讀的信，然後把它們全部標記為已讀。這樣隔天你的 agent 就只會處理新進來的信件。這件事你用 Gmail 的 MCP connector 做不到，因為這個 Gmail MCP 目前沒有那個能力。

<!--image:4-->

所以這裡有一些細節要注意。這也是為什麼處理 Gmail 時，我們多半改用 Google Workspace CLI——下一篇就來示範。

## 小結

接 MCP server 最省 token 的做法，是直接給 URL，再用 `/mcp` 確認連線。MCP connector 的優勢是比較官方，在桌面應用和 Claude Design 裡都能沿用同一批連接。但每個 connector 的能力範圍不同，像 Gmail 就標記不了已讀，遇到這種情況就得換工具，例如 CLI。接之前先想清楚你要它做什麼，才不會接上了才發現做不到。
