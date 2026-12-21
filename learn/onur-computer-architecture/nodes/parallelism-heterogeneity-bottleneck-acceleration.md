---
id: parallelism-heterogeneity-bottleneck-acceleration
title: "平行性、異質性與瓶頸加速"
subject: onur-computer-architecture
tier: 3
order: 13
status: draft
goal: "用 critical section、bottleneck、utility、data marshaling 與非對稱核心解釋異質多核加速。"
digests:
  - "onur-comparch-fall2025-lecture26a-parallelism-heterogeneity-bottleneck-acceleration-afterlecture.1.part.md"
  - "onur-comparch-fall2025-lecture26a-parallelism-heterogeneity-bottleneck-acceleration-afterlecture.2.part.md"
  - "onur-comparch-fall2025-lecture26a-parallelism-heterogeneity-bottleneck-acceleration-afterlecture.3.part.md"
  - "onur-comparch-fall2025-lecture26a-parallelism-heterogeneity-bottleneck-acceleration-afterlecture.4.part.md"
  - "onur-comparch-fall2025-lecture26b-parallelism-heterogeneity-bottleneck-acceleration-ii-afterlecture.md"
prerequisites: 
  - learn/onur-computer-architecture/nodes/superscalar-branch-prediction.md
steps: []
created: 2026-12-21
updated: 2026-12-21
---

# 平行性、異質性與瓶頸加速

## Lesson

從關鍵區段、瓶頸與 lagging thread 的觀點定義多執行緒系統中的加速機會，介紹 ACS、BIS、UBA 與 data marshaling。並說明異質核心如何依工作階段分配資源以提升效能與能效，以及頻率提升與資源縫合等設計選項。

## Steps

<!-- /nodes fills this ordered list — one link per step entry. -->
