---
id: advanced-caches-coherence-multicore
title: "進階快取、一致性與多核共享"
subject: onur-computer-architecture
tier: 4
order: 16
status: draft
goal: "用 3C／MLP、private／shared cache、coherence（廣播與目錄）解釋多核快取行為。"
digests:
  - "2025-05-23-Digital Design and Comp. Arch. - L23_ Caches II and Prefetching (Spring 2025).md"
  - "2025-05-22-Digital Design and Comp. Arch. - L23b_ Multi-Core Issues in Caching (Spring 2025).md"
prerequisites: 
  - learn/onur-computer-architecture/nodes/memory-technology-hierarchy-caches.md
steps: []
created: 2026-12-21
updated: 2026-12-21
---

# 進階快取、一致性與多核共享

## Lesson

用 3C、memory-level parallelism 與工作負載特性解釋 miss 行為，並介紹 cache-aware 軟體最佳化。多核部分則分析 private／shared cache 的干擾與 QoS，以及廣播與目錄式 cache coherence 協定。

## Steps

<!-- /nodes fills this ordered list — one link per step entry. -->
