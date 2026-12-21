---
id: prefetching-prefetcher-design
title: "Prefetching 與 Prefetcher 設計"
subject: onur-computer-architecture
tier: 4
order: 18
status: draft
goal: "以 accuracy／coverage／timeliness 評估軟硬體、ML prefetcher、runahead 與指令 prefetching。"
digests:
  - "2025-05-23-Digital Design and Comp. Arch. - L23_ Caches II and Prefetching (Spring 2025).md"
  - "2025-05-31-Digital Design & Comp. Arch_ L25_ Prefetching II, Processing-in-Memory, Parting Thoughts (Spr 2025).md"
  - "onur-comparch-fall2025-lecture18b-prefetching-i-afterlecture.1.part.md"
  - "onur-comparch-fall2025-lecture18b-prefetching-i-afterlecture.2.part.md"
  - "onur-comparch-fall2025-lecture18b-prefetching-i-afterlecture.3.part.md"
  - "onur-comparch-fall2025-lecture18b-prefetching-i-afterlecture.4.part.md"
  - "onur-comparch-fall2025-lecture19-prefetching-ii-afterlecture.1.part.md"
  - "onur-comparch-fall2025-lecture19-prefetching-ii-afterlecture.2.part.md"
  - "onur-comparch-fall2025-lecture19-prefetching-ii-afterlecture.3.part.md"
  - "onur-comparch-fall2025-lecture19-prefetching-ii-afterlecture.4.part.md"
prerequisites: 
  - learn/onur-computer-architecture/nodes/memory-technology-hierarchy-caches.md
  - learn/onur-computer-architecture/nodes/advanced-caches-coherence-multicore.md
steps: []
created: 2026-12-21
updated: 2026-12-21
---

# Prefetching 與 Prefetcher 設計

## Lesson

先以 accuracy、coverage、timeliness、bandwidth 與 pollution 建立 prefetcher 的評估語言，再介紹 next-line、stride、stream、Markov 與 content-directed 等經典設計。進一步涵蓋 Pythia、Hermes 等 ML 方法、runahead 執行與 FDIP 指令預取，並討論多核與記憶體頻寬限制。

## Steps

<!-- /nodes fills this ordered list — one link per step entry. -->
