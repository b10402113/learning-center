# 宣告式與命令式查詢：從 SQL、CSS 到 MapReduce 的設計思維

當你想要從資料庫找出特定資料時，通常會怎麼做？是寫一段迴圈，一步一步檢查每筆記錄是否符合條件；還是直接寫一句查詢，告訴系統你要什麼結果，剩下的細節交給底層處理？

這兩種思考方式，正是「命令式」（imperative）與「宣告式」（declarative）查詢語言的核心差異。

在早期的資料庫系統中（例如 IMS 與 CODASYL），應用程式通常使用 COBOL 撰寫命令式程式碼，一筆接著一筆走訪資料庫中的記錄。直到關聯式模型問世，SQL 帶來了全新的宣告式查詢方式，才徹底翻轉了資料處理的邏輯。

## 命令式告訴電腦「怎麼做」，宣告式告訴電腦「要什麼」

許多常用的程式語言都是命令式的。如果有一份動物清單，想要篩選出所有的鯊魚，命令式的寫法會像這樣：

<!-- source: sources/data-intensive/20261209/course/Designing Data-Intensive Applications.2.part.txt#L395-L403 -->
```javascript
function getSharks() {
  var sharks = [];
  for (var i = 0; i < animals.length; i++) {
    if (animals[i].family === "Sharks") {
      sharks.push(animals[i]);
    }
  }
  return sharks;
}
```

這段程式碼精確指引電腦該執行的步驟：宣告一個空陣列、以迴圈逐筆巡訪、比對科別條件、符合就推入陣列，最後回傳。你可以想像除錯時一步步單步執行程式碼、計算條件式、更新變數，並決定要不要再跑一次迴圈。

![第 1 段配圖](./declarative-vs-imperative-queries-assets/image-1.webp)

在關聯式代數中，這個操作會寫成：

`sharks = σfamily = "Sharks" (animals)`

這裡的 $\sigma$（希臘字母 sigma）是選擇運算子（selection operator），只回傳符合 `family = 'Sharks'` 條件的動物。

SQL 的設計緊密遵循關聯式代數的結構：

<!-- source: sources/data-intensive/20261209/course/Designing Data-Intensive Applications.2.part.txt#L412-L412 -->
```sql
SELECT * FROM animals WHERE family = 'Sharks';
```

在 SQL 這類宣告式語言中，你只需要指定目標資料的特徵——結果必須符合哪些條件、要如何轉換（例如排序、分組或聚合）——而不需要交代具體的執行步驟。

至於要使用哪一個索引、哪一種連接演算法（join method），以及各個查詢片段該以什麼順序執行，全部交給資料庫的查詢最佳化器（query optimizer）決定。

## 為什麼宣告式查詢能讓最佳化器發揮威力？

宣告式查詢除了語法簡潔、易於讀寫外，更關鍵的優勢在於它隱藏了資料庫引擎的底層實作細節。這讓資料庫系統有能力在不更動任何查詢語句的前提下，引進各種效能改善。

![第 2 段配圖](./declarative-vs-imperative-queries-assets/image-2.webp)

以儲存空間重整為例。在前面的命令式 JavaScript 範例中，動物清單是以固定順序出現的。如果資料庫引擎想在背景回收未使用的磁碟空間，可能需要搬移記錄，從而改變動物記錄在磁碟上的先後順序。

如果查詢是以命令式程式碼撰寫，資料庫引擎永遠無法確定這段程式碼是否隱含依賴了原本的順序，因此不敢隨意移動資料。然而 SQL 查詢只要沒有明確指定排序，就不保證回傳順序，順序改變也不影響結果正確性。SQL 在功能上的明確約束，反而給了資料庫引擎極大的自動最佳化彈性。

另一個優勢是平行運算（parallel execution）。當代 CPU 提升算力的方式是增加核心數，而不是大幅提高時脈。命令式程式碼因為規定了指令必須依特定順序執行，很難自動分散到多個核心或多部機器上並行。宣告式語言只定義結果的樣式，而不指定計算演算法，資料庫引擎便能自由採用平行演算法來執行查詢，充分利用多核心與分散式叢集的硬體資源。

## 瀏覽器裡的對比：CSS 與 DOM 操作

宣告式語言的優勢並不侷限在資料庫。在網頁瀏覽器中，同樣有著宣告式與命令式的鮮明對比。

假設有一個介紹海洋動物的網站，使用者正在瀏覽鯊魚頁面，因此導覽列上的「Sharks」項目被標記為選取中：

<!-- source: sources/data-intensive/20261209/course/Designing Data-Intensive Applications.2.part.txt#L453-L470 -->
```html
<ul>
  <li class="selected">
    <p>Sharks</p>
    <ul>
      <li>Great White Shark</li>
      <li>Tiger Shark</li>
      <li>Hammerhead Shark</li>
    </ul>
  </li>
  <li>
    <p>Whales</p>
    <ul>
      <li>Blue Whale</li>
      <li>Humpback Whale</li>
      <li>Fin Whale</li>
    </ul>
  </li>
</ul>
```

現在想把當前選中頁面的標題（`<p>Sharks</p>`）背景設為藍色以示強調。使用宣告式的 CSS 非常直觀：

![第 3 段配圖](./declarative-vs-imperative-queries-assets/image-3.webp)

<!-- source: sources/data-intensive/20261209/course/Designing Data-Intensive Applications.2.part.txt#L477-L479 -->
```css
li.selected > p {
  background-color: blue;
}
```

選擇器 `li.selected > p` 宣告了樣式適用的目標模式：所有直接父元素為帶有 `selected` class 的 `<li>` 之 `<p>`。它會套用到 `<p>Sharks</p>`，而不會影響缺少該 class 的 `<p>Whales</p>`。

如果使用 XSL 搭配 XPath，也可以做到類似的事：

<!-- source: sources/data-intensive/20261209/course/Designing Data-Intensive Applications.2.part.txt#L488-L492 -->
```xml
<xsl:template match="li[@class='selected']/p">
  <fo:block background-color="blue">
    <xsl:apply-templates/>
  </fo:block>
</xsl:template>
```

這裡的 XPath 表示式 `li[@class='selected']/p` 與前面的 CSS 選擇器等價。CSS 與 XSL 都是用來定義文件樣式的宣告式語言。

反過來看，如果必須用命令式的 JavaScript DOM API 來做這件事：

<!-- source: sources/data-intensive/20261209/course/Designing Data-Intensive Applications.2.part.txt#L500-L511 -->
```javascript
var liElements = document.getElementsByTagName("li");
for (var i = 0; i < liElements.length; i++) {
  if (liElements[i].className === "selected") {
    var children = liElements[i].childNodes;
    for (var j = 0; j < children.length; j++) {
      var child = children[j];
      if (child.nodeType === Node.ELEMENT_NODE && child.tagName === "P") {
        child.setAttribute("style", "background-color: blue");
      }
    }
  }
}
```

這段命令式程式碼冗長且難以維護，更伴隨嚴重的架構缺陷：

1. **狀態清理問題**：當使用者點選其他頁面、`selected` 類別被移除時，即使重新執行這段程式碼，原本被加上藍色背景的元素也不會自動復原，除非重新載入整個頁面。相反地，瀏覽器會自動偵測 CSS 規則何時失效，並在 class 移除的瞬間撤銷藍色背景。
2. **缺乏最佳化空間**：若瀏覽器新增了更有效率的 API（例如 `document.getElementsByClassName` 或 `document.evaluate()`），命令式程式碼必須整段重寫才能享受效能紅利。若是 CSS 或 XPath，瀏覽器廠商可以在維持相容性的前提下，直接在底層改進選取與渲染引擎的效能。

在前端樣式上，宣告式的 CSS 明顯優於命令式的 JavaScript；在資料庫領域，宣告式的 SQL 同樣擊敗了早期的命令式 API。

## 介於兩者之間：MapReduce 查詢模型

MapReduce 是 Google 普及化的一種程式模型，用於在多台機器上批次處理大量資料。包含 MongoDB 與 CouchDB 在內的一些 NoSQL 資料庫，也支援受限形式的 MapReduce 來執行跨文件的唯讀查詢。

MapReduce 既不是純粹的宣告式語言，也不是完全的命令式 API，而是介於兩者之間：查詢的整體結構由框架排定，但內部的處理邏輯則透過程式碼片段表達，並由運算框架反覆呼叫。它的概念源自函數式程式設計常見的 `map`（又稱 collect）與 `reduce`（又稱 fold 或 inject）函式。

舉個具體情境：假設你是一位海洋生物學家，每次在海中觀察到動物時都會向資料庫新增一筆記錄。現在你想產出一份月報，統計每個月觀察到的鯊魚總數。

在 PostgreSQL 中，這道查詢會以宣告式語法表達：

<!-- source: sources/data-intensive/20261209/course/Designing Data-Intensive Applications.2.part.txt#L546-L550 -->
```sql
SELECT date_trunc('month', observation_timestamp) AS observation_month,
       sum(num_animals) AS total_animals
FROM observations
WHERE family = 'Sharks'
GROUP BY observation_month;
```

`date_trunc('month', timestamp)` 函式會找出時間戳記所在的月份起點（相當於把時間捨入到該月的第一天）。這道查詢先篩選出鯊魚科別，再依月份分組，最後把該月份各次觀察到的數量加總。

同樣的需求，在 MongoDB 的 MapReduce 功能中會寫成：

<!-- source: sources/data-intensive/20261209/course/Designing Data-Intensive Applications.2.part.txt#L560-L573 -->
```javascript
db.observations.mapReduce(
  function map() {
    var year = this.observationTimestamp.getFullYear();
    var month = this.observationTimestamp.getMonth() + 1;
    emit(year + "-" + month, this.numAnimals);
  },
  function reduce(key, values) {
    return Array.sum(values);
  },
  {
    query: { family: "Sharks" },
    out: "monthlySharkReport"
  }
);
```

這段處理流程包含幾個環節：

- `query: { family: "Sharks" }` 是 MongoDB 針對 MapReduce 的宣告式篩選擴充。
- `map` 函式會針對每一個符合篩選的文件執行一次（此時 `this` 代表該文件），並透過 `emit` 產出鍵值對：鍵是年月字串（例如 `"1995-12"`），值是觀察到的動物數量。
- 框架會依據鍵進行分組，對於擁有相同鍵的所有值，呼叫一次 `reduce` 函式將數值加總。
- 最後將統計結果寫入 `monthlySharkReport` 集合。

以兩筆 1995 年 12 月的文件為例：

<!-- source: sources/data-intensive/20261209/course/Designing Data-Intensive Applications.2.part.txt#L588-L603 -->
```javascript
{
  observationTimestamp: Date.parse("Mon, 25 Dec 1995 12:34:56 GMT"),
  family: "Sharks",
  species: "Carcharodon carcharias",
  numAnimals: 3
}
{
  observationTimestamp: Date.parse("Tue, 12 Dec 1995 16:17:18 GMT"),
  family: "Sharks",
  species: "Carcharias taurus",
  numAnimals: 4
}
```

`map` 分別被呼叫後會發出 `emit("1995-12", 3)` 與 `emit("1995-12", 4)`。接著 `reduce` 會接收到參數 `reduce("1995-12", [3, 4])`，計算並回傳加總值 `7`。

為了讓運算能在叢集各處安全執行，MapReduce 對 `map` 與 `reduce` 施加了嚴格限制：它們必須是「純函數」（pure functions）。這意味著它們只能讀取傳入的參數資料，不能發起額外的資料庫查詢，也不能產生任何副作用。唯有如此，資料庫才能在任意節點、以任意順序執行它們，並在節點失效時無痛重試。

## 殊途同歸：NoSQL 重新發明 SQL

MapReduce 本質上是分散式叢集執行的底層模型。高階查詢語言（例如 SQL）確實可以被編譯成一系列 MapReduce 運算管線，但也有許多分散式 SQL 實作完全不依賴 MapReduce。SQL 本身從未受限於單一伺服器，MapReduce 也不是分散式查詢的唯一路徑。

在查詢中嵌入自訂 JavaScript 函式雖然彈性極高，但也伴隨顯著的使用門檻：開發者必須協調兩個互相呼叫的 JavaScript 函式，撰寫難度遠高於單一查詢語法。更嚴重的是，包在 JavaScript 函式內部的邏輯對資料庫而言是個黑盒子，查詢最佳化器完全無法介入調整運算順序或索引選擇。

為了克服這些問題，MongoDB 2.2 推出了宣告式的「聚合管線」（aggregation pipeline）。以同樣的鯊魚月報為例，聚合管線的寫法如下：

<!-- source: sources/data-intensive/20261209/course/Designing Data-Intensive Applications.2.part.txt#L629-L638 -->
```javascript
db.observations.aggregate([
  { $match: { family: "Sharks" } },
  { $group: {
    _id: {
      year: { $year: "$observationTimestamp" },
      month: { $month: "$observationTimestamp" }
    },
    totalAnimals: { $sum: "$numAnimals" }
  } }
]);
```

聚合管線的表達能力相當於 SQL 的一個子集，差別只在於它使用 JSON 結構而非 SQL 的英語語法。這段演進過程說明了一件事：即便是以跳脫關聯式架構起家的 NoSQL 系統，最終依然會發現自己轉了個彎，換個形式重新擁抱宣告式查詢。當查詢把「做什麼」與「怎麼做」徹底拆開，底層最佳化器才有施展拳腳的完整空間。

![第 4 段配圖](./declarative-vs-imperative-queries-assets/image-4.webp)
