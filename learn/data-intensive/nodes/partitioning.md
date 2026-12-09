---
id: partitioning
title: "分割"
subject: data-intensive
tier: 6
order: 9
status: draft
goal: "能依鍵範圍或雜湊設計分割策略，處理偏斜與熱點，並說明次要索引分割、再平衡與請求路由。"
digests:
  - Designing Data-Intensive Applications.7.part.md
prerequisites:
  - learn/data-intensive/nodes/leader-based-replication.md
steps: []
created: 2026-12-09
updated: 2026-12-09
---

# 分割

## Lesson

資料量大到單機放不下時，就得分割。這個 node 說明鍵範圍與雜湊分割、偏斜與熱點的處理、次要索引如何分割，以及再平衡與請求路由。

## Steps

<!-- /nodes fills this ordered list — one link per step entry. -->
