---
id: simd-vector-architecture
title: "SIMD 向量架構"
subject: onur-computer-architecture
tier: 3
order: 11
status: draft
goal: "用 Flynn 分類、vector processor、bank conflict、stripmine／gather-scatter 與 SIMD 擴充解釋資料平行。"
digests:
  - "2025-05-03-Digital Design and Computer Arch. - L18_ SIMD Architectures (Spring 2025).md"
  - "2025-05-09-Digital Design and Computer Arch. - L19_ GPU Architectures (Spring 2025).md"
  - "onur-comparch-fall2025-lecture29a-simd-afterlecture.1.part.md"
  - "onur-comparch-fall2025-lecture29a-simd-afterlecture.2.part.md"
prerequisites: 
  - learn/onur-computer-architecture/nodes/multicycle-pipelined-precise-exceptions.md
steps: []
created: 2026-12-21
updated: 2026-12-21
---

# SIMD 向量架構

## Lesson

以 Flynn 分類與時間／空間對偶切入資料平行，說明 vector register、VLEN／VSTR／VMASK、stripmining 與 gather/scatter。並用 memory banking、stride 與 bank conflict 解釋向量存取何時能維持滿頻寬，最後連到現代 CPU 的 SIMD 指令集。

## Steps

<!-- /nodes fills this ordered list — one link per step entry. -->
