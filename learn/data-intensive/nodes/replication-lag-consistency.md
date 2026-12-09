---
id: replication-lag-consistency
title: "複製延遲與一致性保證"
subject: data-intensive
tier: 5
order: 7
status: draft
goal: "能辨識複製延遲造成的讀己之寫、單調讀與一致前綴異常，並選用對應的一致性保證。"
digests:
  - Designing Data-Intensive Applications.6.part.md
prerequisites:
  - learn/data-intensive/nodes/leader-based-replication.md
steps: []
created: 2026-12-09
updated: 2026-12-09
---

# 複製延遲與一致性保證

## Lesson

非同步複製會讓不同副本短暫不一致。這個 node 教你辨識複製延遲造成的三種讀取異常，以及在應用層或用交易換取哪些一致性保證。

## Steps

<!-- /nodes fills this ordered list — one link per step entry. -->
