---
id: multi-agent-systems
title: "多個 Agent 分工：Multi-agent Systems"
subject: ai-agent-workflows
tier: 5
order: 6
status: draft
goal: "說明 sequential、supervisor、dispatcher、peer-to-peer 等協調方式，以及多個 agent 如何交換 context 與結果。"
digests:
  - 19-sequential-agents.md
  - 20-sequential-agents-workflow-example.md
  - 21-multi-agent-parallelization.md
  - 22-supervisor.md
  - 23-dispatcher.md
  - 24-evaluator-optimizer.md
  - 25-peer-to-peer.md
  - 26-multi-agent-systems-summary.md
  - practical-ai-agents-code-exercise-main.md
prerequisites:
  - learn/ai-agent-workflows/nodes/llm-powered-workflows.md
  - learn/ai-agent-workflows/nodes/single-agent-systems.md
steps: []
created: 2026-12-04
updated: 2026-12-04
---

# 多個 Agent 分工：Multi-agent Systems

## Lesson

Multi-agent 把單一 agent 的重擔拆給多個各有模型、工具與 context 的 agent；workflow 的箭頭在這裡換成了 agent 與 agent 之間的交接。這個 node 走過 sequential、parallelization、supervisor、dispatcher、evaluator-optimizer 到 peer-to-peer，重點是誰決定下一個由誰接手，以及多一層協調換到什麼、賠掉什麼。

## Steps

<!-- /nodes fills this ordered list — one link per step entry. -->
