---
id: serializability
title: "可序列化"
subject: data-intensive
tier: 6
order: 11
status: draft
goal: "能比較實際序列執行、兩階段鎖定（2PL）與可序列化快照隔離（SSI）三種可序列化實作的成本與取捨。"
digests:
  - Designing Data-Intensive Applications.8.part.md
prerequisites:
  - learn/data-intensive/nodes/transactions-acid-isolation.md
steps: []
created: 2026-12-09
updated: 2026-12-09
---

# 可序列化

## Lesson

可序列化是隔離性的黃金標準，但代價不低。這個 node 比較三種實作路線：單執行緒序列執行、兩階段鎖定與樂觀的可序列化快照隔離。

## Steps

<!-- /nodes fills this ordered list — one link per step entry. -->
