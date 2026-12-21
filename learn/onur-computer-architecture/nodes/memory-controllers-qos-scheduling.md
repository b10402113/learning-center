---
id: memory-controllers-qos-scheduling
title: "記憶體控制器與 QoS 排程"
subject: onur-computer-architecture
tier: 5
order: 21
status: draft
goal: "比較 FCFS／FR-FCFS／open row、STFM／PAR-BS／ATLAS／TCM／BLISS／PAMS 與 SMD／ML 控制器。"
digests:
  - "onur-comparch-fall2025-lecture9b-memorycontrollers-afterlecture.md"
  - "onur-comparch-fall2025-lecture10a-memorycontrollers-ii-afterlecture.md"
  - "onur-comparch-fall2025-lecture10b-memorycontrollers-servicequality-afterlecture.1.part.md"
  - "onur-comparch-fall2025-lecture10b-memorycontrollers-servicequality-afterlecture.2.part.md"
  - "onur-comparch-fall2025-lecture10b-memorycontrollers-servicequality-afterlecture.3.part.md"
prerequisites: 
  - learn/onur-computer-architecture/nodes/memory-technology-hierarchy-caches.md
steps: []
created: 2026-12-21
updated: 2026-12-21
---

# 記憶體控制器與 QoS 排程

## Lesson

先說明記憶體控制器面對的時序限制、refresh、row buffer 與 power mode，以及 FCFS／FR-FCFS 的取捨。再比較多執行緒與多應用下的 QoS 排程器（STFM、PAR-BS、ATLAS、TCM、BLISS、PAMS），並介紹 Self-Managing DRAM 與學習式控制器。

## Steps

<!-- /nodes fills this ordered list — one link per step entry. -->
