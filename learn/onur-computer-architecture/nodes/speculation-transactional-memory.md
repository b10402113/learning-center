---
id: speculation-transactional-memory
title: "推測執行與交易式記憶體"
subject: onur-computer-architecture
tier: 3
order: 14
status: draft
goal: "分辨單／多處理器推測、TLM、helper thread 與交易式記憶體的設計取捨。"
digests:
  - "onur-comparch-fall2025-lecture31-speculation-afterlecture.md"
prerequisites: 
  - learn/onur-computer-architecture/nodes/out-of-order-execution-load-store.md
steps: []
created: 2026-12-21
updated: 2026-12-21
---

# 推測執行與交易式記憶體

## Lesson

把推測思維從單核分支與預取延伸到多核，介紹 thread-level speculation、依賴檢查、squash/restart 與 in-order commit。再比較 helper-thread prefetching、speculative lock elision 與 transactional memory（STM／HTM）的隔離、版本管理與原子性取捨。

## Steps

<!-- /nodes fills this ordered list — one link per step entry. -->
