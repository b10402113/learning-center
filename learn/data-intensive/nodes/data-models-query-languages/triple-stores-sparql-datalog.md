# 互連資料的查詢之道：三元組、SPARQL 與 Datalog

當應用程式中的資料關聯變得深層且錯綜複雜——例如多層級的地理從屬、社交網路或組織架構——傳統關聯式資料庫的多表連接往往會讓 SQL 變得極度冗長且難以維護。這類互連資料需要更直觀的圖模型來表達。在圖形資料庫的世界裡，除了常見的屬性圖（Property Graph）之外，還有另一條歷史悠久、結構極簡的取向：三元組儲存（Triple-Store），以及建立在其上的 SPARQL 與 Datalog 查詢語言。

理解這些工具的運作邏輯，不僅能為處理複雜階層資料提供清晰的解題思路，也能讓我們看清不同資料模型演進的底層脈絡。

## 三元組儲存與 Turtle 格式

三元組儲存模型在概念上大多與屬性圖等價，只是用不同的名詞來描述相同的思維。儘管兩者互通，三元組儲存專門發展出來的工具與查詢語言，依然是建構應用系統時非常有價值的武器。

在三元組儲存中，所有的資訊都被拆解為極度純粹的三段式陳述：`(主詞 subject, 謂詞 predicate, 受詞 object)`。例如在三元組 `(Jim, likes, bananas)` 當中，`Jim` 是主詞，`likes` 是謂詞（動詞），而 `bananas` 則是受詞。

三元組的主詞等同於圖中的一個頂點（vertex），而受詞則只有兩種可能：

![第 1 段配圖](./triple-stores-sparql-datalog-assets/image-1.webp)

1. **基本型別的純量值**：例如字串或數字。此時，謂詞與受詞相當於該頂點上的屬性鍵（key）與屬性值（value）。例如 `(lucy, age, 33)` 就代表名為 `lucy` 的頂點擁有屬性 `{"age": 33}`。
2. **圖中的另一個頂點**：此時，謂詞代表連接兩個頂點的邊（edge），主詞是邊的起點（tail），受詞則是邊的終點（head）。例如在 `(lucy, marriedTo, alain)` 中，`lucy` 與 `alain` 都是頂點，而謂詞 `marriedTo` 就是這條連線的邊標籤。

如果要用純文字記錄這些三元組，最常見的格式是 Turtle（它是 Notation3 / N3 的子集）。在 Turtle 格式中，圖的頂點通常寫作 `_:someName`；這種底線開頭的名稱在檔案之外沒有任何特殊意義，單純用來標示哪些三元組指向同一個頂點：

<!-- derived -->
```turtle
@prefix : <urn:example:>.
_:lucy      a :Person.
_:lucy      :name "Lucy".
_:lucy      :bornIn _:idaho.
_:idaho     a :Location.
_:idaho     :name "Idaho".
_:idaho     :type "state".
_:idaho     :within _:usa.
_:usa       a :Location.
_:usa       :name "United States".
_:usa       :type "country".
_:usa       :within _:namerica.
_:namerica  a :Location.
_:namerica  :name "North America".
_:namerica  :type "continent".
```

當謂詞代表一條邊時，受詞會指向另一個頂點（如 `_:idaho :within _:usa`）；當謂詞代表屬性時，受詞則是字串純量（如 `_:usa :name "United States"`）。

每次陳述都要重寫一次主詞相當繁瑣。Turtle 允許利用分號（`;`）對同一個主詞連續附加多個謂詞與受詞，讓結構簡潔許多：

<!-- derived -->
```turtle
@prefix : <urn:example:>.
_:lucy      a :Person;           :name "Lucy";           :bornIn _:idaho.
_:idaho     a :Location;         :name "Idaho";          :type "state";    :within _:usa.
_:usa       a :Location;         :name "United States";  :type "country";  :within _:namerica.
_:namerica  a :Location;         :name "North America";  :type "continent".
```

## 語意網的理想與 RDF 資料模型

提到三元組儲存，許多人會立刻聯想到語意網（Semantic Web）。事實上，三元組資料模型完全可以獨立於語意網之外——舉例來說，分散式資料庫 Datomic 本質上也是三元組儲存（技術上是包含版本中繼資料的五元組 5-tuple），但它與語意網毫無關聯。

語意網最初的構想相當單純：網站既然已經為人類提供文字與圖片，為何不順便發布機器可讀的資料？資源描述架構（RDF, Resource Description Framework）便是為了讓不同網站能以統一的格式發布資料，進而串連成全網規模的「萬物資料庫」。

遺憾的是，語意網在 2000 年代初期被過度炒作，後續卻未能在現實中真正普及，伴隨而來的大量縮寫、過度複雜的標準規範與不切實際的宣傳，讓許多開發者為之卻步。然而撇開這些包袱，從語意網衍生出的技術依然扎實。即使不打算在網際網路上公開發布 RDF，三元組依然非常適合作為應用系統內部的資料模型。

Turtle 是 RDF 最易讀的表示法。RDF 也可以用 XML 語法撰寫（RDF/XML），但結構會膨脹許多：

<!-- derived -->
```xml
<rdf:RDF xmlns="urn:example:"
         xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#">
  <Location rdf:nodeID="idaho">
    <name>Idaho</name>
    <type>state</type>
    <within>
      <Location rdf:nodeID="usa">
        <name>United States</name>
        <type>country</type>
        <within>
          <Location rdf:nodeID="namerica">
            <name>North America</name>
            <type>continent</type>
          </Location>
        </within>
      </Location>
    </within>
  </Location>
  <Person rdf:nodeID="lucy">
    <name>Lucy</name>
    <bornIn rdf:nodeID="idaho"/>
  </Person>
</rdf:RDF>
```

兩種格式可以透過 Apache Jena 等工具自由轉換。RDF 為了支援全網資料交換，帶有一個特殊設計：三元組的主詞、謂詞與受詞經常是 URI。例如謂詞可能寫成 `<http://my-company.com/namespace#within>`。這樣設計的目的在於避免命名衝突——如果另一家公司也定義了 `within`，但其 URI 是 `<http://other.org/foo#within>`，兩份資料合併時就不會混淆。這些 URL 不需要真的連到特定網頁，純粹作為命名空間使用。在內部系統中，通常只要在檔案頂部定義好前綴（Prefix），就能將其當作單純的識別碼使用。

## 以 SPARQL 查詢圖形模式

SPARQL 是專為 RDF 三元組儲存設計的宣告式查詢語言（名稱源自 SPARQL Protocol and RDF Query Language）。它的問世早於圖形資料庫常用的 Cypher，Cypher 的模式比對語法正是借鑑自 SPARQL。

若要查詢「哪些人是從美國出生並遷徙至歐洲居住」，SPARQL 的寫法非常洗練：

<!-- derived -->
```sparql
PREFIX : <urn:example:>
SELECT ?personName WHERE {
  ?person :name ?personName.
  ?person :bornIn / :within* / :name "United States".
  ?person :livesIn / :within* / :name "Europe".
}
```

在 SPARQL 中，問號開頭的標記代表變數（如 `?personName`）。透過正則路徑語法，我們可以輕鬆表達跨越多層階層的關聯。比對一下 Cypher 與 SPARQL 的語法結構：

![第 2 段配圖](./triple-stores-sparql-datalog-assets/image-2.webp)

<!-- derived -->
```text
# Cypher
(person) -[:BORN_IN]-> () -[:WITHIN*0..]-> (location)

# SPARQL
?person :bornIn / :within* ?location.
```

由於 RDF 不嚴格區分「邊」與「屬性」，兩者一律視為謂詞，因此匹配節點屬性的語法與遍歷連線完全一致。在 Cypher 中需要指定節點屬性大括號，在 SPARQL 中則直接比對謂詞與純量值：

<!-- derived -->
```text
# Cypher
(usa {name:'United States'})

# SPARQL
?usa :name "United States".
```

## Datalog：現代查詢語言的推導基石

Datalog 出現的時間比 SPARQL 或 Cypher 早得多，早在 1980 年代就已經在學界累積了大量研究。現代軟體工程師可能對它相對陌生，但它是後續許多圖形與邏輯查詢語言的理論根基。在實務上，Datomic 將 Datalog 作為原生查詢語言，而 Hadoop 上的 Cascalog 也是基於 Datalog 打造的大規模資料查詢工具（兩者採用 Clojure S-expression 語法，此處使用更直觀的 Prolog 語法說明）。

Datalog 的資料模型相當於三元組的推廣形式。它不再寫成 `(subject, predicate, object)`，而是寫成常見的邏輯形式 `predicate(subject, object)`。我們定義的事實（facts）如下：

<!-- derived -->
```prolog
name(namerica, 'North America').
type(namerica, continent).
name(usa, 'United States').
type(usa, country).
within(usa, namerica).
name(idaho, 'Idaho').
type(idaho, state).
within(idaho, usa).
name(lucy, 'Lucy').
born_in(lucy, idaho).
```

有了這些資料，同樣查詢「從美國移民到歐洲的人」，Datalog 的表達方式如下：

<!-- derived -->
```prolog
within_recursive(Location, Name) :- name(Location, Name).                  /* Rule 1 */
within_recursive(Location, Name) :- within(Location, Via),                /* Rule 2 */
                                    within_recursive(Via, Name).

migrated(Name, BornIn, LivingIn) :- name(Person, Name),                   /* Rule 3 */
                                    born_in(Person, BornLoc),
                                    within_recursive(BornLoc, BornIn),
                                    lives_in(Person, LivingLoc),
                                    within_recursive(LivingLoc, LivingIn).

?- migrated(Who, 'United States', 'Europe').
/* 查詢結果：Who = 'Lucy' */
```

Cypher 與 SPARQL 一開頭就直接宣告 `SELECT` 模式，Datalog 則是採取逐步推導的策略。我們定義「規則」（Rules）來向系統宣告新的謂詞——例如這裡定義的 `within_recursive` 與 `migrated`。這些謂詞並不是一開始就寫在資料庫裡的事實，而是根據原始資料與其他規則推導出來的結果。

規則就像函式一樣，可以相互呼叫，甚至遞迴呼叫自身。在 Datalog 中，大寫字母開頭的單字是變數（例如 `Location`、`Name`）。只要 `:-` 右側的所有條件都能在資料庫中找到匹配，該規則就會成立，系統就會把替換變數後的左側結果視為新推導出的事實。

以地理位置推導為例，系統的演算步驟如下：

1. 資料庫原本就有 `name(namerica, 'North America')`，符合 Rule 1，因此推導出 `within_recursive(namerica, 'North America')`。
2. 資料庫有 `within(usa, namerica)`，搭配前一步生成的結果，符合 Rule 2，因此推導出 `within_recursive(usa, 'North America')`。
3. 資料庫有 `within(idaho, usa)`，再搭配前一步推導出的結果，再次符合 Rule 2，進一步生成 `within_recursive(idaho, 'North America')`。

反覆套用 Rule 1 與 Rule 2，`within_recursive` 就能找出北美洲（或任何其他地點）所涵蓋的所有子區域。最後，Rule 3 結合出生地與現居地的推導規則，查詢要求綁定 `BornIn = 'United States'` 與 `LivingIn = 'Europe'`，留給變數 `Who` 求解，便能精確得出符合條件的 Lucy。

![第 3 段配圖](./triple-stores-sparql-datalog-assets/image-3.webp)

Datalog 的思維方式與一般查詢語言截然不同。對於單次簡單的查詢，撰寫規則或許略顯繁複；但當業務邏輯極度依賴多層遞迴、層級繼承或複雜規則組合時，能夠重用與串接規則的 Datalog 就展現出強大的表達力。

## 資料模型的演進全景

回顧資料模型的發展歷程，最初的系統嘗試將所有資訊整理為單一龐大的樹狀結構（階層模型，Hierarchical Model）。然而階層結構難以乾淨地表達多對多（Many-to-Many）關係，促成了關聯式模型（Relational Model）的崛起。

![第 4 段配圖](./triple-stores-sparql-datalog-assets/image-4.webp)

近年來，開發者發現即便關聯模型功能強大，但面對某些特定形態的應用時依然存在局限。這推動了非關聯式「NoSQL」朝兩個截然不同的方向分流：

- **文件資料庫（Document Databases）**：鎖定「資料自我包含成獨立文件、文件之間鮮少相互參照」的應用場景。
- **圖形資料庫（Graph Databases）**：鎖定「任何事物都可能與其他事物產生緊密關聯」的複雜網路場景。

文件、關聯與圖模型在現代架構中皆有其一席之地，各自專精於不同的領域。雖然我們可以用其中一種模型來模擬另一種（例如在關聯式表格中以遞迴查詢或外部鍵模擬圖結構），但往往彆扭且效能低落。

在架構設計上，文件資料庫與圖資料庫的一個共同特徵在於通常不強制規範寫入時的資料架構（Schema）。這並不代表資料毫無結構，而是將約束從「寫入時驗證的顯式綱要（Schema-on-write）」轉移為「應用程式讀取時處理的隱式綱要（Schema-on-read）」，賦予系統應對快速變更的彈性。

每種模型也孕育出各自最適配的查詢範式：從關聯式的 SQL、批次處理的 MapReduce、MongoDB 的聚合管道，到專門處理互連資料的 Cypher、SPARQL 與 Datalog；甚至網頁排版的 CSS 與文件轉換的 XSL/XPath，都在模式匹配上展現了相似的思想。

除了這些主流通用模型外，針對極端特化的場景還有更獨特的資料模型存在：
- **基因體比對（Genome Data）**：研究人員需要將極長的 DNA 序列字串在龐大資料庫中進行相似度比對（例如 GenBank），這是通用資料庫無法兼顧的運算形態。
- **粒子物理學**：大型強子對撞機（LHC）數十年來處理達數百 PB 級別的資料，需要高度客製的存儲架構以控制硬體成本。
- **全文檢索（Full-Text Search）**：資訊檢索領域經常使用倒排索引（Inverted Index）作為專門的資料模型，並常態性地與主資料庫搭配協作。

面對高度互連的業務場景，選對資料模型與查詢語言能省去大量繁瑣的關聯查詢工程。無論是精準直觀的 SPARQL，還是以規則為核心、具備遞迴推導能力的 Datalog，都為探索圖形資料提供了堅實而優雅的工具支撐。
