---
id: data-models-query-languages
title: "資料模型與查詢語言"
subject: data-intensive
tier: 2
order: 2
status: written
tone: monke
goal: "能依資料關係形狀在關聯式、文件與圖形模型間取捨，並比較宣告式與命令式查詢。"
digests:
  - Designing Data-Intensive Applications.1.part.md
  - Designing Data-Intensive Applications.2.part.md
prerequisites:
  - learn/data-intensive/nodes/reliable-scalable-maintainable.md
steps:
  - id: relational-vs-document-mismatch
    polish_tone_name: "Monke"
    polish_tone: "monke"
    polish_model: "google/gemini-3.8-flash"
    author: "google/gemini-3.8-flash"
    title: "從阻抗不匹配到履歷範例：文件模型與樹狀資料的局部性優勢"
    purpose: "能用阻抗不匹配與履歷範例說明為何文件模型對樹狀一對多資料有更好的局部性。"
    sources:
      - "[[sources/data-intensive/20261209/course/Designing Data-Intensive Applications.1.part.txt#L1733-L1947]]"
  - id: many-to-many-and-model-history
    polish_tone_name: "Monke"
    polish_tone: "monke"
    polish_model: "google/gemini-3.8-flash"
    author: "google/gemini-3.8-flash"
    title: "關聯模型與文件模型的取捨：從階層模型歷史到資料正規化"
    purpose: "能用 ID 正規化多對多關係、解釋文件模型重演階層模型，並依程式碼簡潔度與 schema 彈性取捨模型。"
    sources:
      - "[[sources/data-intensive/20261209/course/Designing Data-Intensive Applications.2.part.txt#L1-L387]]"
  - id: declarative-vs-imperative-queries
    polish_tone_name: "Monke"
    polish_tone: "monke"
    polish_model: "google/gemini-3.8-flash"
    author: "google/gemini-3.8-flash"
    title: "宣告式與命令式查詢：從 SQL、CSS 到 MapReduce 的設計思維"
    purpose: "能比較宣告式與命令式查詢，並用 SQL、CSS 與 MapReduce 說明宣告式如何把執行交給最佳化器。"
    sources:
      - "[[sources/data-intensive/20261209/course/Designing Data-Intensive Applications.2.part.txt#L388-L694]]"
  - id: property-graphs-and-cypher
    polish_tone_name: "Monke"
    polish_tone: "monke"
    polish_model: "google/gemini-3.8-flash"
    author: "google/gemini-3.8-flash"
    title: "用屬性圖與 Cypher 表達多種關聯：為什麼變長路徑查詢在 SQL 中特別彆扭"
    purpose: "能用屬性圖與 Cypher 表達多對多關係，並說明變長路徑查詢為何在 SQL 中特別彆扭。"
    sources:
      - "[[sources/data-intensive/20261209/course/Designing Data-Intensive Applications.2.part.txt#L695-L979]]"
      - "[[sources/data-intensive/20261209/course/Designing Data-Intensive Applications.2.part.txt#L1202-L1225]]"
  - id: triple-stores-sparql-datalog
    polish_tone_name: "Monke"
    polish_tone: "monke"
    polish_model: "google/gemini-3.8-flash"
    author: "google/gemini-3.8-flash"
    title: "互連資料的查詢之道：三元組、SPARQL 與 Datalog"
    purpose: "能用三元組、SPARQL 與 Datalog 查詢互連資料，並說明圖模型與 CODASYL 網路模型的不同。"
    sources:
      - "[[sources/data-intensive/20261209/course/Designing Data-Intensive Applications.2.part.txt#L980-L1201]]"
      - "[[sources/data-intensive/20261209/course/Designing Data-Intensive Applications.2.part.txt#L1226-L1379]]"
created: 2026-12-09
updated: 2026-12-09
---

# 資料模型與查詢語言

## Lesson

資料模型是最關鍵的設計選擇，決定程式怎麼寫、問題怎麼想。這個 node 比較關聯式、文件與圖形模型，以及宣告式與命令式查詢語言，教你依資料的關係形狀挑選模型。

## Steps

1. [從阻抗不匹配到履歷範例：文件模型與樹狀資料的局部性優勢](data-models-query-languages/relational-vs-document-mismatch.md)
2. [關聯模型與文件模型的取捨：從階層模型歷史到資料正規化](data-models-query-languages/many-to-many-and-model-history.md)
3. [宣告式與命令式查詢：從 SQL、CSS 到 MapReduce 的設計思維](data-models-query-languages/declarative-vs-imperative-queries.md)
4. [用屬性圖與 Cypher 表達多種關聯：為什麼變長路徑查詢在 SQL 中特別彆扭](data-models-query-languages/property-graphs-and-cypher.md)
5. [互連資料的查詢之道：三元組、SPARQL 與 Datalog](data-models-query-languages/triple-stores-sparql-datalog.md)
