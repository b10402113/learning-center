---
id: capstone-product-and-agent
title: "產品與代理總驗收：SaaS 功能與客服代理"
subject: grokking-ai
tier: 6
order: 34
status: draft
goal: "走完兩個產品／代理 capstone，把護欄、租戶隔離與「錢的上限寫在程式碼裡」講清楚。"
digests:
  - "47. Capstone AI Features for a SaaS Product.en.md"
  - "55. Capstone A Customer-Support Agent.en.md"
prerequisites:
  - learn/grokking-ai/nodes/genai-product-designs.md
  - learn/grokking-ai/nodes/safety-and-guardrails.md
  - learn/grokking-ai/nodes/agentic-systems.md
  - learn/grokking-ai/nodes/agent-evaluation-and-autonomy.md
steps: []
created: 2026-11-19
updated: 2026-11-19
---

# 產品與代理總驗收：SaaS 功能與客服代理

## Lesson

最後兩個 capstone 把產品與代理合在一起考。  
一個是四萬個租戶的 CRM，重點是別把三個功能做成三份重複的難題，以及租戶隔離絕不能拿來交換。  
另一個是每天四萬通對話的客服代理，重點是一句「不可以退超過三十元」寫在提示裡只是請求，寫在工具程式碼裡才是規則。

## Steps

<!-- /nodes fills this ordered list — one link per step entry. -->
