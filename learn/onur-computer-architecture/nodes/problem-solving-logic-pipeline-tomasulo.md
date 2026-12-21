---
id: problem-solving-logic-pipeline-tomasulo
title: "解題工作坊 I：邏輯、FSM、管線與 Tomasulo"
subject: onur-computer-architecture
tier: 8
order: 33
status: draft
goal: "在 FSM／Boolean、管線、Tomasulo、SIMD／systolic／VLIW／cache 反推題中演練架構推理。"
digests:
  - "2025-07-18-Digital Design & Comp. Arch_ L26_ Problem Solving I (Spring 2025).md"
  - "2025-07-25-Digital Design & Comp. Arch_ L27_ Problem Solving II (Spring 2025).md"
  - "2025-07-25-Digital Design & Comp. Arch_ L28_ Problem Solving III (Spring 2025).md"
prerequisites: 
  - learn/onur-computer-architecture/nodes/sequential-logic-hdl-timing-verification.md
  - learn/onur-computer-architecture/nodes/von-neumann-isa.md
  - learn/onur-computer-architecture/nodes/multicycle-pipelined-precise-exceptions.md
  - learn/onur-computer-architecture/nodes/out-of-order-execution-load-store.md
steps: []
created: 2026-12-21
updated: 2026-12-21
---

# 解題工作坊 I：邏輯、FSM、管線與 Tomasulo

## Lesson

以考古題形式演練 Boolean 化簡、FSM、Verilog、MIPS 組語、管線 cycle 計算與 Tomasulo 狀態反推。並串起 vector、systolic、VLIW、cache 與 GPU utilization 的計算題，把前面各層的概念轉成可操作的解題步驟。

## Steps

<!-- /nodes fills this ordered list — one link per step entry. -->
