---
id: datacenter-ipu-and-npu
title: "NVIDIA A100/T4、Graphcore IPU Bow 與 Samsung NPU"
subject: compute-architecture
tier: 5
order: 19
status: draft
goal: "比較資料中心 GPU、Graphcore IPU 與 Samsung NPU 的記憶體、稀疏化與功耗設計。"
digests:
  - Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.15.part.md
prerequisites:
  - learn/compute-architecture/nodes/gpu-and-simt.md
  - learn/compute-architecture/nodes/dsa-and-deep-neural-networks.md
steps: []
created: 2026-12-21
updated: 2026-12-21
---

# NVIDIA A100/T4、Graphcore IPU Bow 與 Samsung NPU

## Lesson

不同市場的 DNN 加速器用不同方式分配晶片面積與記憶體。這個 node 把 NVIDIA A100/T4 視為資料中心 GPU 加速器，對照 Graphcore IPU Bow 的 SRAM/BSP 模型與 Samsung NPU 的 TCM/稀疏化設計，並檢查它們如何符合 DSA 指導原則。

## Steps

<!-- /nodes fills this ordered list — one link per step entry. -->
