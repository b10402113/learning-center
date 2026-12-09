---
id: reliable-scalable-maintainable
title: "可靠性、可擴展性與可維護性"
subject: data-intensive
tier: 1
order: 1
status: written
tone: monke
goal: "能用可靠性、可擴展性與可維護性三個非功能需求描述資料系統，並以負載參數與回應時間分布衡量效能。"
digests:
  - Designing Data-Intensive Applications.1.part.md
prerequisites: []
steps:
  - id: reliability-faults-failures
    polish_tone_name: "Monke"
    polish_tone: "monke"
    polish_model: "google/gemini-3.8-flash"
    author: "google/gemini-3.8-flash"
    title: "建構可靠的資料系統：Fault、Failure 與各類故障的因應之道"
    purpose: "能說明資料系統的可靠性：區分 fault 與 failure，並指出硬體、軟體與人為故障的因應方式。"
    sources:
      - "[[sources/data-intensive/20261209/course/Designing Data-Intensive Applications.1.part.txt#L822-L1124]]"
  - id: scalability-load-parameters
    polish_tone_name: "Monke"
    polish_tone: "monke"
    polish_model: "google/gemini-3.8-flash"
    author: "google/gemini-3.8-flash"
    title: "怎麼描述系統負載？從 Twitter 讀寫策略看架構如何隨負載演進"
    purpose: "能用負載參數與 Twitter 的讀寫範例描述負載，並說明讀寫策略如何隨負載成長調整。"
    sources:
      - "[[sources/data-intensive/20261209/course/Designing Data-Intensive Applications.1.part.txt#L1125-L1223]]"
  - id: performance-response-time-percentiles
    polish_tone_name: "Monke"
    polish_tone: "monke"
    polish_model: "google/gemini-3.8-flash"
    author: "google/gemini-3.8-flash"
    title: "如何衡量系統效能：從吞吐量、回應時間分布到尾部延遲"
    purpose: "能用吞吐量、回應時間分布與百分位（p95、p99）衡量效能，並解釋尾部延遲的影響。"
    sources:
      - "[[sources/data-intensive/20261209/course/Designing Data-Intensive Applications.1.part.txt#L1224-L1375]]"
  - id: coping-with-load
    polish_tone_name: "Monke"
    polish_tone: "monke"
    polish_model: "google/gemini-3.8-flash"
    author: "google/gemini-3.8-flash"
    title: "應對系統負載：Scale Up、Scale Out 與架構擴充策略"
    purpose: "能比較 scale up 與 scale out、彈性與手動擴充，並依實際負載參數選擇架構。"
    sources:
      - "[[sources/data-intensive/20261209/course/Designing Data-Intensive Applications.1.part.txt#L1376-L1435]]"
  - id: maintainability-operability-evolvability
    polish_tone_name: "Monke"
    polish_tone: "monke"
    polish_model: "google/gemini-3.8-flash"
    author: "google/gemini-3.8-flash"
    title: "打造好維護的系統：可操作性、簡潔性與可演化性"
    purpose: "能說明可維護性的三個面向——可操作性、簡潔性與可演化性，並舉出對應做法。"
    sources:
      - "[[sources/data-intensive/20261209/course/Designing Data-Intensive Applications.1.part.txt#L1436-L1634]]"
created: 2026-12-09
updated: 2026-12-09
---

# 可靠性、可擴展性與可維護性

## Lesson

資料密集系統的成敗取決於非功能需求，而不是單一工具。這個 node 先建立可靠性、可擴展性、可維護性的心智模型，再教你用負載參數與回應時間分布具體描述效能，成為後續所有主題的共同語言。

## Steps

1. [建構可靠的資料系統：Fault、Failure 與各類故障的因應之道](reliable-scalable-maintainable/reliability-faults-failures.md)
2. [怎麼描述系統負載？從 Twitter 讀寫策略看架構如何隨負載演進](reliable-scalable-maintainable/scalability-load-parameters.md)
3. [如何衡量系統效能：從吞吐量、回應時間分布到尾部延遲](reliable-scalable-maintainable/performance-response-time-percentiles.md)
4. [應對系統負載：Scale Up、Scale Out 與架構擴充策略](reliable-scalable-maintainable/coping-with-load.md)
5. [打造好維護的系統：可操作性、簡潔性與可演化性](reliable-scalable-maintainable/maintainability-operability-evolvability.md)
