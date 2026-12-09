---
subject: data-intensive
status: draft
path: concept-first
created: 2026-12-09
---

# ROADMAP — data-intensive

## Goal

深入理解資料密集系統的原理與取捨，作為系統設計面試與深度學習的基礎。

## Learning path

**Concept-first**：先建立資料系統的心智模型，再依序深入單機儲存與編碼、分散式複製與分割、正確性（交易與共識），最後是衍生資料（批次、串流與整合）。教材取自《Designing Data-Intensive Applications》，順序貼近原書 Part I → II → III，但切成 8 層 tier，由廣到專、由單機到分散式。

## How to use

Read the nodes in order. Each node is a Markdown container whose `steps` array sets the teaching order. Run `/nodes <subject>/<node-id>` to confirm a node and write its steps.

## Nodes

### Tier 1 — 心智模型：非功能需求

1. **[可靠性、可擴展性與可維護性](nodes/reliable-scalable-maintainable.md)**
   - Goal: 能用可靠性、可擴展性與可維護性三個非功能需求描述資料系統，並以負載參數與回應時間分布衡量效能。

### Tier 2 — 資料模型

2. **[資料模型與查詢語言](nodes/data-models-query-languages.md)**
   - Goal: 能依資料關係形狀在關聯式、文件與圖形模型間取捨，並比較宣告式與命令式查詢。

### Tier 3 — 單機儲存：引擎與分析

3. **[儲存引擎：B-Tree 與 LSM-Tree](nodes/storage-engines-btree-lsm.md)**
   - Goal: 能說明雜湊索引、SSTable/LSM-Tree 與 B-Tree 的讀寫權衡，並依工作負載選擇儲存引擎。

4. **[OLTP、資料倉儲與列式儲存](nodes/oltp-warehouse-columnar.md)**
   - Goal: 能區分 OLTP 與 OLAP 工作負載，說明資料倉儲、星型/雪花模式與列式儲存的壓縮與查詢優勢。

### Tier 4 — 編碼、結構演化與資料流

5. **[資料編碼、結構演化與資料流](nodes/encoding-evolution-dataflow.md)**
   - Goal: 能比較 JSON/Thrift/Protocol Buffers/Avro 的編碼與相容性規則，並說明資料庫、RPC、訊息三種資料流下的演進。

### Tier 5 — 複製

6. **[以領導者為基礎的複製](nodes/leader-based-replication.md)**
   - Goal: 能說明以領導者為基礎的複製、同步與非同步取捨、追隨者建立與容錯切換的風險。

7. **[複製延遲與一致性保證](nodes/replication-lag-consistency.md)**
   - Goal: 能辨識複製延遲造成的讀己之寫、單調讀與一致前綴異常，並選用對應的一致性保證。

8. **[多領導者、無領導者複製與並行寫入](nodes/multi-leader-leaderless.md)**
   - Goal: 能處理多領導者衝突、quorum 與讀取修復，並用 happens-before、版本向量與 CRDT 解決並行寫入。

### Tier 6 — 分割與交易

9. **[分割](nodes/partitioning.md)**
   - Goal: 能依鍵範圍或雜湊設計分割策略，處理偏斜與熱點，並說明次要索引分割、再平衡與請求路由。

10. **[交易、ACID 與弱隔離等級](nodes/transactions-acid-isolation.md)**
    - Goal: 能解釋 ACID 各自的意義與何時需要多物件交易，並辨識讀偏斜、更新遺失、寫偏斜與幻讀等弱隔離異常。

11. **[可序列化](nodes/serializability.md)**
    - Goal: 能比較實際序列執行、兩階段鎖定（2PL）與可序列化快照隔離（SSI）三種可序列化實作的成本與取捨。

### Tier 7 — 分散式一致性

12. **[分散式系統的故障、網路與時鐘](nodes/distributed-faults-clocks.md)**
    - Goal: 能說明部分失敗、不可靠網路、時鐘與行程暫停如何誤導分散式判斷，並用多數決、fencing 與系統模型因應。

13. **[線性一致性與因果順序](nodes/linearizability-causality.md)**
    - Goal: 能定義線性一致性與因果一致性，並說明 CAP、排序保證與 Lamport 時間戳記之間的關係。

14. **[全序廣播、共識與兩階段提交](nodes/total-order-consensus-2pc.md)**
    - Goal: 能說明全序廣播與共識的等價性、Paxos/Raft 的安全保證，以及兩階段提交（2PC/XA）的阻塞風險與協調服務。

### Tier 8 — 衍生資料：批次、串流與整合

15. **[用 Unix 工具與 MapReduce 做批次處理](nodes/batch-unix-mapreduce.md)**
    - Goal: 能用 Unix 工具與 MapReduce/HDFS 完成分散式批次處理，並理解 map、shuffle、reduce 的執行流程。

16. **[批次處理的聯結、偏斜與輸出](nodes/batch-joins-skew-outputs.md)**
    - Goal: 能處理批次聯結（reduce-side/map-side）、分組偏斜與輸出結構，並比較 Hadoop 與 MPP 資料庫、認識 dataflow 引擎。

17. **[串流處理：訊息系統、分割日誌與資料庫串流](nodes/stream-messaging-logs.md)**
    - Goal: 能說明事件、訊息代理與分割日誌（Kafka）的設計，並用變更資料擷取（CDC）與事件溯源讓資料庫成為串流來源。

18. **[處理串流：時間、聯結與容錯](nodes/stream-time-joins-fault-tolerance.md)**
    - Goal: 能處理串流的時間推理（事件時間、視窗）與三種串流聯結，並用微批次、檢查點與冪等寫入達成 effectively-once。

19. **[資料整合與拆解資料庫](nodes/data-integration-unbundling.md)**
    - Goal: 能區分系統紀錄與衍生資料，用單一全序推導衍生檢視，並說明「拆解資料庫」與端到端正確性。

20. **[做正確的事：資料的倫理](nodes/ethics-of-data.md)**
    - Goal: 能討論資料倫理：預測分析的偏誤、監控與隱私，以及規範與自我約束的取捨。

## Status

- [ ] Roadmap confirmed
- [ ] Node step lists written
- [ ] Articles written
