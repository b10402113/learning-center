---
id: distributed-faults-clocks
title: "分散式系統的故障、網路與時鐘"
subject: data-intensive
tier: 7
order: 12
status: draft
goal: "能說明部分失敗、不可靠網路、時鐘與行程暫停如何誤導分散式判斷，並用多數決、fencing 與系統模型因應。"
digests:
  - Designing Data-Intensive Applications.9.part.md
  - Designing Data-Intensive Applications.10.part.md
prerequisites:
  - learn/data-intensive/nodes/leader-based-replication.md
steps: []
created: 2026-12-09
updated: 2026-12-09
---

# 分散式系統的故障、網路與時鐘

## Lesson

分散式系統最難的不是連線，而是不確定：封包會丟、時鐘會跳、行程會停。這個 node 建立部分失敗、不可靠網路與時鐘的心智模型，並說明多數決、fencing token 與系統模型如何因應。

## Steps

<!-- /nodes fills this ordered list — one link per step entry. -->
