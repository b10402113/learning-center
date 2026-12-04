---
id: harmful-content-detection
title: "設計有害內容偵測"
subject: grokking-ai
tier: 3
order: 20
status: written
tone: gary-chen
goal: "畫出風險漏斗，並解釋為何用曝光率而不是上傳數衡量成效。"
digests:
  - "24. Design Harmful Content Detection.en.md"
prerequisites:
  - learn/grokking-ai/nodes/fraud-detection.md
steps:
  - id: funnel-problem-and-three-constraints
    polish_tone_name: "Gary Chen"
    polish_tone: "gary-chen"
    polish_model: "google/gemini-3.8-flash"
    author: "google/gemini-3.8-flash"
    title: "有害內容偵測：為什麼需要風險漏斗？"
    purpose: "說明有害內容是判斷題，並講出多模態、非金錢代價、巨量良性內容如何逼出風險漏斗。"
    sources:
      - "[[sources/grokking-ai/20261119/course/24. Design Harmful Content Detection.en.txt#L1-L31]]"
  - id: prevalence-over-uploads
    polish_tone_name: "Gary Chen"
    polish_tone: "gary-chen"
    polish_model: "google/gemini-3.8-flash"
    author: "google/gemini-3.8-flash"
    title: "衡量有害內容的盛行率：為何該看曝光次數而非上傳篇數？"
    purpose: "用曝光率而非上傳數定義 prevalence，並說明獨立抽樣與誤刪率護欄怎麼運作。"
    sources:
      - "[[sources/grokking-ai/20261119/course/24. Design Harmful Content Detection.en.txt#L33-L41]]"
  - id: labels-and-evasion
    polish_tone_name: "Gary Chen"
    polish_tone: "gary-chen"
    polish_model: "google/gemini-3.8-flash"
    author: "google/gemini-3.8-flash"
    title: "有害內容偵測：標籤來源與防禦規避手法"
    purpose: "從檢舉佇列、申訴與主動學習取得標籤，並用正規化、同形字對映與 OCR 化解規避。"
    sources:
      - "[[sources/grokking-ai/20261119/course/24. Design Harmful Content Detection.en.txt#L43-L59]]"
  - id: four-stage-risk-funnel
    polish_tone_name: "Gary Chen"
    polish_tone: "gary-chen"
    polish_model: "google/gemini-3.8-flash"
    author: "google/gemini-3.8-flash"
    title: "有害內容偵測的四階段風險漏斗與行動階梯"
    purpose: "說出四階段風險漏斗、允許／降觸及／下架的行動階梯，以及門檻由誰設定。"
    sources:
      - "[[sources/grokking-ai/20261119/course/24. Design Harmful Content Detection.en.txt#L61-L93]]"
  - id: operating-and-cost
    polish_tone_name: "Gary Chen"
    polish_tone: "gary-chen"
    polish_model: "google/gemini-3.8-flash"
    author: "google/gemini-3.8-flash"
    title: "有害內容偵測的一日流程：觸及分層、模型防護網與成本精算"
    purpose: "追蹤貼文一日流程，講觸及分層重評、失敗模式與上線檢查，並用單位成本算帳單。"
    sources:
      - "[[sources/grokking-ai/20261119/course/24. Design Harmful Content Detection.en.txt#L95-L139]]"
created: 2026-11-19
updated: 2026-12-04
---

# 設計有害內容偵測

## Lesson

有害內容沿用詐騙的判斷形狀與對手，但多出三個新問題：輸入是多模態的、兩種錯誤的代價無法用錢比較、而且正常內容的量是違規內容的幾百倍。這三點合起來把設計推成一條風險漏斗，並且把衡量單位從「上傳數」換成「曝光數」。

## Steps

1. [有害內容偵測：為什麼需要風險漏斗？](harmful-content-detection/funnel-problem-and-three-constraints.md)
2. [衡量有害內容的盛行率：為何該看曝光次數而非上傳篇數？](harmful-content-detection/prevalence-over-uploads.md)
3. [有害內容偵測：標籤來源與防禦規避手法](harmful-content-detection/labels-and-evasion.md)
4. [有害內容偵測的四階段風險漏斗與行動階梯](harmful-content-detection/four-stage-risk-funnel.md)
5. [有害內容偵測的一日流程：觸及分層、模型防護網與成本精算](harmful-content-detection/operating-and-cost.md)
