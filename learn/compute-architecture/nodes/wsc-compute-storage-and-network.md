---
id: wsc-compute-storage-and-network
title: "倉儲級電腦的運算、儲存與網路"
subject: compute-architecture
tier: 4
order: 13
status: draft
goal: "說明 WSC 機架、伺服器異質性、儲存複本、Clos 網路與互連網路拓撲、路由、交換。"
digests:
  - Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.12.part.md
  - Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.19.part.md
  - Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.20.part.md
  - Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.22.part.md
  - Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.23.part.md
  - Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.24.part.md
prerequisites:
  - learn/compute-architecture/nodes/wsc-introduction-and-virtualization.md
steps: []
created: 2026-12-21
updated: 2026-12-21
---

# 倉儲級電腦的運算、儲存與網路

## Lesson

一台 WSC 由機架、異質伺服器、儲存陣列與 Clos 網路組成，各部分必須一起設計。這個 node 先看 WSC 的運算與儲存階層，再借 Appendix D 與 Appendix F 的儲存、互連網路知識，說明拓撲、路由、仲裁與交換如何決定整體效能。

## Steps

<!-- /nodes fills this ordered list — one link per step entry. -->
