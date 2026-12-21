---
id: flash-read-retry-3d-nand-sanitization
title: "Flash 讀重試、3D NAND 與資料抹除"
subject: onur-computer-architecture
tier: 7
order: 32
status: draft
goal: "分析 WARM／HeatWatch／PR2／AR2 與 Evanesco／SecureSSD 的可靠度、延遲與安全刪除取捨。"
digests:
  - "onur-comparch-fall2025-lecture17-flashmemory_ssd-ii-afterlecture.4.part.md"
  - "onur-comparch-fall2025-lecture17-flashmemory_ssd-ii-afterlecture.5.part.md"
  - "onur-comparch-fall2025-lecture17-flashmemory_ssd-ii-afterlecture.6.part.md"
  - "onur-comparch-fall2025-lecture17-flashmemory_ssd-ii-afterlecture.7.part.md"
  - "onur-comparch-fall2025-lecture17-flashmemory_ssd-ii-afterlecture.8.part.md"
prerequisites: 
  - learn/onur-computer-architecture/nodes/nand-flash-errors-retention.md
steps: []
created: 2026-12-21
updated: 2026-12-21
---

# Flash 讀重試、3D NAND 與資料抹除

## Lesson

延續 flash 可靠度，介紹 WARM 與 HeatWatch 如何利用寫入熱度與自我恢復溫度模型來延長壽命。接著分析 read-retry 延遲與 PR2／AR2 的管線化與自適應做法，最後以 Evanesco／SecureSSD 討論安全刪除在 erase-before-write 限制下的設計。

## Steps

<!-- /nodes fills this ordered list — one link per step entry. -->
