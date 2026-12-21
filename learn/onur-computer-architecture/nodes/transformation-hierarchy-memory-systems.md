---
id: transformation-hierarchy-memory-systems
title: "轉換階層與記憶體系統的挑戰與機會"
subject: onur-computer-architecture
tier: 1
order: 1
status: written
goal: "用轉換階層與資料搬移成本解釋記憶體為何是效能與能耗瓶頸，並掌握三條解方與資料感知架構方向。"
digests:
  - "onur-comparch-fall2025-lecture1-intro-afterlecture.1.part.md"
  - "onur-comparch-fall2025-lecture1-intro-afterlecture.2.part.md"
  - "onur-comparch-fall2025-lecture1-intro-afterlecture.3.part.md"
  - "onur-comparch-fall2025-lecture1-intro-afterlecture.4.part.md"
  - "onur-comparch-fall2025-lecture2-memory-afterlecture.1.part.md"
  - "onur-comparch-fall2025-lecture2-memory-afterlecture.2.part.md"
  - "onur-comparch-fall2025-lecture2-memory-afterlecture.3.part.md"
prerequisites: []
steps:
  - id: transformation-hierarchy-and-design-goals
    author: "google/gemini-3.8-flash"
    title: "擴大版轉換階層與跨層協同設計：從調度電子到不同運算平台的目標取捨"
    purpose: "能用擴大版轉換階層解釋跨層 co-design，並指出不同平台帶來的設計目標差異。"
    sources:
      - "[[sources/onur-computer-architecture/20261221/course/onur-comparch-fall2025-lecture1-intro-afterlecture.1.part.txt#L285-L333]]"
      - "[[sources/onur-computer-architecture/20261221/course/onur-comparch-fall2025-lecture1-intro-afterlecture.1.part.txt#L1343-L1467]]"
      - "[[sources/onur-computer-architecture/20261221/course/onur-comparch-fall2025-lecture1-intro-afterlecture.1.part.txt#L1468-L1608]]"
      - "[[sources/onur-computer-architecture/20261221/course/onur-comparch-fall2025-lecture1-intro-afterlecture.2.part.txt#L753-L797]]"
      - "[[sources/onur-computer-architecture/20261221/course/onur-comparch-fall2025-lecture1-intro-afterlecture.2.part.txt#L798-L917]]"
  - id: memory-is-the-performance-bottleneck
    author: "google/gemini-3.8-flash"
    title: "運算受制於資料：為什麼主記憶體成了現代系統的效能瓶頸"
    purpose: "用量能差距與工作負載證據說明主記憶體為何是現代系統的效能瓶頸。"
    sources:
      - "[[sources/onur-computer-architecture/20261221/course/onur-comparch-fall2025-lecture1-intro-afterlecture.2.part.txt#L1118-L1192]]"
      - "[[sources/onur-computer-architecture/20261221/course/onur-comparch-fall2025-lecture1-intro-afterlecture.3.part.txt#L205-L280]]"
      - "[[sources/onur-computer-architecture/20261221/course/onur-comparch-fall2025-lecture1-intro-afterlecture.3.part.txt#L435-L598]]"
      - "[[sources/onur-computer-architecture/20261221/course/onur-comparch-fall2025-lecture2-memory-afterlecture.1.part.txt#L301-L399]]"
      - "[[sources/onur-computer-architecture/20261221/course/onur-comparch-fall2025-lecture2-memory-afterlecture.1.part.txt#L521-L720]]"
      - "[[sources/onur-computer-architecture/20261221/course/onur-comparch-fall2025-lecture2-memory-afterlecture.1.part.txt#L721-L832]]"
  - id: energy-cost-of-data-movement
    author: "google/gemini-3.8-flash"
    title: "從資料搬移的能耗代價看記憶體瓶頸與資料中心化運算"
    purpose: "用資料搬移能耗數據解釋記憶體為何是能耗瓶頸，並說明資料中心化運算的動機。"
    sources:
      - "[[sources/onur-computer-architecture/20261221/course/onur-comparch-fall2025-lecture1-intro-afterlecture.3.part.txt#L599-L728]]"
      - "[[sources/onur-computer-architecture/20261221/course/onur-comparch-fall2025-lecture1-intro-afterlecture.3.part.txt#L729-L817]]"
      - "[[sources/onur-computer-architecture/20261221/course/onur-comparch-fall2025-lecture1-intro-afterlecture.3.part.txt#L818-L908]]"
      - "[[sources/onur-computer-architecture/20261221/course/onur-comparch-fall2025-lecture2-memory-afterlecture.1.part.txt#L1153-L1285]]"
      - "[[sources/onur-computer-architecture/20261221/course/onur-comparch-fall2025-lecture2-memory-afterlecture.1.part.txt#L1286-L1375]]"
      - "[[sources/onur-computer-architecture/20261221/course/onur-comparch-fall2025-lecture2-memory-afterlecture.1.part.txt#L1376-L1466]]"
  - id: dram-scaling-and-reliability-cliff
    author: "google/gemini-3.8-flash"
    title: "DRAM 微縮走向極限：40–35nm 的可靠性危機與新興記憶體取捨"
    purpose: "說明 DRAM 微縮在 40–35nm 面臨的可靠性難題與新興記憶體取捨。"
    sources:
      - "[[sources/onur-computer-architecture/20261221/course/onur-comparch-fall2025-lecture1-intro-afterlecture.3.part.txt#L959-L1018]]"
      - "[[sources/onur-computer-architecture/20261221/course/onur-comparch-fall2025-lecture1-intro-afterlecture.3.part.txt#L1019-L1089]]"
      - "[[sources/onur-computer-architecture/20261221/course/onur-comparch-fall2025-lecture1-intro-afterlecture.3.part.txt#L1676-L1787]]"
      - "[[sources/onur-computer-architecture/20261221/course/onur-comparch-fall2025-lecture1-intro-afterlecture.4.part.txt#L515-L573]]"
      - "[[sources/onur-computer-architecture/20261221/course/onur-comparch-fall2025-lecture1-intro-afterlecture.4.part.txt#L574-L626]]"
      - "[[sources/onur-computer-architecture/20261221/course/onur-comparch-fall2025-lecture2-memory-afterlecture.2.part.txt#L21-L81]]"
      - "[[sources/onur-computer-architecture/20261221/course/onur-comparch-fall2025-lecture2-memory-afterlecture.2.part.txt#L403-L575]]"
      - "[[sources/onur-computer-architecture/20261221/course/onur-comparch-fall2025-lecture2-memory-afterlecture.2.part.txt#L1047-L1180]]"
  - id: three-solutions-and-data-aware-architectures
    author: "google/gemini-3.8-flash"
    title: "解決記憶體擴展瓶頸的三條路徑：從異質記憶體到資料感知架構與跨層介面"
    purpose: "能比較修好、取代與擁抱異質記憶體三條解方，並說明資料感知架構與跨層介面方向。"
    sources:
      - "[[sources/onur-computer-architecture/20261221/course/onur-comparch-fall2025-lecture1-intro-afterlecture.4.part.txt#L195-L317]]"
      - "[[sources/onur-computer-architecture/20261221/course/onur-comparch-fall2025-lecture1-intro-afterlecture.4.part.txt#L693-L804]]"
      - "[[sources/onur-computer-architecture/20261221/course/onur-comparch-fall2025-lecture1-intro-afterlecture.4.part.txt#L805-L893]]"
      - "[[sources/onur-computer-architecture/20261221/course/onur-comparch-fall2025-lecture1-intro-afterlecture.4.part.txt#L894-L1024]]"
      - "[[sources/onur-computer-architecture/20261221/course/onur-comparch-fall2025-lecture1-intro-afterlecture.4.part.txt#L1025-L1169]]"
      - "[[sources/onur-computer-architecture/20261221/course/onur-comparch-fall2025-lecture2-memory-afterlecture.3.part.txt#L558-L615]]"
      - "[[sources/onur-computer-architecture/20261221/course/onur-comparch-fall2025-lecture2-memory-afterlecture.3.part.txt#L616-L760]]"
created: 2026-12-21
updated: 2026-12-21
---

# 轉換階層與記憶體系統的挑戰與機會

## Lesson

這個節點先拉遠視角，說明運算平台如何從問題一路延伸到電子，以及為何資料儲存與搬移成為現代系統的主要瓶頸。它帶出 DRAM 微縮、新興記憶體、智慧控制器與資料感知架構這幾條後續會逐層展開的路線。

## Steps

1. [擴大版轉換階層與跨層協同設計：從調度電子到不同運算平台的目標取捨](transformation-hierarchy-memory-systems/transformation-hierarchy-and-design-goals.md)
2. [運算受制於資料：為什麼主記憶體成了現代系統的效能瓶頸](transformation-hierarchy-memory-systems/memory-is-the-performance-bottleneck.md)
3. [從資料搬移的能耗代價看記憶體瓶頸與資料中心化運算](transformation-hierarchy-memory-systems/energy-cost-of-data-movement.md)
4. [DRAM 微縮走向極限：40–35nm 的可靠性危機與新興記憶體取捨](transformation-hierarchy-memory-systems/dram-scaling-and-reliability-cliff.md)
5. [解決記憶體擴展瓶頸的三條路徑：從異質記憶體到資料感知架構與跨層介面](transformation-hierarchy-memory-systems/three-solutions-and-data-aware-architectures.md)
