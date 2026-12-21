---
id: vliw-decoupled-access-execute
title: "VLIW、Decoupled Access-Execute 與編譯器靜態排程"
subject: onur-computer-architecture
tier: 3
order: 9
status: draft
goal: "說明編譯器打包與 trace scheduling、DAE 分離流，以及語意落差與二元翻譯。"
digests:
  - "2025-04-18-Digital Design and Computer Arch. - L17_ VLIW and Systolic Array Architectures (Spring 2025).md"
  - "2025-05-02-Digital Design and Computer Arch. - L18b_ Decoupled Access-Execute (Spring 2025).md"
  - "onur-comparch-fall2025-lecture27-vliw-afterlecture.md"
prerequisites: 
  - learn/onur-computer-architecture/nodes/multicycle-pipelined-precise-exceptions.md
  - learn/onur-computer-architecture/nodes/superscalar-branch-prediction.md
steps: []
created: 2026-12-21
updated: 2026-12-21
---

# VLIW、Decoupled Access-Execute 與編譯器靜態排程

## Lesson

把依賴檢查從硬體移到編譯器，介紹 VLIW bundle、trace scheduling、superblock 與 static schedule 的弱點。接著以 Decoupled Access-Execute 說明如何用存取流與執行流分離來隱藏記憶體延遲，並討論二元翻譯的實務案例。

## Steps

<!-- /nodes fills this ordered list — one link per step entry. -->
