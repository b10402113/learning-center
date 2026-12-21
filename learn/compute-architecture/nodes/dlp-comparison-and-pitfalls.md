---
id: dlp-comparison-and-pitfalls
title: "GPU、向量與 SIMD 的比較及謬誤"
subject: compute-architecture
tier: 3
order: 11
status: draft
goal: "用 Roofline 與實際案例比較 GPU、向量與 SIMD，並辨識 DLP 的常見迷思與陷阱。"
digests:
  - Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.9.part.md
prerequisites:
  - learn/compute-architecture/nodes/vector-and-data-level-parallelism.md
  - learn/compute-architecture/nodes/simd-extensions.md
  - learn/compute-architecture/nodes/gpu-and-simt.md
steps: []
created: 2026-12-21
updated: 2026-12-21
---

# GPU、向量與 SIMD 的比較及謬誤

## Lesson

把 GPU、向量處理器與多媒體 SIMD 放在同一張比較表上，差異才會清楚。這個 node 用嵌入式與伺服器 GPU 案例、Core i7 對照與 Roofline 圖，整理三者的異同，並逐一拆解常見的 DLP 迷思與陷阱。

## Steps

<!-- /nodes fills this ordered list — one link per step entry. -->
