---
id: encoding-evolution-dataflow
title: "資料編碼、結構演化與資料流"
subject: data-intensive
tier: 4
order: 5
status: draft
goal: "能比較 JSON/Thrift/Protocol Buffers/Avro 的編碼與相容性規則，並說明資料庫、RPC、訊息三種資料流下的演進。"
digests:
  - Designing Data-Intensive Applications.3.part.md
  - Designing Data-Intensive Applications.4.part.md
  - Designing Data-Intensive Applications.5.part.md
prerequisites:
  - learn/data-intensive/nodes/data-models-query-languages.md
steps: []
created: 2026-12-09
updated: 2026-12-09
---

# 資料編碼、結構演化與資料流

## Lesson

資料要能在程式、儲存與網路之間流動，就得編碼；系統要能持續演進，編碼就得支援相容性。這個 node 比較各種編碼格式，並說明三種資料流模式下如何安全地改 schema。

## Steps

<!-- /nodes fills this ordered list — one link per step entry. -->
