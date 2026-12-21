---
id: virtual-memory-address-translation
title: "虛擬記憶體與位址轉譯"
subject: onur-computer-architecture
tier: 4
order: 17
status: draft
goal: "解釋分頁、多層頁表、page fault、TLB 與位址轉譯開銷。"
digests:
  - "2025-05-24-Digital Design and Comp. Arch. - L24_ Virtual Memory (Spring 2025).md"
prerequisites: 
  - learn/onur-computer-architecture/nodes/memory-technology-hierarchy-caches.md
steps: []
created: 2026-12-21
updated: 2026-12-21
---

# 虛擬記憶體與位址轉譯

## Lesson

從理想記憶體需求出發，說明 virtual address 到 physical frame 的分頁轉譯、多層頁表、page fault 與置換。再解釋 TLB、page-table walker 與現代工作負載中的位址轉譯開銷，並觸及隔離、保護與 RowHammer 風險。

## Steps

<!-- /nodes fills this ordered list — one link per step entry. -->
