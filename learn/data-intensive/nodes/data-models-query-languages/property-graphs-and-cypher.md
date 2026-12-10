# 用屬性圖與 Cypher 表達多種關聯：為什麼變長路徑查詢在 SQL 中特別彆扭

在設計資料系統時，資料之間的關聯形式往往決定了哪種資料模型最合適。如果應用程式以一對多關聯為主（如樹狀結構的資料），甚至記錄之間幾乎沒有關聯，文件模型（document model）通常相當合適；關聯式模型（relational model）則能處理簡單的多對多關聯。然而，當資料內部的關聯變得龐雜、交錯時，將資料直接建模為「圖」（graph）就會顯得更加自然。

一個圖由兩種基本物件構成：

- **頂點（vertices）**：也常被稱為節點（nodes）或實體（entities）。
- **邊（edges）**：也常被稱為關係（relationships）或弧（arcs）。

許多常見的領域都能以圖來建模：

- **社交圖（Social graphs）**：頂點代表人物，邊代表誰與誰互相認識。
- **網路圖（The web graph）**：頂點代表網頁，邊代表連向其他頁面的 HTML 連結。著名的 PageRank 演算法就是利用網路圖來計算網頁的熱門程度與搜尋排名。
- **公路或鐵路網（Road or rail networks）**：頂點代表交會點（junctions），邊代表路線。車用導航系統尋找兩點間的最短路徑，就是標準的圖演算法。

在上述例子中，同一個圖裡的頂點都代表同一種事物（例如全是人、全是網頁或全是路口）。但圖模型同樣強大的地方在於，它可以用一致的方式在單一資料庫中儲存完全不同類型的物件。以 Facebook 的單一圖資料庫為例，頂點可以同時代表使用者、地點、活動、打卡紀錄與留言；邊則用來描述誰與誰是好友、哪次打卡發生在何處、誰在哪篇貼文留言、誰參加了哪場活動。

以一對跨國夫妻為例：Lucy 來自美國愛達荷州（Idaho），Alain 來自法國博訥（Beaune），兩人結婚後定居在倫敦。這類資料如果硬塞進傳統關聯式架構，往往會遇到麻煩：各國的行政區劃差異極大（法國有省 département 和大區 région，美國則是郡 county 和州 state）、歷史留下的國中國現象，以及資料粒度的不一致（Lucy 的現居地精確到城市，但出生地只記錄到州）。如果用圖來表達，只要建立頂點與邊，就能輕鬆容納這些差異。

目前儲存與查詢圖資料的常見架構主要有兩種：**屬性圖模型（property graph model）**（例如 Neo4j、Titan、InfiniteGraph）與**三元組儲存模型（triple-store model）**（例如 Datomic、AllegroGraph）。在查詢語言方面，有 Cypher、SPARQL、Datalog 等宣告式語言，也有 Gremlin 這類指令式語言，以及 Pregel 等批次圖處理框架。

## 屬性圖模型（Property Graphs）

在屬性圖模型中，每個頂點包含：

![第 1 段配圖](./property-graphs-and-cypher-assets/image-1.webp)

- 一個唯一的識別碼（identifier）
- 一組連出的邊（outgoing edges）
- 一組連入的邊（incoming edges）
- 一組屬性（鍵值對集合）

每條邊則包含：

- 一個唯一的識別碼
- 邊的起點頂點（tail vertex）
- 邊的終點頂點（head vertex）
- 一個描述兩頂點關聯種類的標籤（label）
- 一組屬性（鍵值對集合）

要理解屬性圖，最直觀的方式是將它想像成由兩張關聯式資料表組成：一張存頂點，一張存邊。邊的資料表記錄了起點與終點，只要查詢 `head_vertex` 或 `tail_vertex`，就能找出某個頂點的所有連入或連出邊：

<!-- source: sources/data-intensive/20261209/course/Designing Data-Intensive Applications.2.part.txt#L744-L758 -->
```sql
CREATE TABLE vertices (
vertex_id integer PRIMARY KEY,
properties json
);
CREATE TABLE edges (
edge_id
integer PRIMARY KEY,
tail_vertex integer REFERENCES vertices (vertex_id),
head_vertex integer REFERENCES vertices (vertex_id),
label
text,
properties json
);
CREATE INDEX edges_tails ON edges (tail_vertex);
CREATE INDEX edges_heads ON edges (head_vertex);
```

這個模型具備幾項關鍵特徵：

1. **任何頂點都可以與任何頂點相連**：沒有綱要（schema）限制哪種類型的物件才能建立關聯。
2. **高效的雙向走訪**：給定任意頂點，透過起點與終點的索引，可以快速找到其所有連出與連入的邊，進而在頂點鏈條上前進或後退，完成圖的走訪（traverse）。
3. **透過標籤保持結構清晰**：同一張圖中可以使用不同的關聯標籤（例如 `BORN_IN`、`LIVES_IN`、`WITHIN`）來記錄多種相異資訊。

這種彈性為資料系統帶來了極佳的演進能力（evolvability）。舉例來說，若要為 Lucy 和 Alain 增加食物過敏資訊，只要新增過敏原頂點，並拉一條邊連到人物；接著再將過敏原頂點連接到含有該成分的食物頂點。未來只要寫一段查詢，就能立刻篩選出每個人可以安全食用的食物，完全不必修改既有的資料庫結構。

## 使用 Cypher 查詢語言

Cypher 是為 Neo4j 設計的宣告式圖查詢語言（名稱源自電影《駭客任務》中的角色 Cypher，與密碼學無關）。

在 Cypher 中，我們可以用類似 ASCII 藝術的箭頭符號來表達圖的結構。例如要建立北美洲、美國、愛達荷州與 Lucy，並建立彼此的所屬與出生關聯：

<!-- source: sources/data-intensive/20261209/course/Designing Data-Intensive Applications.2.part.txt#L808-L817 -->
```cypher
CREATE
(NAmerica:Location {name:'North America', type:'continent'}),
(USA:Location
{name:'United States', type:'country' }),
(Idaho:Location
{name:'Idaho',
type:'state'
}),
(Lucy:Person
{name:'Lucy' }),
(Idaho) -[:WITHIN]-> (USA) -[:WITHIN]-> (NAmerica),
(Lucy) -[:BORN_IN]-> (Idaho)
```

當資料建立完成後，我們就能提出複雜的跨層級查詢。例如：「找出所有從美國移民到歐洲的人名」。換言之，我們要找出所有符合以下條件的人：有一條 `BORN_IN` 邊連向美國境內的某個地點，同時有一條 `LIVES_IN` 邊連向歐洲境內的某個地點。

在 Cypher 中，這段查詢寫起來非常簡潔：

<!-- source: sources/data-intensive/20261209/course/Designing Data-Intensive Applications.2.part.txt#L832-L837 -->
```cypher
MATCH
(person) -[:BORN_IN]-> () -[:WITHIN*0..]-> (us:Location {name:'United States'}),
(person) -[:LIVES_IN]-> () -[:WITHIN*0..]-> (eu:Location {name:'Europe'})
RETURN person.name
```

這段語法的核心在於 `() -[:WITHIN*0..]-> ()`。它代表沿著 `WITHIN` 邊走訪 0 次或多次，就像正規表達式中的 `*` 運算子一樣。只要某個人的居住地往上一路追溯，能抵達名為 `'Europe'` 的地點，這筆資料就算符合條件。

![第 2 段配圖](./property-graphs-and-cypher-assets/image-2.webp)

更重要的是，Cypher 是一門宣告式語言。執行這段查詢時，底層的查詢最佳化器（query optimizer）可以有多種策略：它可以先掃描所有人，檢查每個人的出生地與居住地；也可以倒過來，先透過索引找到「美國」與「歐洲」這兩個頂點，沿著連入的 `WITHIN` 邊反向找出境內的所有行政區，最後再找出連入的 `BORN_IN` 與 `LIVES_IN` 邊。開發者只需要宣告「要找什麼」，不需要指定走訪的具體執行路徑。

## 變長路徑查詢為何在 SQL 中特別彆扭

既然我們可以用關聯式資料表儲存圖資料，那是否能直接用 SQL 來做圖查詢？答案是可以，但寫起來非常吃力。

在傳統關聯式查詢中，**JOIN 的次數在撰寫查詢時就必須確定**。然而在圖走訪中，我們往往需要走訪未知的層數才能找到目標頂點——也就是說，JOIN 的次數是動態且未知的。

在上述例子中，一個人的 `LIVES_IN` 邊可能指向街道、城市、區域、省份或州。城市可能在某個區域內，區域在州內，州又在國家內。居住地可能直接指向國家頂點，也可能隔著三、四層行政區劃。Cypher 的 `:WITHIN*0..` 用幾個字元就優雅地解決了深度不固定的問題。

從 SQL:1999 開始，SQL 引進了**遞迴通用資料表表達式（recursive common table expressions，即 `WITH RECURSIVE` 語法）**來支援這種動態長度的路徑走訪。如果用 SQL 改寫剛才尋找美國移民至歐洲的查詢，程式碼會變成：

<!-- source: sources/data-intensive/20261209/course/Designing Data-Intensive Applications.2.part.txt#L892-L928 -->
```sql
WITH RECURSIVE
-- in_usa is the set of vertex IDs of all locations within the United States
in_usa(vertex_id) AS (
SELECT vertex_id FROM vertices WHERE properties->>'name' = 'United States'
UNION
SELECT edges.tail_vertex FROM edges
JOIN in_usa ON edges.head_vertex = in_usa.vertex_id
WHERE edges.label = 'within'
),
-- in_europe is the set of vertex IDs of all locations within Europe
in_europe(vertex_id) AS (
SELECT vertex_id FROM vertices WHERE properties->>'name' = 'Europe'
UNION
SELECT edges.tail_vertex FROM edges
JOIN in_europe ON edges.head_vertex = in_europe.vertex_id
WHERE edges.label = 'within'
),
-- born_in_usa is the set of vertex IDs of all people born in the US
born_in_usa(vertex_id) AS (
SELECT edges.tail_vertex FROM edges
JOIN in_usa ON edges.head_vertex = in_usa.vertex_id
WHERE edges.label = 'born_in'
),
-- lives_in_europe is the set of vertex IDs of all people living in Europe
lives_in_europe(vertex_id) AS (
SELECT edges.tail_vertex FROM edges
JOIN in_europe ON edges.head_vertex = in_europe.vertex_id
WHERE edges.label = 'lives_in'
)
SELECT vertices.properties->>'name'
FROM vertices
-- join to find those people who were both born in the US *and* live in Europe
JOIN born_in_usa
ON vertices.vertex_id = born_in_usa.vertex_id
JOIN lives_in_europe ON vertices.vertex_id = lives_in_europe.vertex_id;
```

這段 SQL 的運作流程如下：

1. 先找出名稱為 `'United States'` 的頂點，作為 `in_usa` 集合的第一個元素。
2. 沿著指向該集合頂點的所有連入 `within` 邊遞迴搜尋，將找到的起點頂點陸續加入 `in_usa`，直到所有連入的 `within` 邊都被拜訪完畢。
3. 對 `'Europe'` 頂點做完全相同的事，建立 `in_europe` 集合。
4. 針對 `in_usa` 集合中的所有地點，順著連入的 `born_in` 邊找出在美國境內出生的人。
5. 針對 `in_europe` 集合中的所有地點，順著連入的 `lives_in` 邊找出住在歐洲的人。
6. 最後將這兩個集合做交集（JOIN），取出同時符合兩者的人名。

同一件事，在專門的圖查詢語言中只要 4 行，在 SQL 裡卻需要 29 行，語法顯得極度笨重。這清楚說明了不同的資料模型是為了解決不同的使用情境而誕生，在關聯錯綜複雜且路徑長度不固定的情境下，圖模型有其無可取代的表達優勢。

![第 3 段配圖](./property-graphs-and-cypher-assets/image-3.webp)

## 圖資料庫與早期的網狀模型（CODASYL）有何不同？

回顧資料庫歷史，1970 年代的 CODASYL 網狀模型（network model）也曾用節點與指標來解決多對多關聯問題。乍看之下，現代圖資料庫似乎很像網狀模型的重現，但兩者實際上存在本質上的重大差異：

![第 4 段配圖](./property-graphs-and-cypher-assets/image-4.webp)

- **綱要限制（Schema restrictions）**：在 CODASYL 中，資料庫有嚴格的綱要，明確規範哪種記錄類型可以巢狀置於哪種記錄類型底下。圖資料庫則完全沒有這種限制，任何頂點都可以與任何頂點建立關聯，這讓應用程式在面對需求變更時具備極高彈性。
- **存取路徑（Access paths）**：在 CODASYL 中，要存取特定記錄，唯一的途徑就是沿著預先定義的存取路徑逐層走訪。在圖資料庫中，你可以直接透過頂點的唯一 ID 定位它，或是利用屬性索引直接找到特定數值的頂點。
- **排序與實體儲存（Ordering）**：在 CODASYL 中，一筆記錄底下的子記錄是一個有序集合（ordered set），資料庫必須在實體儲存層面維護這套順序，應用程式在插入新資料時也必須精準指定插入位置。圖資料庫的頂點與邊則完全沒有順序概念，只有在發出查詢時才由使用者自行決定是否排序（例如 `ORDER BY`）。
- **查詢方式（Query language）**：CODASYL 的所有查詢都是指令式（imperative）的，撰寫困難且一旦綱要更動就極易損壞。現代圖資料庫雖然也允許撰寫指令式走訪，但多數都支援高階的宣告式查詢語言（如 Cypher 或 SPARQL），能由系統自動選擇最佳執行策略。
