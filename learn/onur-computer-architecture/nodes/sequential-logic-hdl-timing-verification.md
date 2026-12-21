---
id: sequential-logic-hdl-timing-verification
title: "循序邏輯、HDL/Verilog 與時序驗證"
subject: onur-computer-architecture
tier: 1
order: 3
status: draft
goal: "用 FSM、Verilog 描述與 setup/hold、glitch、testbench 解釋同步硬體如何被設計與驗證。"
digests:
  - "2025-02-28-Digital Design and Computer Architecture - L3_ Sequential Logic (Spring 2025).md"
  - "2025-03-01-Digital Design and Computer Architecture - L4_ Sequential Logic II, Labs, Verilog (Spring 2025).md"
  - "2025-03-05-Digital Design and Comp. Arch. - Recorded Lecture 4_ Sequential Logic II, Labs, Verilog.md"
  - "2025-03-07-Digital Design and Computer Architecture - L5_ HDL, Verilog II, Timing & Verification.md"
  - "2025-03-08-Digital Design and Computer Architecture - L6_ Timing & Verification II (Spring 2025).md"
prerequisites: 
  - learn/onur-computer-architecture/nodes/transistors-gates-combinational-logic.md
steps: []
created: 2026-12-21
updated: 2026-12-21
---

# 循序邏輯、HDL/Verilog 與時序驗證

## Lesson

把組合邏輯加上狀態與時脈，建立 latch、flip-flop、FSM 與暫存器的設計方法。接著用 Verilog 描述這些電路，並以 setup/hold、clock skew 與 testbench 說明硬體如何被驗證與收斂時序。

## Steps

<!-- /nodes fills this ordered list — one link per step entry. -->
