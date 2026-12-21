---
id: vector-and-data-level-parallelism
title: "向量架構與資料層級平行"
subject: compute-architecture
tier: 3
order: 8
status: draft
goal: "用 DAXPY、RV64V、convoy/chime、記憶體銀行與 gather-scatter 說明向量架構與迴圈平行。"
digests:
  - Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.8.part.md
  - Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.9.part.md
  - Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.25.part.md
prerequisites:
  - learn/compute-architecture/nodes/introduction-and-definition.md
  - learn/compute-architecture/nodes/memory-hierarchy-and-technology.md
steps: []
created: 2026-12-21
updated: 2026-12-21
---

# 向量架構與資料層級平行

## Lesson

向量架構用一條指令驅動多個資料元素，是 DLP 最經典的機器組織。這個 node 從 DAXPY 與 RV64V 出發，說明 convoy、chime、chaining、多通道、遮罩、記憶體銀行、跨步與 gather-scatter，並補上迴圈層級的相依性判斷與 DLP 的能源、TLB 議題。

## Steps

<!-- /nodes fills this ordered list — one link per step entry. -->
