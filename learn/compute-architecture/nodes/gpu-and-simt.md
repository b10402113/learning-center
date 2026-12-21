---
id: gpu-and-simt
title: "圖形處理器與 SIMT 執行"
subject: compute-architecture
tier: 3
order: 10
status: draft
goal: "用 CUDA、PTX、warp、分支與記憶體結構說明 GPU 的 SIMT 執行模型與近代架構創新。"
digests:
  - Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.8.part.md
prerequisites:
  - learn/compute-architecture/nodes/vector-and-data-level-parallelism.md
  - learn/compute-architecture/nodes/simd-extensions.md
steps: []
created: 2026-12-21
updated: 2026-12-21
---

# 圖形處理器與 SIMT 執行

## Lesson

GPU 是為大量資料平行工作設計的多執行緒 SIMD 處理器。這個 node 從 CUDA 執行緒階層與 PTX 虛擬指令集出發，說明 SIMT 模型、分支分歧、shared/global memory 結構，以及近代 GPU 的雙調度器、HBM 與多 GPU 互連創新。

## Steps

<!-- /nodes fills this ordered list — one link per step entry. -->
