---
id: advanced-memory-optimizations
title: "記憶體階層的十項進階最佳化"
subject: compute-architecture
tier: 2
order: 6
status: written
tone: gary-chen
goal: "用五類指標說明十項進階快取最佳化及其效能取捨。"
digests:
  - Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.4.part.md
  - Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.17.part.md
prerequisites:
  - learn/compute-architecture/nodes/memory-hierarchy-and-technology.md
steps:
  - id: hit-time-and-power
    polish_tone_name: "Gary Chen"
    polish_tone: "gary-chen"
    polish_model: "google/gemini-3.8-flash"
    author: "google/gemini-3.8-flash"
    title: "平衡快取命中時間與功耗：管線化 L1、路預測、Victim Cache 與多 Bank 架構"
    purpose: "能說明管線化 L1、way prediction、victim cache 與多 bank L2/L3 如何取捨 hit time 與功耗。"
    sources:
      - "[[sources/compute-architecture/20261221/course/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.4.part.txt#L898-L931]]"
      - "[[sources/compute-architecture/20261221/course/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.4.part.txt#L932-L1036]]"
      - "[[sources/compute-architecture/20261221/course/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.4.part.txt#L1037-L1065]]"
      - "[[sources/compute-architecture/20261221/course/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.4.part.txt#L1271-L1280]]"
      - "[[sources/compute-architecture/20261221/supplement/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.17.part.txt#L544-L558]]"
      - "[[sources/compute-architecture/20261221/supplement/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.17.part.txt#L1082-L1173]]"
  - id: bandwidth-banks-and-nonblocking
    polish_tone_name: "Gary Chen"
    polish_tone: "gary-chen"
    polish_model: "google/gemini-3.8-flash"
    author: "google/gemini-3.8-flash"
    title: "提升快取頻寬與隱藏延遲：記憶體交錯、多 Port 與非阻塞快取架構"
    purpose: "能用 interleaving、多 port 與非阻塞快取（MSHR）說明提升快取頻寬與隱藏 miss penalty 的方法。"
    sources:
      - "[[sources/compute-architecture/20261221/course/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.4.part.txt#L1066-L1208]]"
      - "[[sources/compute-architecture/20261221/course/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.4.part.txt#L1281-L1444]]"
      - "[[sources/compute-architecture/20261221/supplement/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.17.part.txt#L589-L670]]"
      - "[[sources/compute-architecture/20261221/supplement/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.17.part.txt#L821-L884]]"
  - id: miss-penalty-critical-word-and-buses
    polish_tone_name: "Gary Chen"
    polish_tone: "gary-chen"
    polish_model: "google/gemini-3.8-flash"
    author: "google/gemini-3.8-flash"
    title: "縮短快取 Miss Penalty：從 Critical Word First、Early Restart 到多匯流排與 HBM LLC"
    purpose: "能說明 critical word first、early restart 與多記憶體匯流排／HBM LLC 如何縮短 miss penalty。"
    sources:
      - "[[sources/compute-architecture/20261221/course/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.4.part.txt#L1445-L1471]]"
      - "[[sources/compute-architecture/20261221/course/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.4.part.txt#L1927-L2001]]"
      - "[[sources/compute-architecture/20261221/supplement/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.17.part.txt#L1474-L1514]]"
  - id: miss-rate-replacement-and-blocking
    polish_tone_name: "Gary Chen"
    polish_tone: "gary-chen"
    polish_model: "google/gemini-3.8-flash"
    author: "google/gemini-3.8-flash"
    title: "降低快取失誤率：從硬體替換策略到編譯器迴圈最佳化"
    purpose: "能比較 MIN、LRU、NRU、2-bit 替換策略，並用 loop interchange 與 blocking 降低 miss rate。"
    sources:
      - "[[sources/compute-architecture/20261221/course/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.4.part.txt#L1209-L1270]]"
      - "[[sources/compute-architecture/20261221/course/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.4.part.txt#L1472-L1638]]"
      - "[[sources/compute-architecture/20261221/supplement/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.17.part.txt#L325-L354]]"
      - "[[sources/compute-architecture/20261221/supplement/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.17.part.txt#L885-L969]]"
  - id: prefetch-parallelism-and-tradeoffs
    polish_tone_name: "Gary Chen"
    polish_tone: "gary-chen"
    polish_model: "google/gemini-3.8-flash"
    author: "google/gemini-3.8-flash"
    title: "硬體與編譯器預先擷取的效益、功耗與十項記憶體最佳化複雜度權衡"
    purpose: "能說明硬體與編譯器 prefetch 的效益與功耗，並用 Figure 2.17 的複雜度權衡比較十項最佳化。"
    sources:
      - "[[sources/compute-architecture/20261221/course/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.4.part.txt#L1639-L1690]]"
      - "[[sources/compute-architecture/20261221/course/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.4.part.txt#L1808-L1926]]"
      - "[[sources/compute-architecture/20261221/course/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.4.part.txt#L2002-L2017]]"
      - "[[sources/compute-architecture/20261221/supplement/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.17.part.txt#L1663-L1670]]"
created: 2026-12-21
updated: 2026-12-21
---

# 記憶體階層的十項進階最佳化

## Lesson

在基本快取之外，還有針對 hit time、頻寬、miss penalty、miss rate 與 prefetch 平行度五類指標的最佳化。這個 node 逐項說明十項進階技術，並用複雜度與效益的對照表整理取捨。

## Steps

1. [平衡快取命中時間與功耗：管線化 L1、路預測、Victim Cache 與多 Bank 架構](advanced-memory-optimizations/hit-time-and-power.md)
2. [提升快取頻寬與隱藏延遲：記憶體交錯、多 Port 與非阻塞快取架構](advanced-memory-optimizations/bandwidth-banks-and-nonblocking.md)
3. [縮短快取 Miss Penalty：從 Critical Word First、Early Restart 到多匯流排與 HBM LLC](advanced-memory-optimizations/miss-penalty-critical-word-and-buses.md)
4. [降低快取失誤率：從硬體替換策略到編譯器迴圈最佳化](advanced-memory-optimizations/miss-rate-replacement-and-blocking.md)
5. [硬體與編譯器預先擷取的效益、功耗與十項記憶體最佳化複雜度權衡](advanced-memory-optimizations/prefetch-parallelism-and-tradeoffs.md)
