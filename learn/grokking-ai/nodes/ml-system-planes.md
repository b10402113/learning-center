---
id: ml-system-planes
title: "ML 系統的基本結構"
subject: grokking-ai
tier: 2
order: 6
status: written
tone: monke
goal: "畫出離線面、線上面與回饋迴路，並說出模型 registry、logs、feature store 三者怎麼把兩面接起來。"
digests:
  - "7. Introduction ML Systems Foundations.en.md"
prerequisites:
  - learn/grokking-ai/nodes/seven-step-framework.md
steps:
  - id: what-an-ml-system-is
    polish_tone_name: "Monke"
    polish_tone: "monke"
    polish_model: "z-ai/glm-5.3-flash"
    author: "z-ai/glm-5.3-flash"
    title: "模型只是幾毫秒：什麼才是真正的 ML 系統"
    purpose: "說明 ML 系統是模型以外的一整套，並用 100 毫秒預算指出模型只佔其中幾毫秒。"
    sources:
      - "[[sources/grokking-ai/20261119/course/7. Introduction ML Systems Foundations.en.txt#L1-L15]]"
      - "[[sources/grokking-ai/20261119/course/7. Introduction ML Systems Foundations.en.txt#L55-L59]]"
  - id: offline-online-feedback
    polish_tone_name: "Monke"
    polish_tone: "monke"
    polish_model: "z-ai/glm-5.3-flash"
    author: "z-ai/glm-5.3-flash"
    title: "機器學習系統的三大塊：離線面、線上面與回饋迴路"
    purpose: "畫出離線面、線上面與回饋迴路，並各用一句話說出它的職責與觸發方式。"
    sources:
      - "[[sources/grokking-ai/20261119/course/7. Introduction ML Systems Foundations.en.txt#L17-L37]]"
  - id: three-connecting-systems
    polish_tone_name: "Monke"
    polish_tone: "monke"
    polish_model: "z-ai/glm-5.3-flash"
    author: "z-ai/glm-5.3-flash"
    title: "把訓練和上線接起來：model registry、logs 與 feature store"
    purpose: "說出 registry、logs、feature store 各自把哪邊接到哪邊，以及共用特徵定義為何能防 skew。"
    sources:
      - "[[sources/grokking-ai/20261119/course/7. Introduction ML Systems Foundations.en.txt#L39-L53]]"
  - id: trace-one-prediction
    polish_tone_name: "Monke"
    polish_tone: "monke"
    polish_model: "z-ai/glm-5.3-flash"
    author: "z-ai/glm-5.3-flash"
    title: "一次晚間外送預測，看懂機器學習系統的三個平面"
    purpose: "用一次晚間外送預測走完三面，指出哪些步驟在使用者等待、哪些在他離開後才發生。"
    sources:
      - "[[sources/grokking-ai/20261119/course/7. Introduction ML Systems Foundations.en.txt#L61-L93]]"
  - id: six-mistakes-and-the-map
    polish_tone_name: "Monke"
    polish_tone: "monke"
    polish_model: "z-ai/glm-5.3-flash"
    author: "z-ai/glm-5.3-flash"
    title: "六個常見的 ML 系統設計錯誤：從兩面與迴路看懂整張圖"
    purpose: "說出六個常見設計錯誤，並用三句總結把兩面、迴路與後續十課接成一張圖。"
    sources:
      - "[[sources/grokking-ai/20261119/course/7. Introduction ML Systems Foundations.en.txt#L95-L153]]"
created: 2026-11-19
updated: 2026-12-04
---

# ML 系統的基本結構

## Lesson

一個 ML 系統不是一個模型檔，而是「產生預測、送出預測、讓預測維持準確」所需的全部東西。它有三個部分：離線面負責訓練，線上面負責推論，回饋迴路把真實結果帶回下一次訓練；而 registry、logs 與 feature store 是唯一跨越這三者的三條線。

## Steps

1. [模型只是幾毫秒：什麼才是真正的 ML 系統](ml-system-planes/what-an-ml-system-is.md)
2. [機器學習系統的三大塊：離線面、線上面與回饋迴路](ml-system-planes/offline-online-feedback.md)
3. [把訓練和上線接起來：model registry、logs 與 feature store](ml-system-planes/three-connecting-systems.md)
4. [一次晚間外送預測，看懂機器學習系統的三個平面](ml-system-planes/trace-one-prediction.md)
5. [六個常見的 ML 系統設計錯誤：從兩面與迴路看懂整張圖](ml-system-planes/six-mistakes-and-the-map.md)
