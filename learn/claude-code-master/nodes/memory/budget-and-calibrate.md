# 用 /context 檢查記憶佔用，再用 /calibrate 把教訓沉澱回記憶

每次打開 Claude Code 開新對話時，有兩層記憶會自動被載入：CLAUDE.md 和 memory.md。你還沒打下第一個 prompt，這些檔案的內容就已經被預先注入到對話裡了。也就是說，你還沒開始做事，token 就已經被吃掉一部分。

這帶來兩個很實際的問題：這些記憶到底佔了多少 token？還有，每次對話中你糾正 Claude 的那些話，能不能在下一次對話時自動生效？

## 用 /context 看記憶吃掉多少 token

想知道記憶檔案佔了多少空間，輸入 `/context` 就行，做法跟之前檢查 skills 時一樣。在顯示出來的結果中，找到 memory files 那一層（綠色的部分），它會明確告訴你 CLAUDE.md 加上 memory.md 目前總共是多少 token。

<!--image:1-->

舉例來說，如果看到的是 8,100 tokens 左右，這算是相當健康的狀態。記憶檔案的大小其實沒有硬性規定，因為每個人的工作內容都不一樣。但如果光是記憶和 CLAUDE.md 就超過了 50,000 tokens，那就值得回頭審視一下這些檔案，確認它們沒有在過度消耗你的 token 額度——特別是如果你用的是 Pro 方案。

為什麼特別在意記憶檔案？因為在 `/context` 顯示的各個類別裡，system prompt 和 system tools 是 Anthropic 預先寫死在 Claude Code 裡的，我們動不了也改不了。但記憶檔案和 skill 描述是使用者可以自己調整的。所以如果你想把 token 管理得更好，這兩塊就是最值得檢查的地方。

## 用 /calibrate 把糾正變成記憶

另一個問題是：對話中你給 Claude 的回饋，怎麼留下來？

這裡分享一個我自己工作流程裡的習慣：我幾乎在每次 session 結束時都會跑一個叫 calibrate 的 skill。它做的事是回顧你剛剛和 Claude Code 的整段對話，找出你在過程中糾正它、或給它回饋的地方，然後把這些教訓折進它的記憶裡，並對哪些 skill 需要更新提出建議。

<!--image:2-->

這件事之所以重要，是因為你和 Claude Code 對話的方式本來就像在帶一個隊友。你會希望在一場 session 結束、或這輪「教練式指導」結束時，它能從這次對話中的行為學到東西，校準自己的做法，讓下次合作更順。

舉一個我自己 session 的實際例子。我呼叫了一個叫 recording 的 skill，它會去讀我一支 YouTube 影片的逐字稿——那次是社群裡 Agents of Our Coffee 的直播場——然後自動為長達一小時的 session 產生時間戳，把整個流程自動化。在這個 session 的最後，我用 calibrate 來更新這個 skill 和記憶。因為我的 Claude Code 已經知道 recording 這個關鍵字是什麼，它能立刻更新 recording skill、套用我想要的修改，同時也更新了記憶。這樣下次我再跟它聊到這個主題時，它已經帶著這些知識，可以做得更好。

## 這就是滾雪球的過程

calibrate 的價值不只是單次修正，而是它讓你的 Agentic Operating System 逐漸累積：你從最初的幾個 skill 開始，慢慢建立記憶，然後持續和 Claude Code 工作，每次結束 session 都跑一次 calibrate。久而久之，它會變得越來越聰明、越來越貼近你的需求，整個系統像滾雪球一樣，長成完全客製化的設定。

到這個階段，它更像一個隊友，而不是你過去在 ChatGPT 這類工具上體驗到的那種聊天機器人。

這個 calibrate skill 我會放在下面的資源裡。建議你實際試試看，也可以照自己的環境去調整它，看怎麼改最適合你的工作流程。
