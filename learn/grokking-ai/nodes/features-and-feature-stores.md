---
id: features-and-feature-stores
title: "特徵與特徵儲存"
subject: grokking-ai
tier: 2
order: 9
status: written
tone: monke
goal: "從五種訊號源取特徵，說出批次／串流／請求時三條路徑與 point-in-time 正確性。"
digests:
  - "10. Features and Feature Stores.en.md"
prerequisites:
  - learn/grokking-ai/nodes/training-vs-serving.md
  - learn/grokking-ai/nodes/labels-and-training-data.md
steps:
  - id: finding-features
    polish_tone_name: "Monke"
    polish_tone: "monke"
    polish_model: "z-ai/glm-5.3-flash"
    author: "z-ai/glm-5.3-flash"
    title: "特徵是什麼？用五種訊號源快速列出特徵，再依變化頻率分成四桶"
    purpose: "用五種訊號源替一個預測題列出約十個特徵，並依變化頻率分成四桶。"
    sources:
      - "[[sources/grokking-ai/20261119/course/10. Features and Feature Stores.en.txt#L1-L39]]"
  - id: feature-preprocessing-and-encoding
    polish_tone_name: "Monke"
    polish_tone: "monke"
    polish_model: "z-ai/glm-5.3-flash"
    author: "z-ai/glm-5.3-flash"
    title: "數值與類別特徵的轉換：log、分桶、正規化、one-hot、embedding 與 hashing"
    purpose: "依重尾與基數，替數值特徵選 log／分桶／正規化，替類別特徵選 one-hot／embedding／hashing。"
    sources:
      - "[[sources/grokking-ai/20261119/course/10. Features and Feature Stores.en.txt#L41-L57]]"
  - id: batch-streaming-and-store
    polish_tone_name: "Monke"
    polish_tone: "monke"
    polish_model: "z-ai/glm-5.3-flash"
    author: "z-ai/glm-5.3-flash"
    title: "特徵的兩隻手臂與兩張臉：用單一定義避免訓練服務偏差"
    purpose: "為每個特徵選批次或串流手臂，並用單一定義餵離線與線上兩張臉，避免訓練服務偏差。"
    sources:
      - "[[sources/grokking-ai/20261119/course/10. Features and Feature Stores.en.txt#L59-L85]]"
  - id: point-in-time-and-freshness
    author: "z-ai/glm-5.3-flash"
    title: "用 Point-in-Time Join 防止資料洩漏：請求時特徵與過期特徵的兩條防線"
    purpose: "用 point-in-time join 防洩漏，並替請求時特徵與過期特徵各設計一條防線。"
    sources:
      - "[[sources/grokking-ai/20261119/course/10. Features and Feature Stores.en.txt#L87-L141]]"
created: 2026-11-19
updated: 2026-12-04
---

# 特徵與特徵儲存

## Lesson

特徵是模型在預測當下能知道的值，而且絕不能包含標籤。實務上的難題不是「想到什麼特徵」，而是三件事：同一個特徵要從哪條路徑算（批次、串流或請求時）、離線與線上怎麼共用同一個定義、以及 join 的時候怎麼只用當時真的存在的值。

## Steps

1. [特徵是什麼？用五種訊號源快速列出特徵，再依變化頻率分成四桶](features-and-feature-stores/finding-features.md)
2. [數值與類別特徵的轉換：log、分桶、正規化、one-hot、embedding 與 hashing](features-and-feature-stores/feature-preprocessing-and-encoding.md)
3. [特徵的兩隻手臂與兩張臉：用單一定義避免訓練服務偏差](features-and-feature-stores/batch-streaming-and-store.md)
4. [用 Point-in-Time Join 防止資料洩漏：請求時特徵與過期特徵的兩條防線](features-and-feature-stores/point-in-time-and-freshness.md)
