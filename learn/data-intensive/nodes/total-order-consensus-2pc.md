---
id: total-order-consensus-2pc
title: "全序廣播、共識與兩階段提交"
subject: data-intensive
tier: 7
order: 14
status: draft
goal: "能說明全序廣播與共識的等價性、Paxos/Raft 的安全保證，以及兩階段提交（2PC/XA）的阻塞風險與協調服務。"
digests:
  - Designing Data-Intensive Applications.11.part.md
prerequisites:
  - learn/data-intensive/nodes/linearizability-causality.md
  - learn/data-intensive/nodes/transactions-acid-isolation.md
steps: []
created: 2026-12-09
updated: 2026-12-09
---

# 全序廣播、共識與兩階段提交

## Lesson

許多分散式難題最終都歸結為共識。這個 node 說明全序廣播與共識的等價、容錯共識演算法的安全機制，以及分散式交易的兩階段提交與協調服務。

## Steps

<!-- /nodes fills this ordered list — one link per step entry. -->
