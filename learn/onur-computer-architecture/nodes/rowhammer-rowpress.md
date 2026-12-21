---
id: rowhammer-rowpress
title: "RowHammer 與 RowPress"
subject: onur-computer-architecture
tier: 6
order: 27
status: draft
goal: "解釋 read disturbance 機制、攻擊與 TRR／PARA／BlockHammer／SMD 緩解，並區分 RowHammer 與 RowPress。"
digests:
  - "onur-comparch-fall2025-lecture12-memoryrobustness-i-afterlecture.1.part.md"
  - "onur-comparch-fall2025-lecture12-memoryrobustness-i-afterlecture.2.part.md"
  - "onur-comparch-fall2025-lecture12-memoryrobustness-i-afterlecture.3.part.md"
  - "onur-comparch-fall2025-lecture12-memoryrobustness-i-afterlecture.4.part.md"
  - "onur-comparch-fall2025-lecture13-memoryrobustness-ii-afterlecture_1.1.part.md"
  - "onur-comparch-fall2025-lecture13-memoryrobustness-ii-afterlecture_1.2.part.md"
prerequisites: 
  - learn/onur-computer-architecture/nodes/memory-technology-hierarchy-caches.md
  - learn/onur-computer-architecture/nodes/memory-data-retention-refresh.md
steps: []
created: 2026-12-21
updated: 2026-12-21
---

# RowHammer 與 RowPress

## Lesson

介紹 RowHammer 如何從單純的 DRAM 可靠度缺陷演變成跨平台的系統安全漏洞，並整理攻擊與 TRR、PARA、BlockHammer、SMD 等防禦。接著區分 RowPress 的長時間開列機制，理解 read disturbance 現象與緩解策略為何需要持續更新。

## Steps

<!-- /nodes fills this ordered list — one link per step entry. -->
