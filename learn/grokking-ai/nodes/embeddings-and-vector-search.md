---
id: embeddings-and-vector-search
title: "語意表徵與向量檢索"
subject: grokking-ai
tier: 2
order: 11
status: written
tone: monke
goal: "解釋 embedding、ANN 與向量索引的取捨，並判斷什麼時候根本不該用它們。"
digests:
  - "12. Embeddings and Two-Tower Retrieval.en.md"
  - "35. Embeddings and Vector Databases.en.md"
prerequisites:
  - learn/grokking-ai/nodes/ml-system-planes.md
steps:
  - id: retrieval-funnel-and-embeddings
    polish_tone_name: "Monke"
    polish_tone: "monke"
    polish_model: "z-ai/glm-5.3-flash"
    author: "z-ai/glm-5.3-flash"
    title: "為什麼推薦系統要先檢索再排序：從漏斗到 embedding"
    purpose: "用漏斗與 recall 說明為何先檢索再排序，並講清 ID 為何學不出相似、embedding 與 dot product 如何把相似變成可算的分數。"
    sources:
      - "[[sources/grokking-ai/20261119/course/12. Embeddings and Two-Tower Retrieval.en.txt#L1-L41]]"
  - id: training-embeddings-two-tower
    polish_tone_name: "Monke"
    polish_tone: "monke"
    polish_model: "z-ai/glm-5.3-flash"
    author: "z-ai/glm-5.3-flash"
    title: "從零開始懂推薦系統的向量檢索：Embedding、兩塔模型與負樣本的取捨"
    purpose: "依可用訊號選四種訓練路線，並說明兩塔各讀哪些特徵、只在 dot product 相遇，以及 in-batch／hard negatives 的取捨。"
    sources:
      - "[[sources/grokking-ai/20261119/course/12. Embeddings and Two-Tower Retrieval.en.txt#L43-L73]]"
  - id: serving-two-tower-version-skew
    polish_tone_name: "Monke"
    polish_tone: "monke"
    polish_model: "z-ai/glm-5.3-flash"
    author: "z-ai/glm-5.3-flash"
    title: "兩塔檢索：分時運算、冷啟動與 paired upgrade"
    purpose: "講出兩塔分時服務與冷啟動，說明 cross network 為何留在排序，並用 paired upgrade 避開 version skew、判斷何時不該用檢索。"
    sources:
      - "[[sources/grokking-ai/20261119/course/12. Embeddings and Two-Tower Retrieval.en.txt#L75-L137]]"
  - id: semantic-search-and-hnsw
    polish_tone_name: "Monke"
    polish_tone: "monke"
    polish_model: "z-ai/glm-5.3-flash"
    author: "z-ai/glm-5.3-flash"
    title: "從詞彙不匹配到向量搜尋：Embedding 與向量資料庫入門"
    purpose: "從詞彙不匹配出發，用 cosine 定義語意相近，說明 frozen meaning 三規則，再比較 exact 與 HNSW 的 recall 取捨。"
    sources:
      - "[[sources/grokking-ai/20261119/course/35. Embeddings and Vector Databases.en.txt#L1-L85]]"
  - id: index-cost-and-vector-database
    polish_tone_name: "Monke"
    polish_tone: "monke"
    polish_model: "z-ai/glm-5.3-flash"
    author: "z-ai/glm-5.3-flash"
    title: "向量資料庫怎麼選：記憶體估算、quantization 與 sharding 的取捨"
    purpose: "用 chunks×dimensions×bytes 估記憶體，權衡 quantization 與 sharding，並判斷何時用 extension、何時用專用向量庫。"
    sources:
      - "[[sources/grokking-ai/20261119/course/35. Embeddings and Vector Databases.en.txt#L87-L147]]"
created: 2026-11-19
updated: 2026-12-04
---

# 語意表徵與向量檢索

## Lesson

ID 只是一個名字，兩個相鄰的 ID 不代表相似；embedding 則是把「像不像」變成一個可以算的距離。這個 node 是整個課程唯一完整教 embedding 與向量索引的地方——兩塔怎麼訓練、ANN 為什麼快但近似、索引與文件庫誰才是真相——後面的 RAG 都會回來引用它。

## Steps

1. [為什麼推薦系統要先檢索再排序：從漏斗到 embedding](embeddings-and-vector-search/retrieval-funnel-and-embeddings.md)
2. [從零開始懂推薦系統的向量檢索：Embedding、兩塔模型與負樣本的取捨](embeddings-and-vector-search/training-embeddings-two-tower.md)
3. [兩塔檢索：分時運算、冷啟動與 paired upgrade](embeddings-and-vector-search/serving-two-tower-version-skew.md)
4. [從詞彙不匹配到向量搜尋：Embedding 與向量資料庫入門](embeddings-and-vector-search/semantic-search-and-hnsw.md)
5. [向量資料庫怎麼選：記憶體估算、quantization 與 sharding 的取捨](embeddings-and-vector-search/index-cost-and-vector-database.md)
