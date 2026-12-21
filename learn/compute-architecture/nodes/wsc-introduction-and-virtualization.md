---
id: wsc-introduction-and-virtualization
title: "倉儲級電腦導論與虛擬化硬體支援"
subject: compute-architecture
tier: 4
order: 12
status: draft
goal: "說明 WSC 的設計目標、雲端效用運算，以及 VT-x、EPT、IOMMU 等虛擬化硬體支援。"
digests:
  - Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.12.part.md
prerequisites:
  - learn/compute-architecture/nodes/cost-dependability-and-security.md
  - learn/compute-architecture/nodes/virtual-memory-and-cross-cutting.md
steps: []
created: 2026-12-21
updated: 2026-12-21
---

# 倉儲級電腦導論與虛擬化硬體支援

## Lesson

倉儲級電腦把數萬台伺服器當成一台系統來設計，目標是成本、能源效率、可用性與網路 I/O。這個 node 先說明 WSC 的設計目標與雲端效用運算，再深入 hypervisor、Popek–Goldberg 定理與 VT-x、EPT、IOMMU 等硬體虛擬化支援。

## Steps

<!-- /nodes fills this ordered list — one link per step entry. -->
