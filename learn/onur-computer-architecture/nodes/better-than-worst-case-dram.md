---
id: better-than-worst-case-dram
title: "優於最差情況的 DRAM"
subject: onur-computer-architecture
tier: 6
order: 24
status: draft
goal: "用溫度／位置／電壓／資料變異解釋 AL-DRAM、FLY-DRAM、DIVA、EDEN、HRM、Voltron 的延遲-電壓-可靠度取捨。"
digests:
  - "onur-comparch-fall2025-lecture8-memorylatency-afterlecture.3.part.md"
  - "onur-comparch-fall2025-lecture8-memorylatency-afterlecture.4.part.md"
  - "onur-comparch-fall2025-lecture8-memorylatency-afterlecture.5.part.md"
  - "onur-comparch-fall2025-lecture9a-memorylatency-ii-afterlecture.1.part.md"
prerequisites: 
  - learn/onur-computer-architecture/nodes/dram-latency-subarray-low-latency.md
steps: []
created: 2026-12-21
updated: 2026-12-21
---

# 優於最差情況的 DRAM

## Lesson

說明真實 DRAM 的延遲會隨溫度、晶片位置、電壓與資料內容變化，因此最差情況 timing 過度保守。接著比較 AL-DRAM、FLY-DRAM、DIVA、EDEN、HRM 與 Voltron 如何利用這些變異，在效能、能耗與錯誤率之間調整操作點。

## Steps

<!-- /nodes fills this ordered list — one link per step entry. -->
