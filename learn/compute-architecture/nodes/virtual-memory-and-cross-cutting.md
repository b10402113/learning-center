---
id: virtual-memory-and-cross-cutting
title: "虛擬記憶體與記憶體階層的跨層面議題"
subject: compute-architecture
tier: 2
order: 7
status: confirmed
tone: gary-chen
goal: "說明分頁、TLB、保護、側通道、ARM 與 Intel 案例，以及記憶體階層的明日展望。"
digests:
  - Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.5.part.md
  - Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.17.part.md
prerequisites:
  - learn/compute-architecture/nodes/memory-hierarchy-and-technology.md
  - learn/compute-architecture/nodes/advanced-memory-optimizations.md
steps:
  - id: paging-and-tlb
    title: "分頁式虛擬記憶體：頁表、TLB 位址轉換與記憶體保護機制"
    purpose: "能說明分頁式虛擬記憶體、頁表與 TLB 的位址轉換流程，以及頁面大小的取捨。"
    sources:
      - "[[sources/compute-architecture/20261221/course/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.5.part.txt#L1-L25]]"
      - "[[sources/compute-architecture/20261221/supplement/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.17.part.txt#L1693-L1828]]"
      - "[[sources/compute-architecture/20261221/supplement/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.17.part.txt#L1829-L1887]]"
      - "[[sources/compute-architecture/20261221/supplement/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.17.part.txt#L1888-L1909]]"
      - "[[sources/compute-architecture/20261221/supplement/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.17.part.txt#L1910-L1942]]"
      - "[[sources/compute-architecture/20261221/supplement/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.17.part.txt#L1943-L2002]]"
      - "[[sources/compute-architecture/20261221/supplement/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.17.part.txt#L2003-L2056]]"
  - id: protection-and-side-channels
    title: "虛擬記憶體的保護機制、架構實例與快取側通道攻擊"
    purpose: "能說明虛擬記憶體的保護需求與 IA-32、AMD64 實例，並用 prime–probe 解釋側通道攻擊。"
    sources:
      - "[[sources/compute-architecture/20261221/course/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.5.part.txt#L26-L101]]"
      - "[[sources/compute-architecture/20261221/course/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.5.part.txt#L102-L169]]"
      - "[[sources/compute-architecture/20261221/supplement/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.17.part.txt#L2057-L2086]]"
      - "[[sources/compute-architecture/20261221/supplement/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.17.part.txt#L2087-L2115]]"
      - "[[sources/compute-architecture/20261221/supplement/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.17.part.txt#L2116-L2157]]"
      - "[[sources/compute-architecture/20261221/supplement/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.17.part.txt#L2158-L2212]]"
      - "[[sources/compute-architecture/20261221/supplement/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.17.part.txt#L2213-L2240]]"
      - "[[sources/compute-architecture/20261221/supplement/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.17.part.txt#L2241-L2277]]"
      - "[[sources/compute-architecture/20261221/supplement/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.17.part.txt#L2278-L2367]]"
      - "[[sources/compute-architecture/20261221/supplement/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.17.part.txt#L2368-L2382]]"
  - id: cross-cutting-issues
    title: "影響記憶體階層設計的五大跨領域架構議題"
    purpose: "能說明取指單元、微指令快取、推測執行、快取一致性與虛擬機器如何影響記憶體階層設計。"
    sources:
      - "[[sources/compute-architecture/20261221/course/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.5.part.txt#L170-L268]]"
  - id: arm-and-intel-cases
    purpose: "能用 ARM Cortex-A53 與 Intel Core i9-12900 的 TLB、快取階層與 miss 資料比較兩個實例。"
    sources:
      - "[[sources/compute-architecture/20261221/course/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.5.part.txt#L269-L282]]"
      - "[[sources/compute-architecture/20261221/course/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.5.part.txt#L283-L337]]"
      - "[[sources/compute-architecture/20261221/course/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.5.part.txt#L338-L417]]"
      - "[[sources/compute-architecture/20261221/course/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.5.part.txt#L418-L505]]"
      - "[[sources/compute-architecture/20261221/course/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.5.part.txt#L506-L593]]"
      - "[[sources/compute-architecture/20261221/course/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.5.part.txt#L594-L662]]"
      - "[[sources/compute-architecture/20261221/course/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.5.part.txt#L663-L842]]"
      - "[[sources/compute-architecture/20261221/course/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.5.part.txt#L843-L932]]"
      - "[[sources/compute-architecture/20261221/course/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.5.part.txt#L933-L990]]"
  - id: pitfalls-and-looking-ahead
    purpose: "能辨識記憶體階層的常見迷思與模擬陷阱，並說明 memory wall 為何重新成為焦點。"
    sources:
      - "[[sources/compute-architecture/20261221/course/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.5.part.txt#L991-L1052]]"
      - "[[sources/compute-architecture/20261221/course/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.5.part.txt#L1053-L1130]]"
      - "[[sources/compute-architecture/20261221/course/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.5.part.txt#L1131-L1238]]"
      - "[[sources/compute-architecture/20261221/supplement/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.17.part.txt#L2383-L2415]]"
      - "[[sources/compute-architecture/20261221/supplement/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.17.part.txt#L2416-L2431]]"
      - "[[sources/compute-architecture/20261221/supplement/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.17.part.txt#L2432-L2443]]"
      - "[[sources/compute-architecture/20261221/supplement/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.17.part.txt#L2444-L2453]]"
created: 2026-12-21
updated: 2026-12-21
---

# 虛擬記憶體與記憶體階層的跨層面議題

## Lesson

虛擬記憶體把保護、隔離與位址轉換帶進記憶體階層，也讓側通道攻擊有機可乘。這個 node 涵蓋分頁、TLB、保護機制與例子，接著用 ARM Cortex-A53 與 Intel Core i9-12900 案例說明跨層面議題，並以迷思與 memory wall 的展望收尾。

## Steps

1. [分頁式虛擬記憶體：頁表、TLB 位址轉換與記憶體保護機制](virtual-memory-and-cross-cutting/paging-and-tlb.md)
2. [虛擬記憶體的保護機制、架構實例與快取側通道攻擊](virtual-memory-and-cross-cutting/protection-and-side-channels.md)
3. [影響記憶體階層設計的五大跨領域架構議題](virtual-memory-and-cross-cutting/cross-cutting-issues.md)
4. [arm-and-intel-cases](virtual-memory-and-cross-cutting/arm-and-intel-cases.md)
5. [pitfalls-and-looking-ahead](virtual-memory-and-cross-cutting/pitfalls-and-looking-ahead.md)
