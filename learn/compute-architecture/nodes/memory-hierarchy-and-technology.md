---
id: memory-hierarchy-and-technology
title: "記憶體階層導論與記憶體技術"
subject: compute-architecture
tier: 2
order: 5
status: confirmed
tone: gary-chen
goal: "用 locality、AMAT、三 C 模型與 SRAM、DRAM、Flash、HBM 特性建立記憶體階層的效能語言。"
digests:
  - Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.4.part.md
  - Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.17.part.md
prerequisites:
  - learn/compute-architecture/nodes/performance-and-quantitative-principles.md
steps:
  - id: locality-and-hierarchy
    purpose: "用 temporal/spatial locality、inclusion 與處理器–DRAM 效能差距建立多層記憶體階層的必要性。"
    sources:
      - "[[sources/compute-architecture/20261221/course/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.4.part.txt#L26-L68]]"
      - "[[sources/compute-architecture/20261221/course/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.4.part.txt#L69-L258]]"
      - "[[sources/compute-architecture/20261221/course/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.4.part.txt#L259-L277]]"
      - "[[sources/compute-architecture/20261221/course/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.4.part.txt#L278-L301]]"
      - "[[sources/compute-architecture/20261221/course/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.4.part.txt#L302-L304]]"
      - "[[sources/compute-architecture/20261221/supplement/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.17.part.txt#L14-L64]]"
  - id: cache-organization-and-amat
    purpose: "用 cache 組織四問與 AMAT、memory stall cycles 計算記憶體階層的效能。"
    sources:
      - "[[sources/compute-architecture/20261221/course/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.4.part.txt#L305-L402]]"
      - "[[sources/compute-architecture/20261221/supplement/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.17.part.txt#L65-L211]]"
      - "[[sources/compute-architecture/20261221/supplement/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.17.part.txt#L212-L285]]"
      - "[[sources/compute-architecture/20261221/supplement/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.17.part.txt#L286-L354]]"
      - "[[sources/compute-architecture/20261221/supplement/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.17.part.txt#L355-L447]]"
      - "[[sources/compute-architecture/20261221/supplement/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.17.part.txt#L448-L588]]"
      - "[[sources/compute-architecture/20261221/supplement/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.17.part.txt#L589-L670]]"
      - "[[sources/compute-architecture/20261221/supplement/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.17.part.txt#L671-L820]]"
      - "[[sources/compute-architecture/20261221/supplement/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.17.part.txt#L821-L884]]"
  - id: three-cs-and-six-basic-optimizations
    purpose: "用三 C 模型分類 miss，並說明六項基本 cache 最佳化各自改善哪個 AMAT 因子。"
    sources:
      - "[[sources/compute-architecture/20261221/course/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.4.part.txt#L403-L492]]"
      - "[[sources/compute-architecture/20261221/supplement/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.17.part.txt#L885-L969]]"
      - "[[sources/compute-architecture/20261221/supplement/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.17.part.txt#L970-L1070]]"
      - "[[sources/compute-architecture/20261221/supplement/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.17.part.txt#L1071-L1081]]"
      - "[[sources/compute-architecture/20261221/supplement/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.17.part.txt#L1082-L1173]]"
      - "[[sources/compute-architecture/20261221/supplement/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.17.part.txt#L1174-L1473]]"
      - "[[sources/compute-architecture/20261221/supplement/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.17.part.txt#L1474-L1514]]"
      - "[[sources/compute-architecture/20261221/supplement/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.17.part.txt#L1515-L1662]]"
      - "[[sources/compute-architecture/20261221/supplement/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.17.part.txt#L1663-L1692]]"
  - id: sram-dram-and-sdram
    purpose: "說明 SRAM、DRAM 與 SDRAM/DDR 的內部運作、命名慣例與功耗特性。"
    sources:
      - "[[sources/compute-architecture/20261221/course/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.4.part.txt#L493-L522]]"
      - "[[sources/compute-architecture/20261221/course/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.4.part.txt#L523-L548]]"
      - "[[sources/compute-architecture/20261221/course/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.4.part.txt#L549-L595]]"
      - "[[sources/compute-architecture/20261221/course/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.4.part.txt#L596-L608]]"
      - "[[sources/compute-architecture/20261221/course/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.4.part.txt#L609-L678]]"
      - "[[sources/compute-architecture/20261221/course/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.4.part.txt#L679-L684]]"
      - "[[sources/compute-architecture/20261221/course/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.4.part.txt#L685-L707]]"
      - "[[sources/compute-architecture/20261221/course/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.4.part.txt#L708-L711]]"
      - "[[sources/compute-architecture/20261221/course/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.4.part.txt#L736-L760]]"
  - id: flash-hbm-and-dependability
    purpose: "比較 Flash、相變化記憶體與 HBM 封裝的特性，並用 ECC、Chipkill 說明記憶體可靠性。"
    sources:
      - "[[sources/compute-architecture/20261221/course/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.4.part.txt#L712-L720]]"
      - "[[sources/compute-architecture/20261221/course/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.4.part.txt#L721-L735]]"
      - "[[sources/compute-architecture/20261221/course/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.4.part.txt#L761-L776]]"
      - "[[sources/compute-architecture/20261221/course/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.4.part.txt#L777-L837]]"
      - "[[sources/compute-architecture/20261221/course/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.4.part.txt#L838-L853]]"
      - "[[sources/compute-architecture/20261221/course/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.4.part.txt#L854-L897]]"
created: 2026-12-21
updated: 2026-12-21
---

# 記憶體階層導論與記憶體技術

## Lesson

記憶體階層用 locality 把昂貴而快速的 SRAM 與便宜而慢的 DRAM、Flash 組合起來。這個 node 先建立 AMAT 與三 C 模型的效能語言，再比較各層技術、封裝（含 HBM）與 ECC、Chipkill 等可靠性設計。

## Steps

1. [locality-and-hierarchy](memory-hierarchy-and-technology/locality-and-hierarchy.md)
2. [cache-organization-and-amat](memory-hierarchy-and-technology/cache-organization-and-amat.md)
3. [three-cs-and-six-basic-optimizations](memory-hierarchy-and-technology/three-cs-and-six-basic-optimizations.md)
4. [sram-dram-and-sdram](memory-hierarchy-and-technology/sram-dram-and-sdram.md)
5. [flash-hbm-and-dependability](memory-hierarchy-and-technology/flash-hbm-and-dependability.md)
