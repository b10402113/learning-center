---
id: simd-extensions
title: "多媒體 SIMD 指令集擴充"
subject: compute-architecture
tier: 3
order: 9
status: draft
goal: "比較 SIMD 與向量架構，並說明 x86 SIMD 演進與 Roofline 效能模型。"
digests:
  - Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.8.part.md
prerequisites:
  - learn/compute-architecture/nodes/vector-and-data-level-parallelism.md
steps: []
created: 2026-12-21
updated: 2026-12-21
---

# 多媒體 SIMD 指令集擴充

## Lesson

多媒體 SIMD 把窄資料型別放進寬 ALU，和向量架構相似卻少了向量長度、跨步與遮罩暫存器。這個 node 比較兩者的差異與 x86 SIMD 的演進，並用 Roofline 模型把峰值運算、記憶體頻寬與算術強度連在一起。

## Steps

<!-- /nodes fills this ordered list — one link per step entry. -->
