# 打造軟體工廠的基礎設施選型：Inngest、Daytona 與 LangFuse 的實戰決策

要讓 AI agent 真正幫團隊寫 code，不能只把它當成終端機裡的工具，而是要打造成一條自動運轉的產線。

但當你動手把 Linear、GitHub 跟執行環境串在一起時，馬上會碰上一堆基礎設施難題：Linear 發出的 webhook 漏接怎麼辦？一次編輯連發好幾次回合怎麼去重？動輒半小時的任務跑到一半，如果伺服器重新部署，正在跑的任務會不會直接死掉？

這不是理論分析，而是一次真實的架構遷移：把整座軟體工廠從笨重的 GitHub Actions，搬到 Linear、Inngest、Daytona 與 Langfuse 的組合上。

---

## 調度器要解決的核心問題：為什麼需要 Durable Workflow？

協調器（調度器）是工廠的心臟，必須扛住這五件事：

![第 1 段配圖](./worked-decision-end-to-end-assets/image-1.webp)

1. **接住每一次觸發**：Linear 上的工單狀態改動或有人留言，必須確保啟動流程。
2. **處理重複觸發（Deduplication）**：Linear 和 GitHub 都會重發 webhook，一次改動可能送出好幾個事件，調度器必須自己去重。
3. **處理異常斷線與逾時**：如果 agent 或 runner 突然掛掉，系統要能感知、計算逾時，並決定要不要重試。
4. **併發控制（Concurrency）**：限制同時運行的 runner 數量，避免 agent 陷入無窮迴圈，把錢包跟機器打爆。
5. **掌握當前狀態與視覺化**：清楚知道每一步走到哪裡。

以前如果用「自架伺服器配 PostgreSQL」，代價高得嚇人：你得自己顧可用性、手寫逾時與清理機制；除非自己刻後台，否則只能用 SQL 慢慢撈狀態。

最致命的是**中途部署（deploy mid run）**。當伺服器重新啟動，那些還在等 runner 回報的長任務，就會瞬間變成沒人管的孤兒。

這正是持久化工作流（Durable Workflow）的強項。選用 Inngest，除了它能搞定去重、重試與併發控制，也是因為合夥人曾在該團隊負責 DevRel，對其可靠度有足夠的信任。

Inngest 的免費額度很寬裕（每月 5 萬次執行），日誌雖然只保留 24 小時，但這塊可以靠外掛的觀測平台補上。

---

## 關鍵觀念：Inngest 不跑程式碼，自架 Worker 的定位

用 Inngest 時要搞清楚：**Inngest 只出大腦管狀態，它本身不會跑你的應用程式碼**。

![第 2 段配圖](./worked-decision-end-to-end-assets/image-2.webp)

你的商業邏輯 code，必須跑在自己託管的機器上。這台伺服器雖然不大，但地位極高，因為所有最敏感的密鑰——GitHub Token、Linear API 金鑰、Webhook Secrets——全都放在這裡。

因此調度層由「Inngest + 一個小型函式宿主」組成。我們把 Connect Worker 架在 Fly.io 上，而不是 Vercel 或 Cloudflare 的 Serverless 容器。原因很單純：這個 Worker 需要完整的 Git 與本地檔案系統，一般 serverless 環境無法支援。

---

## Runner 選型：為什麼拋棄式沙盒比常駐 Worker 更好？

定好了協調器，接下來決定 code 在哪裡跑（Runner）。

目前常見方案有 Vercel Sandbox、Daytona、Fly Machines 等。以 Sandcastle 0.12 來說，它已經支援 Daytona 跟 Vercel。在成本上，模型 Token 的開銷遠大於機器運算費；搭配 Claude 訂閱的話，運算資源每跑一次其實只要幾美分。

但在架構上，任務該怎麼交給 Runner？主要有三條路：

![第 3 段配圖](./worked-decision-end-to-end-assets/image-3.webp)

1. **直接在長駐的 Worker 上跑**：讓掛在 Inngest 旁邊的小伺服器直接執行。但 agent 任務動輒長達 60 分鐘，如果 Worker 在途中重新部署，任務直接中斷，Inngest 只能重來。軟體工廠迭代很快、部署頻繁，這樣做天天在開天窗。
2. **把整段腳本丟進拋棄式 Runner（Throwaway Runner）**：每次起一個獨立環境。這樣不管調度伺服器怎麼部署，都不會干擾已經在跑的任務。缺點是 Runner 必須拿到有寫入權限的 Token，因為最後得把 code 推回 Git 倉庫。
3. **用整套打包好的 Agent 平台**：例如 Claude Managed Agents 或 Claude Code Cloud。

最後選了方案二。雖然曾有人建議用 Tigris 等較複雜的方案來控管權限，但直接用拋棄式環境加上明確的權限切換最乾脆。平台方面，作者挑了 Daytona，順便把過去留下的帳戶額度用掉。

在工單整合上，工廠直接包裝成 Linear Agent App。這讓 agent 成為 Linear 裡的第一等公民，能直接被指派 Issue，徹底取代過去在 GitHub 靠 label 觸發的陽春作法。

---

## 拋棄式沙盒的副作用：日誌消失與 LangFuse 的必要性

選用 Daytona 這類拋棄式沙盒，馬上會帶來一個副作用：**沙盒關閉就銷毀，裡面的 log 跟著蒸發**。

![第 4 段配圖](./worked-decision-end-to-end-assets/image-4.webp)

我們要定期覆盤，分析 agent 每一次的對話與步驟，才能持續改進 prompt。如果只靠 Daytona 的預設機制，沙盒跑完被刪除，軌跡就全沒了，事後根本沒法查。

所以，外掛可觀測性（Observability）平台是硬需求。這裡選用 Langfuse：

* **成本考量**：Langfuse 雲端 Hobby 方案每月提供 5 萬 Units、30 天紀錄。換算下來，每天大概只能支撐 5 到 8 次完整的 agent 任務，額度算緊繃。
* **因應方式**：如果不想被定價綁住，Langfuse 可以自己開源自架；如果公司本來就有 Datadog、Grafana 或 Honeycomb，也能直接把資料轉過去。為了初期建置速度，這裡選擇直接買單託管版，省去管資料庫的力氣。

---

## 架構定案與邊界劃分

收尾時，還有兩個關鍵的結構決定：

* **工廠的程式碼必須獨立於業務專案之外**：軟體工廠是獨立的內部服務，要有能力把多個專案 Repo 同時拉進同一個沙盒。這樣單一 agent 才能處理跨專案改動，而不是被綁死在單一倉庫裡。
* **機密資訊與狀態分離**：Worker 維持無狀態（Stateless），長效 Secret 集中保管；Runner 只在跑任務時拿到必要的臨時金鑰。

最後整座工廠的藍圖定案：揮別傳統 GitHub Actions，由 **Linear** 負責工單與派工、**Inngest** 充當狀態調度大腦、**Fly.io Connect Worker** 負責安全與環境媒介、**Daytona** 提供獨立隔離的沙盒，再用 **Langfuse** 把拋棄式環境下的日誌全數截留備查。

![第 5 段配圖](./worked-decision-end-to-end-assets/image-5.webp)
