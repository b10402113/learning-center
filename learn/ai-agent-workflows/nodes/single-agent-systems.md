---
id: single-agent-systems
title: "模型接手迴圈：Single-agent Systems"
subject: ai-agent-workflows
tier: 4
order: 5
status: draft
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
steps: []
created: 2026-12-04
updated: 2026-12-04
---

# 模型接手迴圈：Single-agent Systems

## Lesson

當模型自己決定下一步，系統就從 workflow 變成 single-agent：一個模型、工具、指令，加上一個會規劃、行動、觀察、反思的迴圈。這個 node 說明停止條件的必要性，並比較 ReAct、plan-and-execute、reflexion／self-refine 與 CodeAct 各自的成本、可靠度與適應力。

## Steps

<!-- /nodes fills this ordered list — one link per step entry. -->
