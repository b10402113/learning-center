---
id: performance-and-quantitative-principles
title: "效能測量與定量設計原則"
subject: compute-architecture
tier: 1
order: 4
status: written
tone: gary-chen
goal: "用 SPEC、Amdahl 定律、CPU 效能方程式與常見迷思量化設計取捨。"
digests:
  - Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.2.part.md
  - Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.3.part.md
prerequisites:
  - learn/compute-architecture/nodes/introduction-and-definition.md
steps:
  - id: measuring-performance-and-spec
    polish_tone_name: "Gary Chen"
    polish_tone: "gary-chen"
    polish_model: "google/gemini-3.8-flash"
    author: "google/gemini-3.8-flash"
    title: "衡量電腦效能：搞懂反應時間與吞吐量，並以 SPEC 與幾何平均正確評估"
    purpose: "區分 response time 與 throughput，並用 SPEC 與幾何平均正確比較與總結效能。"
    sources:
      - "[[sources/compute-architecture/20261221/course/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.2.part.txt#L2002-L2064]]"
      - "[[sources/compute-architecture/20261221/course/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.2.part.txt#L2065-L2139]]"
      - "[[sources/compute-architecture/20261221/course/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.2.part.txt#L2140-L2284]]"
      - "[[sources/compute-architecture/20261221/course/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.2.part.txt#L2285-L2357]]"
      - "[[sources/compute-architecture/20261221/course/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.2.part.txt#L2400-L2601]]"
  - id: quantitative-design-principles
    polish_tone_name: "Gary Chen"
    polish_tone: "gary-chen"
    polish_model: "google/gemini-3.8-flash"
    author: "google/gemini-3.8-flash"
    title: "電腦設計的六大定量原則"
    purpose: "說明六大定量設計原則，並用常見情況與局部性判斷資源該投在哪裡。"
    sources:
      - "[[sources/compute-architecture/20261221/course/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.3.part.txt#L1-L85]]"
  - id: amdahls-law
    polish_tone_name: "Gary Chen"
    polish_tone: "gary-chen"
    polish_model: "google/gemini-3.8-flash"
    author: "google/gemini-3.8-flash"
    title: "拆解 Amdahl 定律：計算系統加速上限，為什麼動手最佳化前必須先量測？"
    purpose: "用 Amdahl 定律計算增強元件的整體加速上限，並說明為何先量測使用比例。"
    sources:
      - "[[sources/compute-architecture/20261221/course/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.3.part.txt#L86-L153]]"
      - "[[sources/compute-architecture/20261221/course/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.3.part.txt#L154-L191]]"
      - "[[sources/compute-architecture/20261221/course/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.3.part.txt#L192-L227]]"
      - "[[sources/compute-architecture/20261221/course/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.3.part.txt#L228-L277]]"
      - "[[sources/compute-architecture/20261221/course/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.3.part.txt#L727-L732]]"
  - id: processor-performance-equation
    polish_tone_name: "Gary Chen"
    polish_tone: "gary-chen"
    polish_model: "google/gemini-3.8-flash"
    author: "google/gemini-3.8-flash"
    title: "處理器效能方程式：分解 CPU 時間與評估架構加速比"
    purpose: "用 CPU time = IC × CPI × 時脈週期分解效能，並比較不同設計的加速比。"
    sources:
      - "[[sources/compute-architecture/20261221/course/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.3.part.txt#L278-L393]]"
      - "[[sources/compute-architecture/20261221/course/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.3.part.txt#L394-L472]]"
      - "[[sources/compute-architecture/20261221/course/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.3.part.txt#L473-L491]]"
  - id: servers-and-fallacies
    polish_tone_name: "Gary Chen"
    polish_tone: "gary-chen"
    polish_model: "google/gemini-3.8-flash"
    author: "google/gemini-3.8-flash"
    title: "從雙伺服器實測看效能、功耗與成本取捨：SPEC 與 SPECpower 評測分析與架構迷思"
    purpose: "用雙伺服器 SPEC/SPECpower 案例與常見迷思檢查效能、功耗與成本的取捨。"
    sources:
      - "[[sources/compute-architecture/20261221/course/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.3.part.txt#L492-L517]]"
      - "[[sources/compute-architecture/20261221/course/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.3.part.txt#L518-L564]]"
      - "[[sources/compute-architecture/20261221/course/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.3.part.txt#L565-L621]]"
      - "[[sources/compute-architecture/20261221/course/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.3.part.txt#L622-L629]]"
      - "[[sources/compute-architecture/20261221/course/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.3.part.txt#L695-L703]]"
      - "[[sources/compute-architecture/20261221/course/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.3.part.txt#L750-L777]]"
      - "[[sources/compute-architecture/20261221/course/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.3.part.txt#L811-L816]]"
created: 2026-12-21
updated: 2026-12-21
---

# 效能測量與定量設計原則

## Lesson

沒有量測就沒有設計取捨。這個 node 比較 response time 與 throughput、介紹 SPEC 與幾何平均，接著用 Amdahl 定律與 CPU 效能方程式示範如何量化設計決策，並以真實伺服器案例與常見迷思收尾。

## Steps

1. [衡量電腦效能：搞懂反應時間與吞吐量，並以 SPEC 與幾何平均正確評估](performance-and-quantitative-principles/measuring-performance-and-spec.md)
2. [電腦設計的六大定量原則](performance-and-quantitative-principles/quantitative-design-principles.md)
3. [拆解 Amdahl 定律：計算系統加速上限，為什麼動手最佳化前必須先量測？](performance-and-quantitative-principles/amdahls-law.md)
4. [處理器效能方程式：分解 CPU 時間與評估架構加速比](performance-and-quantitative-principles/processor-performance-equation.md)
5. [從雙伺服器實測看效能、功耗與成本取捨：SPEC 與 SPECpower 評測分析與架構迷思](performance-and-quantitative-principles/servers-and-fallacies.md)
