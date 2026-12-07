# 重構軟體工廠的基礎架構：Inngest、Daytona 與 LangFuse 的真實選型決策

當你打算讓 AI Agent 自動讀工單、抓程式碼、改完再送 PR 時，很快就會發現最麻煩的不是寫提示詞，而是後面的基礎架構。

單靠 GitHub Actions 拼湊，或是自己架一台伺服器配 PostgreSQL，遇到極端狀況馬上就會翻車。

想打造一座穩固的軟體工廠，必須替三大核心組件找到好解法：負責排程與狀態的編排器（Orchestrator）、跑程式碼的執行環境（Runner），以及記錄過程供日後檢討的可觀測性平台（Observability Platform）。

這是一次把軟體工廠從 GitHub Actions 遷往 Inngest、Daytona 與 LangFuse 的實戰選型紀錄，裡面包含了具體的取捨與踩坑血淚史。

---

## 編排器（Orchestrator）：為什麼自架伺服器撐不住？

編排器負責協調整個流程。在實戰中，它必須擺平五個麻煩問題：

1. **接住所有事件**：像 Linear 這類工具發 Webhook 來時，編排器必須確保每次變更都有收到並啟動流程。
2. **處理重複觸發（Deduplication）**：Linear 跟 GitHub 都可能因為網路卡頓重發 Webhook。沒有去重機制，單一工單就會被重複跑好幾次。
3. **處理死掉的 Agent 與 Runner**：環境當機或 Agent 沒反應時，編排器要能抓逾時並決定要不要重試。
4. **控制並行數量（Concurrency）**：必須限制同時運作的 Runner 數量，免得 Agent 陷入無窮迴圈把資源耗光。
5. **掌握目前狀態（State Visibility）**：隨時都要清楚知道流程正停在第幾步。

### 自架伺服器搭配資料庫的代價

要是自己架伺服器配 PostgreSQL 來管狀態，維運包袱全在自己身上：你得自己顧主機的可用性，還得自己寫機制清理卡死的孤兒任務。

除非花時間刻後台介面，否則只能用 SQL 指令配額外的監控工具排查問題，查起來極度痛苦。

最致命的痛點在於**部署衝突**。工廠初期的程式碼會頻繁更新部署。如果伺服器正等著一個跑很久的 Runner，這時候只要重新部署，那個步驟就直接斷線變成孤兒。

### 導入 Inngest 與架構拆分

為了解決這些問題，持久化工作流產品是更好的解法，這裡選用了 Inngest。

Inngest 的免費方案提供每月 50,000 次執行，追蹤紀錄與日誌保留 24 小時。因為後面會接專門的監控平台，24 小時的限制完全能接受。

而且選 Inngest 還有個信任因素——合夥人 Joel 當過 Inngest 的開發者關係工程師，對底層細節摸得很透。

但這時必須搞懂一個關鍵：**Inngest 本身不幫你跑程式碼**。

Inngest 就像大腦跟記憶體，只管狀態調度與事件重試。實際的程式碼必須跑在你自己託管的主機上（走 `serve` 或 `connect` 模式）。

同時，GitHub Token、Linear API Key 這些機密金鑰，也全放在這台主機裡。

![第 1 段配圖](./worked-decision-end-to-end-assets/image-1.webp)

最後編排器拆成「Inngest + 自架小型 Worker」。這台 Worker 最終架在 Fly.io 上當 Connect Worker。

因為工作流程要打 Git 指令跟動本機檔案，如果丟去 Vercel 或 Cloudflare 這類無伺服器環境，通常拿不到完整的檔案系統支援。

---

## 執行環境（Runner）：三種架構路線與 Daytona 的抉擇

搞定編排器後，輪到 Runner 的選型。Runner 是 Agent 抓專案、跑測試、改 code 的沙盒。

Sandcastle 0.12 本身就支援多種環境，候選名單有 Vercel Sandbox、Daytona 跟 Fly.io。

以成本來說，模型的 Token 費遠高於機器費。用訂閱制 Token 的話，每場任務的運算費其實只有幾美分，所以機器單價不是重點，關鍵在於**任務怎麼派發給 Runner**。

這裡有三條路線可以走：

![第 2 段配圖](./worked-decision-end-to-end-assets/image-2.webp)

* **路線 A：直接在 Worker 上跑 Sandcastle**  
  讓 Fly.io 上的 Worker 兼差當 Runner。問題是 Agent 任務可能跑長達 60 分鐘；這期間只要重開 Worker，跑到一半的任務就死給你看，Inngest 只能整場重來。初期天天要改版，這樣做只會整死自己。
* **路線 B：把整個腳本丟進拋棄式沙盒（Throwaway Runner）**  
  Worker 只負責指派工作，把任務整包丟進獨立的一次性 Runner 跑。這樣隨時部署編排器，都不會動到執行中的任務。代價是這個 Runner 必須拿到 Git 寫入 Token，才能把改動推回 GitHub。
* **路線 C：使用全託管的套裝 Agent 平台**  
  像是 Claude Managed Agents 或 Claude Code Cloud。

權衡部署的穩定性後，路線 B 明顯勝出。雖然研究時有人建議串 Tigris 這類儲存工具來防 Token 外洩，但初期架構先求穩，不需要過度工程化。

廠商選擇方面，雖然 Fly.io 配 Worker 最有一致性，但最後挑了 **Daytona**，一部分也是因為手邊剛好有現成額度可用。萬一 Runner 卡死沒反應，就由編排器的逾時機制直接砍掉。

---

## Linear 整合：將 Agent 變成團隊的第一公民

在前端觸發這塊，以前常靠 GitHub 貼標籤來啟動任務，但用起來很不直覺。

換到 Linear 後，可以把工廠包裝成「Linear Agent App」。在 Linear 的邏輯裡，Agent 就是團隊正式成員，工單可以像派給同事一樣直接 Delegate 給它。

大家還能在工單介面按按鈕給反饋，互動起來順暢非常多。

---

## 可觀測性（Observability）：拋棄式沙盒帶來的日誌黑洞

選好編排器與 Runner 後，最容易被遺忘也最致命的環節就是可觀測性。

團隊得看 Linear 的 Session、Inngest Dashboard 跟 Daytona 噴出的日誌。這些數據非常重要；要改進 Agent 的表現，就必須經常覆盤那些成功與失敗的案例。

但**Daytona 的沙盒是用完即丟的**。任務一結束，Runner 立刻銷毀，裡面的日誌全跟著灰飛煙滅。沒接獨立收集機制的話，事後根本沒東西可以覆盤。

![第 3 段配圖](./worked-decision-end-to-end-assets/image-3.webp)

所以外掛可觀測性平台是絕對的剛性需求：

* **LangFuse 免費額度的考驗**：LangFuse Hobby 方案每月提供 50,000 單位與 30 天歷史紀錄。以每天跑 5 到 8 次任務來說，這個額度滿緊繃的，稍微多跑幾次就會撞牆。
* **自架 vs. 買現成服務**：LangFuse 能自架。如果公司本來就有 Datadog、Grafana 或 Honeycomb，也能把紀錄導過去。但為了趕快上線，初期決定直接花錢買 LangFuse SaaS，省下養資料庫的麻煩。

---

## 落地實作的隱藏考量

在拍板整體規格時，還有幾個重要的實作細節要敲定：

* **工廠程式碼放哪裡**：工廠自己的程式碼**不要**跟業務專案塞在同一個 Repository。它應該獨立放在專屬的 Private Repo。因為公司通常有好幾個專案，工廠必須能把不同專案拉進同一個沙盒修改與提交，才不會被單一 Monorepo 綁死。
* **憑證與無狀態 Worker**：Fly.io 上的 Worker 保持無狀態，長效 Secret 與憑證全靠環境變數注入。Worker 只負責當轉運站，在開拋棄式沙盒時把權限帶進去。
* **遷移與測試策略**：從原本 GitHub Actions 的舊架構換過來時，不要一口氣全面切換。一個任務一個任務慢慢換，逐步驗證才安全。

---

## 最終架構藍圖

盤點並取捨之後，軟體工廠的最終樣貌長這樣：

![第 4 段配圖](./worked-decision-end-to-end-assets/image-4.webp)

* **工單與觸發層**：Linear（透過 Linear Agent App 把任務指派給 Agent）。
* **狀態與編排層**：Inngest（管重試、去重與事件）+ 架在 Fly.io 的 Connect Worker（處理 Git 與本地檔案）。
* **隔離執行層**：Daytona（用拋棄式沙盒跑 Sandcastle，避免部署時打斷長任務）。
* **追蹤與覆盤層**：LangFuse（收集即時日誌與 Token 消耗，解決沙盒銷毀後日誌消失的問題）。

把軟體工廠從 GitHub Actions 搬出來，換來的是不再被部署打斷的長任務執行力、清楚的重試機制，以及完整的紀錄追蹤鏈。

理清這套相依關係後，接下來只要開好 Issue，就能把整套基礎設施一項項架起來了。
