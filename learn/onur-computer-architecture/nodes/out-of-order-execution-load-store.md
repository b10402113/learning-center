---
id: out-of-order-execution-load-store
title: "亂序執行與記憶體消歧義"
subject: onur-computer-architecture
tier: 2
order: 7
status: draft
goal: "用 Tomasulo、register renaming 與 reorder buffer 解釋 OoO，並說明 store queue 與記憶體消歧義難題。"
digests:
  - "2025-04-04-Digital Design and Computer Arch. - L14_ Out-of-Order Execution (Spring 2025).md"
  - "2025-04-15-Digital Design and Comp. Arch. - L15c_ Load-Store Handling in Out-of-Order Execution (Spring 2025).md"
prerequisites: 
  - learn/onur-computer-architecture/nodes/multicycle-pipelined-precise-exceptions.md
steps: []
created: 2026-12-21
updated: 2026-12-21
---

# 亂序執行與記憶體消歧義

## Lesson

用 Tomasulo 演算法、保留站與標籤廣播說明處理器如何讓指令亂序執行並維持資料相依。記憶體是 OoO 最難處理的部分，因此進一步分析 store queue、store-to-load forwarding 與未知位址的消歧義。

## Steps

<!-- /nodes fills this ordered list — one link per step entry. -->
