# 快取組織四問與記憶體階層效能計算

處理器運算速度長期飛快成長，主記憶體速度卻走得慢吞吞。兩者之間的「處理器與記憶體效能差距」，成了系統效能最大的絆腳石。架構師為此在中間安插了由小到大、由快到慢的多層快取（Cache）。

只要處理器在快取裡找不到資料（Miss，失誤），就必須往較慢的下層去抓。基於空間局部性，快取搬資料時不會只抓單一個字組（Word），而是一次搬運好幾個字組組成的「區塊」（Block 或 Line），並為每個區塊貼上標記（Tag）來辨認位址。

要徹底摸清快取的運作，最經典的方法就是回答快取組織的四個核心問題，再用平均記憶體存取時間（AMAT）與記憶體停頓週期，算出它對處理器執行時間的真實影響。

---

## 快取架構的四個核心問題

設計或分析快取時，架構師一定會問這四個問題：

### Q1：區塊該放在哪裡？（Block Placement）

區塊的擺放規則，決定了快取的骨架結構：

![第 1 段配圖](./cache-organization-and-amat-assets/image-1.webp)

1. **直接對應快取（Direct-Mapped Cache）**：每個區塊在快取裡只有一個專屬位置能去。它的映射公式長這樣：
   $$\text{Block address} \pmod{\text{Number of sets in cache}}$$
   直接對應架構裡，每個組（Set）剛好只有一個區塊，所以快取組數等於區塊總數。
2. **全關聯快取（Fully Associative Cache）**：整個快取只有一個組，任何區塊愛放哪就放哪。
3. **組關聯快取（Set-Associative Cache）**：快取分成很多組。若一組內有 $n$ 個區塊，就叫 $n$ 路組關聯（$n$-way set associative）。區塊先透過位址算出該進哪一組：
   $$\text{Block address} \pmod{\text{Number of sets in cache}}$$
   選好組別後，區塊可以放在組內的任意空位。尋找資料時，硬體會平行搜尋該組裡面的所有區塊。

如果從關聯度來看，直接對應快取其實就是 1 路組關聯，而擁有 $m$ 個區塊的全關聯快取就是 $m$ 路組關聯。目前多數處理器的快取多採用直接對應、2 路或 4 路組關聯設計。

### Q2：如何找到快取中的區塊？（Block Identification）

處理器送出記憶體位址時，硬體會把它拆成三個欄位：

- **標記（Tag）**：用來跟組裡的候選區塊做比對。
- **索引（Index）**：用來挑選快取的組別。
- **區塊偏移（Block Offset）**：用來從區塊中挑出需要的資料字組或位元組。

找資料時，硬體只拿位址的 Tag 與該組內所有區塊的 Tag 平行比對，並檢查有效位元（Valid Bit）。如果有效位元沒開，代表該位置沒資料，直接判定未命中。

為什麼不用比對 Offset？因為區塊內的資料是一起搬進來的，只要區塊命中，Offset 指向的內容就一定在；為什麼不用比對 Index？因為 Index 本來就是挑組的依據，那一組裡面的區塊，Index 值本來就完全相同。只比對 Tag 能大幅減少比較器硬體與功耗。

當快取總容量固定時，提高關聯度會增加每組的區塊數，組數變少。這會讓 Index 欄位變短、Tag 欄位變長；若一路推到全關聯快取，就完全不需要 Index 了。

### Q3：失誤時該替換哪個區塊？（Block Replacement）

在直接對應快取中，每個位址的位置是唯一的，發生失誤時沒得挑，只能直接踢掉舊的。但在組關聯與全關聯快取裡，硬體就得決定該犧牲誰，常見的替換策略有三種：

- **隨機替換（Random）**：隨便抓一個踢掉。硬體實作最簡單；在硬體除錯階段，常用偽隨機（Pseudorandom）來重現存取行為。
- **最久未使用（Least Recently Used, LRU）**：記錄存取歷史，根據時間局部性，踢掉最久沒人用的區塊。
- **先進先出（First In, First Out, FIFO）**：記錄進入快取的順序，踢掉最早進來的區塊，用較低成本模擬 LRU。

關聯度較高時，維持精確的 LRU 資訊成本太高，實務上大多改用偽 LRU（Pseudo-LRU）。例如在 4 路組關聯中，每一組用狀態位元記錄各路的存取；摸到哪一路就把旗標打開，整組都開滿後再全部重置（只留剛存取的那一路）。替換時優先挑旗標關閉的路，用極低成本達到逼近 LRU 的效果。

### Q4：寫入時該如何處理？（Write Strategy）

在一般程式裡，讀取佔了快取存取的絕大多數（以 RISC-V 程式為例，寫入約佔整體記憶體流量的 7%，在純資料快取流量中也只有約 28%）。讀取非常單純，處理器在讀取 Tag 比對的同時，就能平行讀出資料區塊；只要比對命中，資料立刻就能交給處理器。

寫入就不一樣了：在確認 Tag 命中前，處理器絕對不能亂改快取內容；而且寫入通常帶有指定大小（如 1 到 8 位元組），只能改動區塊內的一小塊資料。

![第 2 段配圖](./cache-organization-and-amat-assets/image-2.webp)

面對寫入命中，主要有兩種策略：

- **寫通（Write-through）**：同時寫入快取與下層記憶體。優點是快取隨時與下層保持一致（乾淨 clean），多核心與 I/O 的快取同調（Coherency）問題大為簡化；缺點是每次寫入都要去敲下層記憶體，非常吃頻寬。
- **寫回（Write-back）**：資料只寫進快取，並把髒位元（Dirty Bit）標為已修改。這個區塊直到未來被替換出快取時，才會寫回下層記憶體。這讓寫入速度能跟上快取，同一區塊改十次也只要回寫一次，大幅省下頻寬與電力。

為了防止寫入時處理器因為等待記憶體而卡住（Write Stall），系統通常會加上**寫入緩衝區（Write Buffer）**。若寫入緩衝區支援**寫入合併（Write Merging）**，當新的寫入位址與緩衝區內既有的項目相符時，硬體會直接把資料合併在同一次傳輸裡（例如 Intel Core i7）。寫入合併對寫通快取的幫助特別大。

但有一個重要陷阱需要防範：I/O 裝置暫存器常映射在實體記憶體位址中（Memory-Mapped I/O）。這些暫存器通常不具備一般記憶體的連續性，往往需要精準的獨立寫入來觸發控制副作用。因此系統絕不能對 I/O 位址進行寫入合併，作業系統通常會將這類頁面設為不可合併的寫通（Nonmerging Write-through）。

面對寫入失誤，則有兩種對應策略：

- **寫入分配（Write Allocate）**：先從下層記憶體把缺少的區塊抓進快取，再執行寫入。通常搭配寫回快取。
- **非寫入分配（No-write Allocate）**：不載入快取，直接寫進下層記憶體。通常搭配寫通快取，因為既然寫通本來就要敲下層，就沒必要硬搬進快取。

我們來看這段存取序列（假設快取一開始全空）：

<!-- derived -->
```text
Write Mem[100];
Write Mem[100];
Read  Mem[200];
Write Mem[200];
Write Mem[100];
```

- 若採用**非寫入分配**：前兩次寫入 100 都失誤且不載入快取；接著讀取 200 失誤並載入；隨後寫入 200 命中；最後寫入 100 依舊失誤。總計 4 次失誤、1 次命中。
- 若採用**寫入分配**：第一次寫入 100 失誤並載入快取，第二次寫入 100 命中；讀取 200 失誤並載入快取，隨後寫入 200 命中；最後寫入 100 也命中。總計 2 次失誤、3 次命中。

---

## 快取失誤的三 C 模型

為了解析失誤的根本原因，架構學提出了經典的「三 C 模型」（3 C's Model）：

1. **強制失誤（Compulsory Miss）**：程式第一次摸到該區塊時必然發生的失誤（又稱冷開機失誤 Cold-start Miss）。就算快取有無限大容量，這類失誤也逃不掉。
2. **容量失誤（Capacity Miss）**：快取空間有限，塞不下程式運作所需的所有區塊，被踢掉的區塊回頭又被讀取。
3. **衝突失誤（Conflict Miss）**：在直接對應或組關聯快取中，多個區塊搶同一個組而互相排擠（又稱碰撞失誤 Collision Miss）。全關聯快取不會有這種失誤。

三 C 模型是一個直觀的概念分類工具，能給設計帶來方向，但它並不是能精準解釋單一記憶體存取行為的絕對定律。

在多核心架構下，快取的運作更為複雜。多執行緒共享快取除了加劇容量失誤，還帶來了第四個 C——**同調失誤（Coherency Miss）**。這是多核心為了同步快取資料，透過快取清除（Flush）或無效化（Invalidation）所衍生出的額外失誤。

---

## 量化記憶體階層效能：AMAT

評估快取效能時，最直覺的指標是**失誤率（Miss Rate）**：

$$\text{Miss Rate} = \frac{\text{Miss 存取次數}}{\text{總存取次數}}$$

但單看失誤率很容易被騙。在現代具備推測執行（Speculative Execution）的處理器中，硬體抓取的指令常常是最終真正提交（Commit）指令的兩倍之多。這會人為灌水存取母數，把失誤率壓得看起來很漂亮。

因此許多架構師更喜歡看**每條指令失誤數（Misses per Instruction, MPI）**，或是**每千條指令失誤數（Misses per 1000 Instructions）**：

$$\frac{\text{Misses}}{\text{Instruction}} = \text{Miss Rate} \times \frac{\text{Memory Accesses}}{\text{Instruction}}$$

但這兩個數字依然沒把失誤的延遲代價算進去。要真正衡量延遲，最好的工具是**平均記憶體存取時間（Average Memory Access Time, AMAT）**：

![第 3 段配圖](./cache-organization-and-amat-assets/image-3.webp)

$$\text{AMAT} = \text{Hit Time} + \text{Miss Rate} \times \text{Miss Penalty}$$

- **命中時間（Hit Time）**：快取命中並完成存取所需的時間。
- **失誤懲罰（Miss Penalty）**：失誤時從下層抓回區塊所付出的額外等待時間。

不過要提醒大家，AMAT 依然是個間接指標，不能直接等於程式的實際執行時間。現代處理器具備亂序推測執行能力，遇到快取失誤時，還能繼續執行其他不相依的指令來掩蓋延遲；多執行緒也能在等待記憶體時切去跑別人。為了發揮這種延遲隱藏優勢，快取本身必須具備非阻斷快取（Non-blocking Cache）能力，在處理失誤的同時繼續服務其他請求。

---

## 處理器執行時間與記憶體停頓週期

想知道快取對整台電腦速度有多大衝擊，必須把快取表現帶入處理器的執行時間公式。

在循序執行（In-order）處理器中，記憶體失誤會讓整個管線停擺。CPU 執行時間可以展開為：

$$\text{CPU Execution Time} = (\text{CPU Clock Cycles} + \text{Memory Stall Cycles}) \times \text{Clock Cycle Time}$$

標準算法通常把「快取命中」花的時間算在基礎 CPU Clock Cycles 內，把「快取失誤」多繳的學費算成記憶體停頓週期（Memory Stall Cycles）：

$$\begin{aligned}
\text{Memory Stall Cycles} &= \text{失誤總次數} \times \text{Miss Penalty} \\
&= \text{IC} \times \frac{\text{Misses}}{\text{Instruction}} \times \text{Miss Penalty} \\
&= \text{IC} \times \frac{\text{Memory Accesses}}{\text{Instruction}} \times \text{Miss Rate} \times \text{Miss Penalty}
\end{aligned}$$

其中 $\text{IC}$ 是指令計數（Instruction Count，在推測執行中只算真正提交的指令）。如果要算得更精細，讀取與寫入可以拆開計算：

$$\begin{aligned}
\text{Memory Stall Cycles} = \text{IC} &\times \text{Reads per Instruction} \times \text{Read Miss Rate} \times \text{Read Miss Penalty} \\
+ \text{IC} &\times \text{Writes per Instruction} \times \text{Write Miss Rate} \times \text{Write Miss Penalty}
\end{aligned}$$

實務上多半用平均失誤率與平均失誤懲罰來簡化算式。

### 效能實算範例

假設一台循序執行電腦的基礎 $\text{CPI}_{\text{execution}}$ 是 $1.0$（也就是每次記憶體都命中的夢幻情境）。程式裡有 50% 是載入與儲存指令（每條指令平均有 $1.0$ 次指令存取與 $0.5$ 次資料存取，合計 $\frac{\text{Memory Accesses}}{\text{Instruction}} = 1.5$）。快取失誤率是 2%，每次失誤懲罰是 200 個時脈週期。

![第 4 段配圖](./cache-organization-and-amat-assets/image-4.webp)

每條指令產生的失誤數為：

$$\frac{\text{Misses}}{\text{Instruction}} = 2\% \times 1.5 = 0.030 \quad (\text{即每千條指令 } 30 \text{ 次失誤})$$

算出記憶體停頓週期：

$$\text{Memory Stall Cycles} = \text{IC} \times 1.5 \times 0.02 \times 200 = \text{IC} \times 6.00$$

把失誤算進去後的實際 CPU 執行時間：

$$\begin{aligned}
\text{CPU Time} &= \text{IC} \times (\text{CPI}_{\text{execution}} + 6.00) \times \text{Clock Cycle Time} \\
&= \text{IC} \times (1.0 + 6.00) \times \text{Clock Cycle Time} \\
&= 7.00 \times \text{IC} \times \text{Clock Cycle Time}
\end{aligned}$$

也就是說，僅僅 2% 的失誤率，就讓處理器的實際 CPI 從原本理想的 $1.0$ 暴增到 $7.0$，整台電腦直接慢了 7 倍。如果完全不裝快取，每次存取都要老老實實等 200 個週期，CPI 會直接衝到 $1.0 + 1.5 \times 200 = 301$。

### 快取失誤的雙重衝擊

這個算式赤裸裸地揭露了快取失誤對現代高效能處理器的「雙重打擊」：

1. **基礎 CPI 越低，被拖慢得越慘**：處理器架構越先進、指令平行度越高，原本的基礎 $\text{CPI}_{\text{execution}}$ 就越低。此時固定的記憶體停頓週期，在整體執行時間裡的佔比會高得嚇人。
2. **時脈頻率越高，懲罰週期越多**：Miss Penalty 的物理時間由記憶體硬體決定。處理器時脈拉得越高，這段延遲換算下來吃掉的時脈週期就越多，讓記憶體停頓在 CPI 裡變成巨大負擔。

所以越是追求極速的處理器，越需要精細的快取架構與延遲隱藏技術，否則運算單元大部分時間都只能乾等記憶體送資料。
