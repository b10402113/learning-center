---
id: storage-engines-btree-lsm
title: "儲存引擎：B-Tree 與 LSM-Tree"
subject: data-intensive
tier: 3
order: 3
status: draft
goal: "能說明雜湊索引、SSTable/LSM-Tree 與 B-Tree 的讀寫權衡，並依工作負載選擇儲存引擎。"
digests:
  - Designing Data-Intensive Applications.3.part.md
prerequisites:
  - learn/data-intensive/nodes/reliable-scalable-maintainable.md
steps: []
created: 2026-12-09
updated: 2026-12-09
---

# 儲存引擎：B-Tree 與 LSM-Tree

## Lesson

資料庫怎麼存、怎麼取，決定了它的讀寫特性。這個 node 拆解以日誌結構（LSM-Tree）與頁導向（B-Tree）兩大儲存引擎的內部運作、索引結構與權衡。

## Steps

<!-- /nodes fills this ordered list — one link per step entry. -->
