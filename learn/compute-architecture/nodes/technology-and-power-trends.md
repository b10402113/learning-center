---
id: technology-and-power-trends
title: "技術趨勢與功耗能源"
subject: compute-architecture
tier: 1
order: 2
status: written
tone: gary-chen
goal: "說明五大技術趨勢，並用功率與能量公式解釋 DVFS、dark silicon 與碳排限制。"
digests:
  - Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.2.part.md
prerequisites:
  - learn/compute-architecture/nodes/introduction-and-definition.md
steps:
  - id: five-technology-trends
    polish_tone_name: "Gary Chen"
    polish_tone: "gary-chen"
    polish_model: "google/gemini-3.8-flash"
    author: "google/gemini-3.8-flash"
    title: "硬體技術的演進趨勢：從五大核心技術成長率到頻寬與延遲的落差"
    purpose: "能比較 IC、DRAM、Flash、磁碟與網路的成長率，並解釋頻寬與延遲的趨勢落差。"
    sources:
      - "[[sources/compute-architecture/20261221/course/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.2.part.txt#L688-L758]]"
      - "[[sources/compute-architecture/20261221/course/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.2.part.txt#L759-L798]]"
  - id: scaling-and-wire-delay
    polish_tone_name: "Gary Chen"
    polish_tone: "gary-chen"
    polish_model: "google/gemini-3.8-flash"
    author: "google/gemini-3.8-flash"
    title: "特徵尺寸縮小下的不對稱挑戰：電晶體密度、導線 RC 延遲與晶片架構後果"
    purpose: "能說明特徵尺寸縮小下電晶體密度與導線 RC 延遲的不對稱，以及其架構後果。"
    sources:
      - "[[sources/compute-architecture/20261221/course/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.2.part.txt#L799-L877]]"
      - "[[sources/compute-architecture/20261221/course/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.2.part.txt#L878-L910]]"
  - id: power-energy-budget
    polish_tone_name: "Gary Chen"
    polish_tone: "gary-chen"
    polish_model: "google/gemini-3.8-flash"
    author: "google/gemini-3.8-flash"
    title: "峰值功耗、TDP 與每任務能量：從散熱瓶頸到降壓降頻的節能計算"
    purpose: "能區分峰值功耗、TDP 與每任務能量，並用動態能量與功率公式計算降壓降頻的效果。"
    sources:
      - "[[sources/compute-architecture/20261221/course/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.2.part.txt#L911-L966]]"
      - "[[sources/compute-architecture/20261221/course/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.2.part.txt#L967-L1070]]"
      - "[[sources/compute-architecture/20261221/course/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.2.part.txt#L1071-L1198]]"
  - id: dvfs-and-static-power
    polish_tone_name: "Gary Chen"
    polish_tone: "gary-chen"
    polish_model: "google/gemini-3.8-flash"
    author: "google/gemini-3.8-flash"
    title: "現代處理器如何降低動態與靜態功耗"
    purpose: "能解釋 DVFS、Turbo、異質核心與電源閘控如何降低動態與靜態功耗。"
    sources:
      - "[[sources/compute-architecture/20261221/course/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.2.part.txt#L1199-L1257]]"
  - id: dark-silicon-and-carbon
    polish_tone_name: "Gary Chen"
    polish_tone: "gary-chen"
    polish_model: "google/gemini-3.8-flash"
    author: "google/gemini-3.8-flash"
    title: "Dark Silicon、能源成本與領域特定架構的興起"
    purpose: "能說明 dark silicon 與能源成本表為何導向領域特定架構，並計算碳排限制。"
    sources:
      - "[[sources/compute-architecture/20261221/course/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.2.part.txt#L1258-L1340]]"
      - "[[sources/compute-architecture/20261221/course/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.2.part.txt#L1341-L1386]]"
created: 2026-12-21
updated: 2026-12-21
---

# 技術趨勢與功耗能源

## Lesson

晶片效能的上限來自技術趨勢與能量預算，而不是單一製程節點。這個 node 從 IC、DRAM、Flash、磁碟與網路的趨勢出發，說明動態能量、DVFS、dark silicon 與碳排如何成為架構設計的硬約束。

## Steps

1. [硬體技術的演進趨勢：從五大核心技術成長率到頻寬與延遲的落差](technology-and-power-trends/five-technology-trends.md)
2. [特徵尺寸縮小下的不對稱挑戰：電晶體密度、導線 RC 延遲與晶片架構後果](technology-and-power-trends/scaling-and-wire-delay.md)
3. [峰值功耗、TDP 與每任務能量：從散熱瓶頸到降壓降頻的節能計算](technology-and-power-trends/power-energy-budget.md)
4. [現代處理器如何降低動態與靜態功耗](technology-and-power-trends/dvfs-and-static-power.md)
5. [Dark Silicon、能源成本與領域特定架構的興起](technology-and-power-trends/dark-silicon-and-carbon.md)
