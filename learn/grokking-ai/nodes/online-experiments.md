---
id: online-experiments
title: "線上實驗與 A/B 測試"
subject: grokking-ai
tier: 2
order: 15
status: written
tone: monke
goal: "說明為何離線只是篩選，並講清 shadow→canary→A/B 的順序、護欄與讀數陷阱。"
digests:
  - "16. Online Experiments and AB Testing.en.md"
prerequisites:
  - learn/grokking-ai/nodes/offline-evaluation.md
  - learn/grokking-ai/nodes/monitoring-drift-retraining.md
steps:
  - id: offline-is-a-filter
    polish_tone_name: "Monke"
    polish_tone: "monke"
    polish_model: "z-ai/glm-5.3-flash"
    author: "z-ai/glm-5.3-flash"
    title: "離線評估為什麼只能當篩選：三個繞不過去的落差"
    purpose: "用 proxy、回饋迴路與 serving 不是 scoring 三個落差，說明離線評估為什麼只能當篩選。"
    sources:
      - "[[sources/grokking-ai/20261119/course/16. Online Experiments and AB Testing.en.txt#L1-L23]]"
  - id: offline-gate-and-shadow
    polish_tone_name: "Monke"
    polish_tone: "monke"
    polish_model: "z-ai/glm-5.3-flash"
    author: "z-ai/glm-5.3-flash"
    title: "從離線閘門到 canary：一個新模型上線前的完整關卡"
    purpose: "講清楚離線閘門與 shadow 模式各擋掉什麼，再用 canary 與 rollback trigger 說明上線順序。"
    sources:
      - "[[sources/grokking-ai/20261119/course/16. Online Experiments and AB Testing.en.txt#L23-L43]]"
  - id: ab-test-mechanics
    polish_tone_name: "Monke"
    polish_tone: "monke"
    polish_model: "z-ai/glm-5.3-flash"
    author: "z-ai/glm-5.3-flash"
    title: "設計一個有檢定力的 A/B 測試：事前決定的五件事"
    purpose: "用使用者層級雜湊、主／護欄／診斷指標與預先寫好的規則，設計一個有檢定力的 A/B 測試。"
    sources:
      - "[[sources/grokking-ai/20261119/course/16. Online Experiments and AB Testing.en.txt#L45-L77]]"
  - id: reading-results-and-alternatives
    polish_tone_name: "Monke"
    polish_tone: "monke"
    polish_model: "z-ai/glm-5.3-flash"
    author: "z-ai/glm-5.3-flash"
    title: "讀懂 A/B 測試：先看群組大小，別掉進 Peaking 陷阱"
    purpose: "讀出群組大小與 peaking 陷阱，並依情境選 interleaving、switchback、bandit 或提高敏感度。"
    sources:
      - "[[sources/grokking-ai/20261119/course/16. Online Experiments and AB Testing.en.txt#L79-L139]]"
created: 2026-11-19
updated: 2026-12-04
---

# 線上實驗與 A/B 測試

## Lesson

離線 AUC 從 0.78 升到 0.80 不代表生意會變好。離線只問模型多貼合過去的點擊，生產問的是商業結果；中間還有 proxy、回饋迴路與「服務不是評分」三個落差。所以順序是離線閘門、shadow 模式、最後才是 A/B 測試。

## Steps

1. [離線評估為什麼只能當篩選：三個繞不過去的落差](online-experiments/offline-is-a-filter.md)
2. [從離線閘門到 canary：一個新模型上線前的完整關卡](online-experiments/offline-gate-and-shadow.md)
3. [設計一個有檢定力的 A/B 測試：事前決定的五件事](online-experiments/ab-test-mechanics.md)
4. [讀懂 A/B 測試：先看群組大小，別掉進 Peaking 陷阱](online-experiments/reading-results-and-alternatives.md)
