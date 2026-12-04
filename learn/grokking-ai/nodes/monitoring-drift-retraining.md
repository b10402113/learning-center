---
id: monitoring-drift-retraining
title: "監控、漂移與重訓"
subject: grokking-ai
tier: 2
order: 14
status: written
tone: monke
goal: "分開資料漂移與概念漂移，並用四層監控與三種重訓節奏回應。"
digests:
  - "15. Monitoring, Drift, and Retraining.en.md"
prerequisites:
  - learn/grokking-ai/nodes/offline-evaluation.md
steps:
  - id: data-vs-concept-drift
    polish_tone_name: "Monke"
    polish_tone: "monke"
    polish_model: "z-ai/glm-5.3-flash"
    author: "z-ai/glm-5.3-flash"
    title: "資料漂移與概念漂移：模型品質下滑的兩種原因，兩種修法"
    purpose: "分清資料漂移與概念漂移，說明各自為何需要不同修法，並把它們與當機、部署 bug、skew 分開。"
    sources:
      - "[[sources/grokking-ai/20261119/course/15. Monitoring, Drift, and Retraining.en.txt#L1-L31]]"
  - id: four-monitoring-layers
    polish_tone_name: "Monke"
    polish_tone: "monke"
    polish_model: "z-ai/glm-5.3-flash"
    author: "z-ai/glm-5.3-flash"
    title: "監控四層：由快到真，只有 L4 需要標籤"
    purpose: "由快到真排出四層監控，說明只有 L4 需要標籤、標籤延遲如何讓 L2/L3 成為早期預警。"
    sources:
      - "[[sources/grokking-ai/20261119/course/15. Monitoring, Drift, and Retraining.en.txt#L33-L77]]"
  - id: retraining-cadences-and-window
    polish_tone_name: "Monke"
    polish_tone: "monke"
    polish_model: "z-ai/glm-5.3-flash"
    author: "z-ai/glm-5.3-flash"
    title: "模型上線之後：三種重訓節奏與重訓視窗怎麼選"
    purpose: "比較 scheduled、triggered、online learning 三種重訓節奏，並用誤差成長量決定視窗與近期加權。"
    sources:
      - "[[sources/grokking-ai/20261119/course/15. Monitoring, Drift, and Retraining.en.txt#L79-L107]]"
  - id: retrain-gates-and-promotion
    polish_tone_name: "Monke"
    polish_tone: "monke"
    polish_model: "z-ai/glm-5.3-flash"
    author: "z-ai/glm-5.3-flash"
    title: "重訓不是按下去就好：用四道閘門守住每一次模型更新"
    purpose: "用資料檢查、離線評估、shadow、canary 四道閘門守著重訓，並分工 auto-retrain 與 human-promote。"
    sources:
      - "[[sources/grokking-ai/20261119/course/15. Monitoring, Drift, and Retraining.en.txt#L109-L125]]"
  - id: feedback-loops-and-exploration
    polish_tone_name: "Monke"
    polish_tone: "monke"
    polish_model: "z-ai/glm-5.3-flash"
    author: "z-ai/glm-5.3-flash"
    title: "上線之後才是開始：漂移、回饋迴圈與誠實的訓練資料"
    purpose: "解釋模型如何用回饋迴圈扭曲自己的訓練資料，並用 exploration 與小額損失預算讓資料保持誠實。"
    sources:
      - "[[sources/grokking-ai/20261119/course/15. Monitoring, Drift, and Retraining.en.txt#L127-L151]]"
created: 2026-11-19
updated: 2026-12-04
---

# 監控、漂移與重訓

## Lesson

漂移是模型品質隨著世界改變而衰減，而且它不會發出任何錯誤。資料漂移是輸入分布移動，概念漂移是輸入與結果的關係改變，兩者需要不同的回應。四層監控由快到真，但只有需要標籤的那一層直接量到品質。

## Steps

1. [資料漂移與概念漂移：模型品質下滑的兩種原因，兩種修法](monitoring-drift-retraining/data-vs-concept-drift.md)
2. [監控四層：由快到真，只有 L4 需要標籤](monitoring-drift-retraining/four-monitoring-layers.md)
3. [模型上線之後：三種重訓節奏與重訓視窗怎麼選](monitoring-drift-retraining/retraining-cadences-and-window.md)
4. [重訓不是按下去就好：用四道閘門守住每一次模型更新](monitoring-drift-retraining/retrain-gates-and-promotion.md)
5. [上線之後才是開始：漂移、回饋迴圈與誠實的訓練資料](monitoring-drift-retraining/feedback-loops-and-exploration.md)
