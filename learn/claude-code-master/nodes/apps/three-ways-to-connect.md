# 把 Claude Code 接上你的 App：MCP、API、CLI 三種連接方式與 token 成本比較

假設你想讓 agent 幫你處理 Gmail、管理 YouTube、排行事曆。這些都是你日常工作裡的第三方工具。想讓 agent 碰得到它們，第一步就是「連接」。

連接一個 app 其實有好幾種方法。各自怎麼運作、哪一種最吃 token，這篇一次講清楚。最後再給你一支 prompt，快速找出某個 app 的所有連接選項。

## 三種連接方式

最常見、你可能已經聽過的，是 MCP（Model Context Protocol，模型上下文協定）連接器。這是 Anthropic 專門為 agent 推出的。

<!--image:1-->

但在 MCP 出現之前，API（Application Programming Interface，應用程式介面）早就存在了。當你產生 API key、交給 Claude Code 時，本質上就是在把那個第三方應用程式接上你的 agent。

第三種是 CLI（Command Line Interface，命令列介面），也是我個人最偏好的方式。原因稍後就會明白。

## 為什麼三種都要懂

重點在於：你想連接的應用程式，不一定三種都齊全。有些 app 可能沒有 MCP，但有 CLI。有些 app 的 MCP 功能相當有限。

但只要你會用 CLI，就能繞過這些限制。能自動化的範圍，會比你原本以為的還要多。事實上，那些還沒有原生方式連上 Claude（或其他 agentic 平台）的應用程式，你甚至可以自己幫它打造一個 CLI。

## token 成本的差異

這三種連接器吃的 token 量不一樣。MCP 號稱三者中最簡單，但實際上往往最吃 token，遠多於 API 或 CLI。

不用講得太技術，差異主要來自連接器「被載入的方式」。當你把 agent 接上一個 MCP 連接器，底層發生的事是：每開一個 session、每開一個新對話，連接器裡**所有工具的描述**，就會全部預先載入你的 context window（上下文視窗）。

<!--image:2-->

舉例來說，你接的 MCP 總共有 50 個工具。那這 50 個工具的描述，從你送出第一個 prompt 的那一刻起，就在佔用你的 context window 了。

實際驗證很簡單。打開 Claude Code，輸入 `/mcp`，你會看到已載入的幾個 MCP。Claude 之所以知道這些連接器是什麼，就是因為 session 一開始，描述就預載進 context window 了。接著再輸入 `/context`，你會發現一個字都還沒打，token 就已經被配置掉了。具體來說，它們歸在 system tools 底下，也就是畫面上那條藍線，裝的就是 MCP 連接器的描述。

這件事要留意。但對多數使用情境來說，例如你在 Max plan 上，其實不算什麼問題。

## API 的問題：太囉嗦的 JSON

話雖如此，學會 API 和 CLI 還是能讓你在連接各種工具時更有彈性。同樣不深入技術細節，只看底層發生什麼。

MCP 的狀況如前所述，連接器裡每個工具的描述永遠都載在 context 裡。

API 則相當有彈性，畢竟已經存在多年。但它有個毛病：agent 呼叫 API 想拿資料時，API 通常會回傳一大段很冗長的文字，叫做 JSON 結構。裡面往往塞了比你需要還多的東西。

<!--image:3-->

比方說，你其實只想取出 YouTube 影片的標題和描述。底層發生的事是：agent 必須把整份 JSON 結構全部抓回來，才拿得到那一小塊你真正要的資訊。

## CLI 為什麼最省

這正是 CLI 強大的地方。命令列介面的運作方式，是 agent 直接「打一行指令」。你不需要看懂那行指令。它做的事情很單純：印出某個頻道最近三支 YouTube 影片的標題。

<!--image:4-->

比起 API 回傳的整包 JSON，CLI 的輸出精簡得多，用的 context 也少得多。這就是為什麼三者之中，我通常預設用 CLI。

不過，三種都還是值得學，接下來會逐一深入。API 在之前的模組已經另外處理過了，所以現在要深入的是 MCP 連接器和 CLI 工具。

## 加碼：一支 prompt 找出所有連接選項

既然你知道連接 app 有 CLI、API、MCP 三種方法，這裡有一個現成的 prompt 模板可以直接用。當你有一個想接上 Claude Code、看看能不能自動化的 app，就把這支 prompt 丟給 Claude 或任何 agent。它會幫你找出這個工具所有可用的連接選項。

它會把各種選項做個排名，說明每個選項是否存在，以及各自的優缺點。需要的話，你也可以把這支 prompt 做成一個 skill，之後隨時呼叫。
