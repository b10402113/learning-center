---
id: transactions-acid-isolation
title: "交易、ACID 與弱隔離等級"
subject: data-intensive
tier: 6
order: 10
status: draft
goal: "能解釋 ACID 各自的意義與何時需要多物件交易，並辨識讀偏斜、更新遺失、寫偏斜與幻讀等弱隔離異常。"
digests:
  - Designing Data-Intensive Applications.7.part.md
  - Designing Data-Intensive Applications.8.part.md
prerequisites:
  - learn/data-intensive/nodes/storage-engines-btree-lsm.md
steps: []
created: 2026-12-09
updated: 2026-12-09
---

# 交易、ACID 與弱隔離等級

## Lesson

交易把一堆讀寫包成一個可提交或中止的單位，簡化錯誤處理。這個 node 解釋 ACID 的真實含義，並逐一拆解弱隔離等級會漏掉的並行異常。

## Steps

<!-- /nodes fills this ordered list — one link per step entry. -->
