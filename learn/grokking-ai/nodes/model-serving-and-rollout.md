---
id: model-serving-and-rollout
title: "模型服務的基本功"
subject: grokking-ai
tier: 2
order: 12
status: written
tone: monke
goal: "說出延遲預算怎麼切、P99 怎麼看、rollout 階梯與 fallback 階梯怎麼設計。"
digests:
  - "13. Model Serving Basics.en.md"
prerequisites:
  - learn/grokking-ai/nodes/features-and-feature-stores.md
  - learn/grokking-ai/nodes/inference-modes.md
steps:
  - id: stateless-model-server
    polish_tone_name: "Monke"
    polish_tone: "monke"
    polish_model: "z-ai/glm-5.3-flash"
    author: "z-ai/glm-5.3-flash"
    title: "模型伺服化基礎：讓訓練好的模型即時回答請求"
    purpose: "畫出無狀態模型伺服器如何載入版本、用 replica 與就緒檢查即時回答請求，並判斷何時該把模型放進應用程式內。"
    sources:
      - "[[sources/grokking-ai/20261119/course/13. Model Serving Basics.en.txt#L1-L29]]"
  - id: latency-budget-and-p99
    polish_tone_name: "Monke"
    polish_tone: "monke"
    polish_model: "z-ai/glm-5.3-flash"
    author: "z-ai/glm-5.3-flash"
    title: "把端到端延遲切成五個階段：為什麼驗收要看 P99"
    purpose: "把端到端延遲切成五個階段，並說明為什麼驗收要看 P99 而不是平均值。"
    sources:
      - "[[sources/grokking-ai/20261119/course/13. Model Serving Basics.en.txt#L31-L49]]"
  - id: latency-fixes-and-sizing
    polish_tone_name: "Monke"
    polish_tone: "monke"
    polish_model: "z-ai/glm-5.3-flash"
    author: "z-ai/glm-5.3-flash"
    title: "依瓶頸選對修正：特徵快取、批次與模型壓縮"
    purpose: "依瓶頸選對修正——特徵快取、批次、模型壓縮——並用失敗而非流量決定 replica 數。"
    sources:
      - "[[sources/grokking-ai/20261119/course/13. Model Serving Basics.en.txt#L51-L79]]"
  - id: rollout-ladder
    polish_tone_name: "Monke"
    polish_tone: "monke"
    polish_model: "z-ai/glm-5.3-flash"
    author: "z-ai/glm-5.3-flash"
    title: "模型上線的 rollout 階梯：每一階都能停，rollback 條件先寫好"
    purpose: "設計一條每一階都能停下來的 rollout 階梯，並在上線前先寫好 rollback 觸發條件。"
    sources:
      - "[[sources/grokking-ai/20261119/course/13. Model Serving Basics.en.txt#L81-L113]]"
  - id: fallback-ladder
    polish_tone_name: "Monke"
    polish_tone: "monke"
    polish_model: "z-ai/glm-5.3-flash"
    author: "z-ai/glm-5.3-flash"
    title: "模型逾時怎麼辦：設計 fallback 階梯，並決定 fail open 還是 fail closed"
    purpose: "用最高可行的一階回答請求設計 fallback 階梯，並在逾時時做出 fail open 或 fail closed 的決定。"
    sources:
      - "[[sources/grokking-ai/20261119/course/13. Model Serving Basics.en.txt#L115-L141]]"
created: 2026-11-19
updated: 2026-12-04
---

# 模型服務的基本功

## Lesson

存下來的模型不會回答任何人。服務是讓它對即時請求作答：無狀態的模型伺服器、切成階段的延遲預算、以 P99 而不是平均值驗收，以及一條每一個階梯都能停下來的上線階梯。伺服器數量往往由失敗而不是流量決定。

## Steps

1. [模型伺服化基礎：讓訓練好的模型即時回答請求](model-serving-and-rollout/stateless-model-server.md)
2. [把端到端延遲切成五個階段：為什麼驗收要看 P99](model-serving-and-rollout/latency-budget-and-p99.md)
3. [依瓶頸選對修正：特徵快取、批次與模型壓縮](model-serving-and-rollout/latency-fixes-and-sizing.md)
4. [模型上線的 rollout 階梯：每一階都能停，rollback 條件先寫好](model-serving-and-rollout/rollout-ladder.md)
5. [模型逾時怎麼辦：設計 fallback 階梯，並決定 fail open 還是 fail closed](model-serving-and-rollout/fallback-ladder.md)
