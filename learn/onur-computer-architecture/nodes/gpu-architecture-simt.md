---
id: gpu-architecture-simt
title: "GPU 架構與 SIMT"
subject: onur-computer-architecture
tier: 3
order: 12
status: draft
goal: "解釋 SIMT／warp、分支分歧、warp 排程與 GPU 記憶體頻寬需求。"
digests:
  - "2025-05-09-Digital Design and Computer Arch. - L19_ GPU Architectures (Spring 2025).md"
  - "2025-05-10-Digital Design and Comp. Arch. - L20_ GPU Arch. II & Memory Overview and Technology (Spring 2025).md"
  - "onur-comparch-fall2025-lecture29b-gpu-afterlecture.1.part.md"
  - "onur-comparch-fall2025-lecture29b-gpu-afterlecture.2.part.md"
  - "onur-comparch-fall2025-lecture29b-gpu-afterlecture.3.part.md"
prerequisites: 
  - learn/onur-computer-architecture/nodes/simd-vector-architecture.md
steps: []
created: 2026-12-21
updated: 2026-12-21
---

# GPU 架構與 SIMT

## Lesson

區分 GPU 的程式模型與硬體執行模型，解釋 SPMD 執行緒如何由硬體分組成 warp 並映射到 SIMD lanes。進一步分析分支分歧、動態 warp 合併、latency hiding 與 GPU 對記憶體頻寬的需求。

## Steps

<!-- /nodes fills this ordered list — one link per step entry. -->
