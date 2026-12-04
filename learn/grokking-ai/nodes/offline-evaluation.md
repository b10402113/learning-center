---
id: offline-evaluation
title: "離線評估：挑對指標"
subject: grokking-ai
tier: 2
order: 13
status: written
tone: monke
goal: "依輸出形狀與 base rate 選指標，並區分「排序能力」與「校準」這兩件事。"
digests:
  - "14. Offline Evaluation Choosing the Metric.en.md"
prerequisites:
  - learn/grokking-ai/nodes/model-serving-and-rollout.md
steps:
  - id: offline-eval-purpose
    polish_tone_name: "Monke"
    polish_tone: "monke"
    polish_model: "z-ai/glm-5.3-flash"
    author: "z-ai/glm-5.3-flash"
    title: "離線評估：先篩選候選，再選對指標"
    purpose: "說明離線評估只負責篩選候選，並用輸出形狀與 base rate 決定該看哪一種指標。"
    sources:
      - "[[sources/grokking-ai/20261119/course/14. Offline Evaluation Choosing the Metric.en.txt#L1-L19]]"
  - id: classification-metrics
    polish_tone_name: "Monke"
    polish_tone: "monke"
    polish_model: "z-ai/glm-5.3-flash"
    author: "z-ai/glm-5.3-flash"
    title: "詐欺偵測該看哪個指標？從 precision、recall 到 PR-AUC 的取捨"
    purpose: "在稀有正例下用 precision、recall 與門檻講清楚取捨，並選 PR-AUC 而不是 ROC-AUC。"
    sources:
      - "[[sources/grokking-ai/20261119/course/14. Offline Evaluation Choosing the Metric.en.txt#L21-L41]]"
  - id: ranking-metrics
    polish_tone_name: "Monke"
    polish_tone: "monke"
    polish_model: "z-ai/glm-5.3-flash"
    author: "z-ai/glm-5.3-flash"
    title: "排名系統離線評估：從兩階段漏斗看懂 Recall@K、NDCG 與 MRR"
    purpose: "用兩階段漏斗說明 recall@K、NDCG、MRR 各衡量什麼，以及標籤從哪裡來。"
    sources:
      - "[[sources/grokking-ai/20261119/course/14. Offline Evaluation Choosing the Metric.en.txt#L43-L71]]"
  - id: regression-metrics
    polish_tone_name: "Monke"
    polish_tone: "monke"
    polish_model: "z-ai/glm-5.3-flash"
    author: "z-ai/glm-5.3-flash"
    title: "用 MAE、RMSE、P90 找出回歸模型錯得最痛的地方"
    purpose: "用 MAE、RMSE、P90 與分段誤差，說出回歸模型哪裡錯得最痛。"
    sources:
      - "[[sources/grokking-ai/20261119/course/14. Offline Evaluation Choosing the Metric.en.txt#L73-L84]]"
  - id: calibration-and-baselines
    polish_tone_name: "Monke"
    polish_tone: "monke"
    polish_model: "z-ai/glm-5.3-flash"
    author: "z-ai/glm-5.3-flash"
    title: "校準與排序是兩回事：讀懂離線評估的數字"
    purpose: "區分校準與排序能力，並用 naive/incumbent 兩個 baseline 與 proxy 判讀數字是否可信。"
    sources:
      - "[[sources/grokking-ai/20261119/course/14. Offline Evaluation Choosing the Metric.en.txt#L85-L129]]"
created: 2026-11-19
updated: 2026-12-04
---

# 離線評估：挑對指標

## Lesson

離線評估只有一個工作：決定哪些候選模型值得進入線上實驗，而不是決定哪一個上線。兩個事實就決定了該用哪個指標——輸出形狀（分類、排序或回歸）與 base rate。而在稀有事件上，排序能力與校準是兩件不同的事，不能只用一個數字交代。

## Steps

1. [離線評估：先篩選候選，再選對指標](offline-evaluation/offline-eval-purpose.md)
2. [詐欺偵測該看哪個指標？從 precision、recall 到 PR-AUC 的取捨](offline-evaluation/classification-metrics.md)
3. [排名系統離線評估：從兩階段漏斗看懂 Recall@K、NDCG 與 MRR](offline-evaluation/ranking-metrics.md)
4. [用 MAE、RMSE、P90 找出回歸模型錯得最痛的地方](offline-evaluation/regression-metrics.md)
5. [校準與排序是兩回事：讀懂離線評估的數字](offline-evaluation/calibration-and-baselines.md)
