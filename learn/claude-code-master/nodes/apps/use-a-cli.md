# 用 CLI 連上 Google Workspace：做到 MCP 做不到的「標記已讀」

你有沒有遇過這種情況：想讓 Claude Code 幫你處理 Gmail，接上了 MCP 連接器，卻發現它沒辦法把信件標記成已讀？

這時候，CLI（命令列介面）就是你的另一條路。這篇要帶你了解 CLI 是什麼、怎麼從 GitHub 安裝 Google Workspace CLI，以及為什麼它有時候比 MCP 更好用。

## CLI 到底是什麼

CLI 是 Command Line Interface 的縮寫，中文叫命令列介面。agent 透過 CLI 連接某個應用程式時，做的事情很單純：直接輸入指令。會叫它「命令列」介面，就是因為它的運作方式就是打指令。

這些指令各自有特定用途。舉個例子，yt-dlp 是一套很受歡迎的軟體，它有自己的 CLI。agent 想取得某個頻道最新的三支影片，只要透過 CLI 送出對應的指令，就會收到回應。整個過程非常乾淨、非常精簡。

<!--image:1-->

## 安裝 Google Workspace CLI

和 MCP 連接器類似，CLI 的設定其實很簡單。假設你想安裝 Google Workspace CLI，可以直接叫 Claude Code 去找，它會指出正確的方向。

不過，就像之前說的，幾乎在所有情況下，更好的做法是直接把連結交給 Claude Code。這樣可以省下它研究各種選項的 token——除非你本來就想讓它幫你比較選項。

Google Workspace CLI 就放在 GitHub 上。這也呼應了一個趨勢：GitHub 已經成為 agent 們存放大量程式碼和檔案的大倉庫。把 GitHub 上的連結複製下來，交給 Claude Code，請它幫你設定，它就能引導你完成整個安裝流程。

<!--image:2-->

## 授權流程：登入你的 Google 帳號

第一次設定的話，大概會看到這樣的過程：Claude Code 先幫你安裝套件，接著執行授權程序。授權其實就是打開瀏覽器，讓你登入 Google 帳號。登入完成後，Gmail 和 Google Workspace 就連上你的 Claude Code 了。

<!--image:3-->

設定完成之後，Claude Code 就擁有操控 Gmail 的完整能力：幫你草擬信件、幫你讀信。而且——回到上一篇的重點——CLI 可以真的把信件標記成已讀。這件事目前的 MCP 連接器做不到。

## 為什麼值得學 CLI

這正好印證了一個觀點：懂得使用 CLI、API 和 MCP，你在 Claude Code 上就更有本事。因為在把應用程式接上 Claude 這件事上，你手上的選項多了很多。

<!--image:4-->

再往前一步，當你懂得設定 routines（例行流程），也知道怎麼在 routines 裡呼叫 skills（技能），你就能打造出真正會操作日常工作應用的自動化流程，讓它們替你把工作自動跑起來。

懂得 CLI 的最後一個好處是：你其實可以自己做出一個 CLI。這部分下一篇詳細說明。
