---
id: what-an-agent-knows
title: "Agent 知道什麼：RAG、Context 與 Memory"
subject: ai-agent-workflows
tier: 2
order: 3
status: draft
goal: "說明 RAG、context 壓縮與三種記憶如何決定 agent 每一輪能看到什麼。"
digests:
  - 4-rag.md
  - 5-context.md
  - 6-agent-memory.md
prerequisites:
  - learn/ai-agent-workflows/nodes/boxes-and-arrows.md
steps: []
created: 2026-12-04
updated: 2026-12-04
---

# Agent 知道什麼：RAG、Context 與 Memory

## Lesson

Context 是有限且昂貴的資源，而 LLM 本身是無狀態的；agent 每一輪都靠重新組裝 working memory 才知道發生過什麼。這個 node 從 RAG 的檢索、context 的壓縮與去重，講到 semantic、episodic、procedural 三種長期記憶，說明知識如何真的進入 context。

## Steps

<!-- /nodes fills this ordered list — one link per step entry. -->
