---
id: high-performance-io-devices
title: "高效能 I/O 裝置架構"
subject: compute-architecture
tier: 4
order: 14
status: draft
goal: "說明 NIC、NVMe、卸載、interrupt moderation 與 SR-IOV、IOMMU 的資料路徑。"
digests:
  - Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.13.part.md
prerequisites:
  - learn/compute-architecture/nodes/wsc-introduction-and-virtualization.md
steps: []
created: 2026-12-21
updated: 2026-12-21
---

# 高效能 I/O 裝置架構

## Lesson

WSC 的網路與儲存效能最後都落在 NIC 與 NVMe SSD 的資料路徑上。這個 node 追蹤 descriptor ring、DMA 與中斷的流程，說明卸載、interrupt moderation、zero-copy、FTL 與 SR-IOV、IOMMU 如何消除 CPU 與虛擬化的瓶頸。

## Steps

<!-- /nodes fills this ordered list — one link per step entry. -->
