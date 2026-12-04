---
id: training-vs-serving
title: "訓練與服務是兩個系統"
subject: grokking-ai
tier: 2
order: 7
status: written
tone: monke
goal: "用「兩個系統共用一個模型」開場，說明兩邊的取捨、訓練管線四階段，以及 skew 與 rollback。"
digests:
  - "8. Training vs Serving.en.md"
prerequisites:
  - learn/grokking-ai/nodes/ml-system-planes.md
steps:
  - id: two-systems-one-model
    polish_tone_name: "Monke"
    polish_tone: "monke"
    polish_model: "z-ai/glm-5.3-flash"
    author: "z-ai/glm-5.3-flash"
    title: "兩個系統共用一個模型：訓練面與服務面的相反取捨"
    purpose: "用「兩個系統共用一個模型」說明訓練面與服務面在吞吐量、延遲與失敗模式上的相反取捨。"
    sources:
      - "[[sources/grokking-ai/20261119/course/8. Training vs Serving.en.txt#L1-L43]]"
  - id: training-pipeline-four-stages
    polish_tone_name: "Monke"
    polish_tone: "monke"
    polish_model: "z-ai/glm-5.3-flash"
    author: "z-ai/glm-5.3-flash"
    title: "從原始資料到可回滾的模型：訓練管線的四個階段"
    purpose: "依序講出訓練管線四階段，並說明註冊時要留下哪些 lineage 才讓 rollback 可行。"
    sources:
      - "[[sources/grokking-ai/20261119/course/8. Training vs Serving.en.txt#L45-L89]]"
  - id: serving-latency-and-fallback
    polish_tone_name: "Monke"
    polish_tone: "monke"
    polish_model: "z-ai/glm-5.3-flash"
    author: "z-ai/glm-5.3-flash"
    title: "100 毫秒的預算：外送時間預測在服務面的延遲取捨"
    purpose: "用 100ms 延遲預算說明服務面取捨，並分清 fallback 與 rollback 何時用哪一個。"
    sources:
      - "[[sources/grokking-ai/20261119/course/8. Training vs Serving.en.txt#L91-L111]]"
  - id: training-serving-skew
    polish_tone_name: "Monke"
    polish_tone: "monke"
    polish_model: "z-ai/glm-5.3-flash"
    author: "z-ai/glm-5.3-flash"
    title: "Training-Serving Skew：模型上線後悄悄變差的真正原因"
    purpose: "定義 training-serving skew，說出兩大成因與解方，並分清它與 distribution shift。"
    sources:
      - "[[sources/grokking-ai/20261119/course/8. Training vs Serving.en.txt#L113-L153]]"
created: 2026-11-19
updated: 2026-12-04
---

# 訓練與服務是兩個系統

## Lesson

最有用的開場句是「這是兩個系統共用一個模型」。訓練追求吞吐量，可以排隊、可以用 spot instance、失敗是軟的；服務追求延遲，必須隨時在線、失敗是硬的。把這兩個盒子分開畫，後面關於 skew、rollback 與版本的問題就有一半先被回答了。

## Steps

1. [兩個系統共用一個模型：訓練面與服務面的相反取捨](training-vs-serving/two-systems-one-model.md)
2. [從原始資料到可回滾的模型：訓練管線的四個階段](training-vs-serving/training-pipeline-four-stages.md)
3. [100 毫秒的預算：外送時間預測在服務面的延遲取捨](training-vs-serving/serving-latency-and-fallback.md)
4. [Training-Serving Skew：模型上線後悄悄變差的真正原因](training-vs-serving/training-serving-skew.md)
