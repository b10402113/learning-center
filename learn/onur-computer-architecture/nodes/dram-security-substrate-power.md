---
id: dram-security-substrate-power
title: "DRAM 安全基板與功率模型"
subject: onur-computer-architecture
tier: 6
order: 25
status: draft
goal: "說明 D-RaNGe、QUAC-TRNG、latency PUF、CODIC、ChargeCache 與 VAMPIRE 如何再利用 DRAM 物理現象。"
digests:
  - "onur-comparch-fall2025-lecture8-memorylatency-afterlecture.6.part.md"
  - "onur-comparch-fall2025-lecture8-memorylatency-afterlecture.7.part.md"
  - "onur-comparch-fall2025-lecture8-memorylatency-afterlecture.8.part.md"
  - "onur-comparch-fall2025-lecture9a-memorylatency-ii-afterlecture.2.part.md"
  - "onur-comparch-fall2025-lecture9a-memorylatency-ii-afterlecture.3.part.md"
  - "onur-comparch-fall2025-lecture9a-memorylatency-ii-afterlecture.4.part.md"
prerequisites: 
  - learn/onur-computer-architecture/nodes/dram-latency-subarray-low-latency.md
  - learn/onur-computer-architecture/nodes/better-than-worst-case-dram.md
steps: []
created: 2026-12-21
updated: 2026-12-21
---

# DRAM 安全基板與功率模型

## Lesson

把 DRAM 的隨機延遲失效與資料保留現象轉成安全與效能資源：說明 latency PUF、D-RaNGe、QUAC-TRNG、CODIC 與 ChargeCache 的原理。並介紹 VAMPIRE 如何以量測描述真實 DRAM 的資料相依與結構相依功率，最後回到 Solar-DRAM 與降低延遲的整體原則。

## Steps

<!-- /nodes fills this ordered list — one link per step entry. -->
