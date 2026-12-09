---
id: leader-based-replication
title: "以領導者為基礎的複製"
subject: data-intensive
tier: 5
order: 6
status: draft
goal: "能說明以領導者為基礎的複製、同步與非同步取捨、追隨者建立與容錯切換的風險。"
digests:
  - Designing Data-Intensive Applications.6.part.md
prerequisites:
  - learn/data-intensive/nodes/reliable-scalable-maintainable.md
steps: []
created: 2026-12-09
updated: 2026-12-09
---

# 以領導者為基礎的複製

## Lesson

複製是分散式資料的起點，用來提升可用性與讀取吞吐。這個 node 聚焦以領導者為基礎的複製：寫入如何傳播、同步與非同步怎麼取捨、切換領導者又有哪些風險。

## Steps

<!-- /nodes fills this ordered list — one link per step entry. -->
