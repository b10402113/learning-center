# 無人看管實作後的收尾：Review 發現、補齊工具與真實帳號 QA

當所有分支都合進整合分支、Agent 也跑完自動實作之後，交付的硬仗才要進入最後一哩路。這時候不能只看自動測試有沒有綠燈，你得依序搞定自動 review 挑出的毛病、把瑣碎的手動操作轉成腳本與 skill，最後親自打開瀏覽器，用真實帳號把端到端流程徹底走一遍。

## 檢查 Review 發現並派修

自動化流程在合併所有分支後，會跑一次 code review skill，針對程式碼做規格審查（spec review）與標準審查（standards review）。

![第 1 段配圖](./finish-the-last-mile-assets/image-1.webp)

在這次的紀錄中，審查工具抓到了兩處嚴重的編碼規範違規，還挑出了一堆踩到名詞表（glossary.md）禁忌的用字：

* 新增的文案用了名詞表明確列出該避開的字眼。
* 測試輔助函式（test helper）偷塞了 `add learner`。
* `seekclaimserver.ts` 的報錯訊息裡夾帶了 `coupon` 和 `code`。

除了這些規範違規，報告裡還有程式碼異味（code smells）跟幾處不合規格的落差。你不用自己手動去修，直接丟給一個修復 agent（fix agent）去處理就好。修復 agent 一口氣搞定了全部 15 項問題，並且老老實實保留了我們事前交代要留下來的 5 個項目。

## 避免重複點擊 UI：將精靈轉為管理 API 與指令碼

修完 review 的問題，接下來原本得在後台精靈（wizard）裡手動點老半天：要在 Knock 開發環境建立並送出 8 個工作流程（workflows）、把「討論回覆（discussion reply）」拆成獨立分類，還得跑一次使用者偏好同步：

<!-- derived -->
```bash
npm run nocksync users
```

反覆在 Knock 的網頁後台點擊精靈又煩又容易漏球。Knock 其實提供了 Management API 和 CLI，可以直接吃 JSON 檔來建立並發布工作流程。要用管理 API 只需要一組服務權杖（service token），到 Knock 後台的帳號設定（Cadence settings -> Service tokens）生一次就能用。

![第 2 段配圖](./finish-the-last-mile-assets/image-2.webp)

在開工這項新任務之前，記得先把當前的會話（session）做一次壓縮（compact）。程式碼實作既然告一段落、PR 也成形了，壓縮可以把剛才跟一堆子 agent 來回聊天的雜訊清空，只保留 PR 的核心記憶，讓 Agent 帶著清爽的腦袋接手新工作。

確認 Management API 完全可以取代網頁精靈的所有操作之後，就可以把這堆點擊設定寫成專案指令碼：

<!-- derived -->
```bash
npm run knock:push-workflows
```

## 撰寫 Skill 固化工具知識並排錯

有了這份指令碼，還要確保未來的 Agent 也能主動拿出來用。利用專門寫 skill 的工具，讓 Agent 產出一份大概 25 行的 `knock-workflows` skill，上面白紙黑字寫好：

* 必要的憑證設定（例如在 `.env` 裡加上 `KNOCK_SERVICE_TOKEN`）。
* 具體操作步驟。
* 什麼時機該用：新增通知種類、改動工作流程範本或分類，或是打通知 API 遇到 404（表示工作流程不見了）的時候。

設好權杖第一次跑指令碼時，果然噴了錯：

<!-- derived -->
```bash
npm run knock:push-workflows
```

直接把錯誤訊息貼回給代理人，讓它自己在終端機裡排錯重試。Agent 馬上看出來是工作流程漏了必填欄位（例如 `action URL`），補上之後再跑一次，開發環境裡的 8 個工作流程就通通順利建立並提交了。

![第 3 段配圖](./finish-the-last-mile-assets/image-3.webp)

只要 Agent 手上有足夠的脈絡，再加上能在安全環境裡反覆嘗試，它自己就能一路除錯收斂，直到跑出正確的結果。

## 用真實帳號完成端到端 QA

指令碼跟工作流程都搞定後，最後一步就是親自進瀏覽器，用真實帳號驗收功能：

1. **確認通知介面與開關**：以 Marcus Johnson 登入，確認左上角的通知鈴鐺運作正常，顯示「目前沒有新通知（all caught up）」。點齒輪進到通知偏好設定，確認註冊（enrollments）、討論提問、討論回覆的開關都有正確抓到。
2. **測試雙向互動通知**：
   * Marcus Johnson 開了一堂「Building REST APIs with Node」。
   * 切換到有選這門課的學生 Emma Wilson，在課程底下發問：「Why is this course so cool?」。
   * 切回 Marcus Johnson，鈴鐺立刻跳出 Emma Wilson 的提問通知，頭像也正常顯示，點下去能直接跳到留言位置。
   * Marcus 回覆留言之後切回 Emma，確認她也確實收到回覆通知。
3. **驗證偏好設定真的有用**：
   * Emma Wilson 把「討論回覆（discussion replies）」的通知關掉。
   * Marcus 再次留言回覆。
   * 切回 Emma，確認在偏好關掉的情況下，真的沒有再收到通知。

![第 4 段配圖](./finish-the-last-mile-assets/image-4.webp)

前面規劃時花的心思，在這個時候就顯出價值了：像是通知列這種核心 UI，當初做了高保真（high fidelity）原型，Agent 生出來的成品還原度就非常高；至於偏好設定跟清單這類次要介面，當初只用低保真（low fidelity）帶過，留給 Agent 發揮，最後也能收斂得漂漂亮亮。
