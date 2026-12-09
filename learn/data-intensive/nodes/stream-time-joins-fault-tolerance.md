---
id: stream-time-joins-fault-tolerance
title: "處理串流：時間、聯結與容錯"
subject: data-intensive
tier: 8
order: 18
status: draft
goal: "能處理串流的時間推理（事件時間、視窗）與三種串流聯結，並用微批次、檢查點與冪等寫入達成 effectively-once。"
digests:
  - Designing Data-Intensive Applications.14.part.md
  - Designing Data-Intensive Applications.15.part.md
prerequisites:
  - learn/data-intensive/nodes/stream-messaging-logs.md
steps: []
created: 2026-12-09
updated: 2026-12-09
---

# 處理串流：時間、聯結與容錯

## Lesson

串流的難點在時間與容錯。這個 node 說明事件時間與處理時間的落差、視窗與三種串流聯結，以及如何讓串流處理在故障後仍 effectively-once。

## Steps

<!-- /nodes fills this ordered list — one link per step entry. -->
