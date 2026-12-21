---
id: dram-latency-subarray-low-latency
title: "DRAM 延遲根源與次陣列低延遲設計"
subject: onur-computer-architecture
tier: 6
order: 23
status: draft
goal: "從 bitline／subarray／one-size-fits-all timing 解釋延遲，並比較 TL-DRAM、LISA、CROW、CLR-DRAM、SALP。"
digests:
  - "onur-comparch-fall2025-lecture8-memorylatency-afterlecture.1.part.md"
  - "onur-comparch-fall2025-lecture8-memorylatency-afterlecture.2.part.md"
prerequisites: 
  - learn/onur-computer-architecture/nodes/memory-technology-hierarchy-caches.md
steps: []
created: 2026-12-21
updated: 2026-12-21
---

# DRAM 延遲根源與次陣列低延遲設計

## Lesson

分析 DRAM 容量與頻寬大幅成長但延遲改善有限的兩大原因：面積導向的微架構與最差情況 timing。再比較 TL-DRAM、LISA、CROW、CLR-DRAM 與 SALP 等透過分割 bitline、subarray 與 row buffer 來降低延遲的設計。

## Steps

<!-- /nodes fills this ordered list — one link per step entry. -->
