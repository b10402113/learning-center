---
id: memory-interference-predictable-performance
title: "記憶體干擾控制與可預測效能"
subject: onur-computer-architecture
tier: 5
order: 22
status: draft
goal: "用 MCP、FST、MISE、ASM、A2C、A-DRM、FLIN 與 SMS／DASH 控制干擾並提供 slowdown 保證。"
digests:
  - "onur-comparch-fall2025-lecture10b-memorycontrollers-servicequality-afterlecture.4.part.md"
  - "onur-comparch-fall2025-lecture10b-memorycontrollers-servicequality-afterlecture.5.part.md"
  - "onur-comparch-fall2025-lecture11-memorycontrollers-servicequality-ii-afterlecture.1.part.md"
  - "onur-comparch-fall2025-lecture11-memorycontrollers-servicequality-ii-afterlecture.2.part.md"
  - "onur-comparch-fall2025-lecture11-memorycontrollers-servicequality-ii-afterlecture.3.part.md"
prerequisites: 
  - learn/onur-computer-architecture/nodes/memory-controllers-qos-scheduling.md
steps: []
created: 2026-12-21
updated: 2026-12-21
---

# 記憶體干擾控制與可預測效能

## Lesson

從 STREAM 與 RANDOM 的干擾範例出發，介紹四類干擾控制手法：排程、資料映射、來源節流與執行緒映射。並以 MISE、ASM、A2C、A-DRM 與 FLIN 等系統說明如何估計 slowdown 並提供可預測效能與公平性。

## Steps

<!-- /nodes fills this ordered list — one link per step entry. -->
