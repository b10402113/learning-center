---
id: introduction-and-definition
title: "電腦架構導論與定義"
subject: compute-architecture
tier: 1
order: 1
status: written
tone: gary-chen
goal: "說明 75 年運算成長、五類電腦，並以 ISA、組織、硬體與 RISC-V 定義電腦架構。"
digests:
  - Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.2.part.md
  - Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.16.part.md
prerequisites: []
steps:
  - id: growth-and-slowdown
    polish_tone_name: "Gary Chen"
    polish_tone: "gary-chen"
    polish_model: "google/gemini-3.8-flash"
    author: "google/gemini-3.8-flash"
    title: "75 年運算效能的成長軌跡：從黃金時代到 Dennard 縮放與 Amdahl 定律的現實瓶頸"
    purpose: "能說明 75 年運算效能成長的各時期速率，以及 Dennard scaling 終結與 Amdahl 定律造成的放緩。"
    sources:
      - "[[sources/compute-architecture/20261221/course/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.2.part.txt#L18-L60]]"
      - "[[sources/compute-architecture/20261221/course/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.2.part.txt#L61-L159]]"
      - "[[sources/compute-architecture/20261221/course/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.2.part.txt#L160-L277]]"
  - id: five-classes-of-computers
    polish_tone_name: "Gary Chen"
    polish_tone: "gary-chen"
    polish_model: "google/gemini-3.8-flash"
    author: "google/gemini-3.8-flash"
    title: "五類主流電腦的架構設計：設計重點、成本結構與量測指標"
    purpose: "能比較五類電腦的設計重點、成本結構與量測指標。"
    sources:
      - "[[sources/compute-architecture/20261221/course/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.2.part.txt#L278-L311]]"
      - "[[sources/compute-architecture/20261221/course/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.2.part.txt#L312-L319]]"
      - "[[sources/compute-architecture/20261221/course/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.2.part.txt#L320-L354]]"
      - "[[sources/compute-architecture/20261221/course/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.2.part.txt#L355-L371]]"
      - "[[sources/compute-architecture/20261221/course/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.2.part.txt#L372-L400]]"
      - "[[sources/compute-architecture/20261221/course/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.2.part.txt#L401-L438]]"
  - id: parallelism-and-flynn
    polish_tone_name: "Gary Chen"
    polish_tone: "gary-chen"
    polish_model: "google/gemini-3.8-flash"
    author: "google/gemini-3.8-flash"
    title: "從應用平行度到 Flynn 分類：看懂四類平行硬體架構"
    purpose: "能用 DLP、TLP 與 Flynn 分類說明四類平行架構與各章對應。"
    sources:
      - "[[sources/compute-architecture/20261221/course/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.2.part.txt#L439-L495]]"
  - id: isa-and-risc-v
    polish_tone_name: "Gary Chen"
    polish_tone: "gary-chen"
    polish_model: "google/gemini-3.8-flash"
    author: "google/gemini-3.8-flash"
    title: "從七個維度剖析指令集架構：RISC-V 的暫存器慣例與指令格式"
    purpose: "能用七個維度描述 ISA，並讀懂 RISC-V 的暫存器慣例與指令格式。"
    sources:
      - "[[sources/compute-architecture/20261221/course/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.2.part.txt#L496-L512]]"
      - "[[sources/compute-architecture/20261221/course/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.2.part.txt#L513-L592]]"
      - "[[sources/compute-architecture/20261221/course/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.2.part.txt#L593-L642]]"
      - "[[sources/compute-architecture/20261221/supplement/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.16.part.txt#L24-L84]]"
      - "[[sources/compute-architecture/20261221/supplement/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.16.part.txt#L1253-L1322]]"
      - "[[sources/compute-architecture/20261221/supplement/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.16.part.txt#L1323-L1398]]"
  - id: organization-vs-hardware
    polish_tone_name: "Gary Chen"
    polish_tone: "gary-chen"
    polish_model: "google/gemini-3.8-flash"
    author: "google/gemini-3.8-flash"
    title: "電腦架構的三個層次：ISA、組織與硬體如何回應設計目標"
    purpose: "能區分 ISA、組織與硬體，並以同 ISA 的不同實作說明功能需求與設計目標。"
    sources:
      - "[[sources/compute-architecture/20261221/course/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.2.part.txt#L643-L687]]"
created: 2026-12-21
updated: 2026-12-21
---

# 電腦架構導論與定義

## Lesson

先從 75 年的運算成長與五類電腦建立背景，再區分 ISA、組織與硬體三個層次。這個 node 用 RISC-V 與定義電腦架構的七個維度，建立後續 PPA 取捨的共同語言。

## Steps

1. [75 年運算效能的成長軌跡：從黃金時代到 Dennard 縮放與 Amdahl 定律的現實瓶頸](introduction-and-definition/growth-and-slowdown.md)
2. [五類主流電腦的架構設計：設計重點、成本結構與量測指標](introduction-and-definition/five-classes-of-computers.md)
3. [從應用平行度到 Flynn 分類：看懂四類平行硬體架構](introduction-and-definition/parallelism-and-flynn.md)
4. [從七個維度剖析指令集架構：RISC-V 的暫存器慣例與指令格式](introduction-and-definition/isa-and-risc-v.md)
5. [電腦架構的三個層次：ISA、組織與硬體如何回應設計目標](introduction-and-definition/organization-vs-hardware.md)
