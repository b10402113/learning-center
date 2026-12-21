---
id: multicycle-pipelined-precise-exceptions
title: "多週期、管線化與精確例外"
subject: onur-computer-architecture
tier: 2
order: 6
status: draft
goal: "設計多週期 FSM 與五級管線，處理 hazard 並維持精確例外狀態。"
digests:
  - "2025-03-28-Digital Design and Computer Arch. - L11_ Multi-Cycle and Pipelined Processor Design (Spring 2025).md"
  - "2025-03-29-Digital Design and Computer Arch. - L12_ Pipelined Processor Design II (Spring 2025).md"
  - "2025-04-03-Digital Design and Computer Arch. - L13_ Precise Exceptions (Spring 2025).md"
prerequisites: 
  - learn/onur-computer-architecture/nodes/isa-microarchitecture-dataflow-single-cycle.md
steps: []
created: 2026-12-21
updated: 2026-12-21
---

# 多週期、管線化與精確例外

## Lesson

先以有限狀態機設計多週期處理器，讓不同指令使用不同週期數並重用硬體資源。再引入管線重疊指令執行，處理結構、資料與控制 hazard，最後用 reorder buffer 解釋精確例外所需的順序提交。

## Steps

<!-- /nodes fills this ordered list — one link per step entry. -->
