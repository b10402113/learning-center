---
id: single-agent-systems
title: "模型接手迴圈：Single-agent Systems"
subject: ai-agent-workflows
tier: 4
order: 5
status: written
tone: gary-chen
goal: "說明 single-agent 的迴圈、停止條件，並比較 ReAct、plan-and-execute、reflexion、CodeAct 的取捨。"
digests:
  - 7-planning-reflection.md
  - 13-what-is-a-single-agent-system.md
  - 14-react.md
  - 15-plan-execute.md
  - 16-reflexion-self-refining.md
  - 17-codeact.md
  - 18-single-agent-systems-scorecard.md
  - practical-ai-agents-code-exercise-main.md
prerequisites:
  - learn/ai-agent-workflows/nodes/boxes-and-arrows.md
  - learn/ai-agent-workflows/nodes/what-an-agent-can-do.md
  - learn/ai-agent-workflows/nodes/llm-powered-workflows.md
steps:
  - id: single-agent-loop
    polish_tone_name: "Gary Chen"
    polish_tone: "gary-chen"
    polish_model: "google/gemini-3.8-flash"
    author: "google/gemini-3.8-flash"
    title: "單一代理人系統的核心：迴圈、停止條件與設計原則"
    purpose: "能說明 single-agent 是模型、工具、指令加上一個迴圈，並為它設下停止條件。"
    sources:
      - "[[sources/ai-agent-workflows/20261204/course/13-what-is-a-single-agent-system.txt#L1-L236]]"
  - id: react
    polish_tone_name: "Gary Chen"
    polish_tone: "gary-chen"
    polish_model: "google/gemini-3.8-flash"
    author: "google/gemini-3.8-flash"
    title: "拆解 ReAct 代理架構：讓模型自主思考、呼叫工具與決定何時結束"
    purpose: "能說明 ReAct 的 thought→action→observation 迴圈，並解釋為何工具選擇與停止由模型決定。"
    sources:
      - "[[sources/ai-agent-workflows/20261204/course/14-react.txt#L1-L434]]"
      - "[[sources/ai-agent-workflows/20261204/supplement/practical-ai-agents-code-exercise-main/single-agents/careerReActAgent.js#L1-L146]]"
  - id: plan-and-execute
    polish_tone_name: "Gary Chen"
    polish_tone: "gary-chen"
    polish_model: "google/gemini-3.8-flash"
    author: "google/gemini-3.8-flash"
    title: "Plan-and-Execute 的運作取捨：何時該從一次規劃切換到 ReAct？"
    purpose: "能說明 plan-and-execute 一次規劃、依序執行的取捨，並判斷何時該改用 ReAct。"
    sources:
      - "[[sources/ai-agent-workflows/20261204/course/15-plan-execute.txt#L1-L126]]"
      - "[[sources/ai-agent-workflows/20261204/supplement/practical-ai-agents-code-exercise-main/single-agents/careerPlanAndExecuteAgent.js#L1-L207]]"
  - id: reflection-and-reflexion
    polish_tone_name: "Gary Chen"
    polish_tone: "gary-chen"
    polish_model: "google/gemini-3.8-flash"
    author: "google/gemini-3.8-flash"
    title: "Agent 的反思機制：為什麼需要外部訊號？剖析 Self-Refine、Reflexion 與成本陷阱"
    purpose: "能說明 reflection 需要外部訊號、self-refine 與 reflexion 的差異，以及反思的成本。"
    sources:
      - "[[sources/ai-agent-workflows/20261204/course/7-planning-reflection.txt#L1-L410]]"
      - "[[sources/ai-agent-workflows/20261204/course/16-reflexion-self-refining.txt#L1-L151]]"
  - id: codeact-and-scorecard
    polish_tone_name: "Gary Chen"
    polish_tone: "gary-chen"
    polish_model: "google/gemini-3.8-flash"
    author: "google/gemini-3.8-flash"
    title: "以程式碼為動作：CodeAct 的取捨與單代理系統計分板"
    purpose: "能說明 CodeAct 用程式碼當動作的取捨，並用計分板總結 single-agent 相對 workflow 的得失。"
    sources:
      - "[[sources/ai-agent-workflows/20261204/course/17-codeact.txt#L1-L127]]"
      - "[[sources/ai-agent-workflows/20261204/course/18-single-agent-systems-scorecard.txt#L1-L141]]"
created: 2026-12-04
updated: 2026-12-04
---

# 模型接手迴圈：Single-agent Systems

## Lesson

當模型自己決定下一步，系統就從 workflow 變成 single-agent：一個模型、工具、指令，加上一個會規劃、行動、觀察、反思的迴圈。這個 node 說明停止條件的必要性，並比較 ReAct、plan-and-execute、reflexion／self-refine 與 CodeAct 各自的成本、可靠度與適應力。

## Steps

1. [單一代理人系統的核心：迴圈、停止條件與設計原則](single-agent-systems/single-agent-loop.md)
2. [拆解 ReAct 代理架構：讓模型自主思考、呼叫工具與決定何時結束](single-agent-systems/react.md)
3. [Plan-and-Execute 的運作取捨：何時該從一次規劃切換到 ReAct？](single-agent-systems/plan-and-execute.md)
4. [Agent 的反思機制：為什麼需要外部訊號？剖析 Self-Refine、Reflexion 與成本陷阱](single-agent-systems/reflection-and-reflexion.md)
5. [以程式碼為動作：CodeAct 的取捨與單代理系統計分板](single-agent-systems/codeact-and-scorecard.md)
