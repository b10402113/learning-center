---
id: multi-leader-leaderless
title: "多領導者、無領導者複製與並行寫入"
subject: data-intensive
tier: 5
order: 8
status: draft
goal: "能處理多領導者衝突、quorum 與讀取修復，並用 happens-before、版本向量與 CRDT 解決並行寫入。"
digests:
  - Designing Data-Intensive Applications.6.part.md
  - Designing Data-Intensive Applications.7.part.md
prerequisites:
  - learn/data-intensive/nodes/leader-based-replication.md
steps: []
created: 2026-12-09
updated: 2026-12-09
---

# 多領導者、無領導者複製與並行寫入

## Lesson

多領導者與無領導者複製放寬了寫入路徑，卻換來衝突。這個 node 說明 quorum、讀取修復、hinted handoff，以及用版本向量與 CRDT 判斷並行、達成收斂。

## Steps

<!-- /nodes fills this ordered list — one link per step entry. -->
