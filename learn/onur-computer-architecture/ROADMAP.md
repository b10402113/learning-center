---
subject: onur-computer-architecture
status: draft
path: inside-out
created: 2026-12-21
---

# ROADMAP — onur-computer-architecture

## Goal

能從架構參數（cache 容量與頻寬、HBM、NoC/互連、封裝 pitch）推算理論與實測頻寬，診斷延遲、頻寬與資源競爭瓶頸，讀懂並批判 Onur Mutlu Fall 2025 精選課程與相關論文，並把這些架構觀念接回半導體製程與先進封裝（Hybrid Bonding、3D V-Cache）研究。

## Learning path

**由內而外（inside-out）**：先以轉換階層與記憶體瓶頸作為前言，接著從晶片最內層的電晶體與邏輯閘出發，逐層往外擴散：ISA 與單核微架構 → 晶片內平行引擎與加速器 → 晶片內快取、虛擬記憶體與預取 → 晶片上 NoC 與記憶體控制器 → 封裝內外 DRAM 的延遲、保留與強健性 → 記憶體內部運算與外部 flash 儲存 → 最後回到系統視角與解題演練。這個順序最佳化「由底層物理限制理解外層架構決策」的能力，適合要把半導體製程、先進封裝與記憶體架構接回系統設計的學習者。

## How to use

Read the nodes in order. Each node is a Markdown container whose `steps` array sets the teaching order. Run `/nodes <subject>/<node-id>` to confirm a node and write its steps.

## Nodes

### Tier 1 — 前言與晶片最底層

1. **[轉換階層與記憶體系統的挑戰與機會](nodes/transformation-hierarchy-memory-systems.md)**
   - Goal: 用轉換階層與資料搬移成本解釋記憶體為何是效能與能耗瓶頸，並掌握三條解方與資料感知架構方向。

2. **[電晶體、邏輯閘與組合邏輯](nodes/transistors-gates-combinational-logic.md)**
   - Goal: 從 MOS 開關、CMOS 閘到組合邏輯方塊，建立晶片最底層的運算與功耗心智模型。

3. **[循序邏輯、HDL/Verilog 與時序驗證](nodes/sequential-logic-hdl-timing-verification.md)**
   - Goal: 用 FSM、Verilog 描述與 setup/hold、glitch、testbench 解釋同步硬體如何被設計與驗證。

### Tier 2 — 核心內部：ISA 與單核微架構

4. **[Von Neumann 模型與指令集架構](nodes/von-neumann-isa.md)**
   - Goal: 讀懂 ISA 作為軟硬體介面、定址模式與組合語言呼叫慣例。

5. **[ISA 與微架構的分界、Dataflow 與單週期處理器](nodes/isa-microarchitecture-dataflow-single-cycle.md)**
   - Goal: 分清 ISA／微架構、用 dataflow 理解執行模型，並分析單週期資料路徑與控制邏輯。

6. **[多週期、管線化與精確例外](nodes/multicycle-pipelined-precise-exceptions.md)**
   - Goal: 設計多週期 FSM 與五級管線，處理 hazard 並維持精確例外狀態。

7. **[亂序執行與記憶體消歧義](nodes/out-of-order-execution-load-store.md)**
   - Goal: 用 Tomasulo、register renaming 與 reorder buffer 解釋 OoO，並說明 store queue 與記憶體消歧義難題。

8. **[超純量執行與分支預測](nodes/superscalar-branch-prediction.md)**
   - Goal: 量化超純量 IPC 與分支誤判成本，並比較靜態、2-bit、兩層、混合與 TAGE 預測器。

### Tier 3 — 晶片內多引擎：平行、特化與加速器

9. **[VLIW、Decoupled Access-Execute 與編譯器靜態排程](nodes/vliw-decoupled-access-execute.md)**
   - Goal: 說明編譯器打包與 trace scheduling、DAE 分離流，以及語意落差與二元翻譯。

10. **[Systolic Array 與特化加速器](nodes/systolic-arrays-accelerators.md)**
   - Goal: 用卷積與矩陣乘法推導 systolic 資料流，並比較 TPU、Cerebras、Brainwave 等特化加速器。

11. **[SIMD 向量架構](nodes/simd-vector-architecture.md)**
   - Goal: 用 Flynn 分類、vector processor、bank conflict、stripmine／gather-scatter 與 SIMD 擴充解釋資料平行。

12. **[GPU 架構與 SIMT](nodes/gpu-architecture-simt.md)**
   - Goal: 解釋 SIMT／warp、分支分歧、warp 排程與 GPU 記憶體頻寬需求。

13. **[平行性、異質性與瓶頸加速](nodes/parallelism-heterogeneity-bottleneck-acceleration.md)**
   - Goal: 用 critical section、bottleneck、utility、data marshaling 與非對稱核心解釋異質多核加速。

14. **[推測執行與交易式記憶體](nodes/speculation-transactional-memory.md)**
   - Goal: 分辨單／多處理器推測、TLM、helper thread 與交易式記憶體的設計取捨。

### Tier 4 — 晶片內記憶體：快取、位址轉譯與預取

15. **[記憶體技術、階層與快取設計](nodes/memory-technology-hierarchy-caches.md)**
   - Goal: 從 SRAM／DRAM／PCM 特性推導記憶體階層、cache 放置／替換／寫入與效能。

16. **[進階快取、一致性與多核共享](nodes/advanced-caches-coherence-multicore.md)**
   - Goal: 用 3C／MLP、private／shared cache、coherence（廣播與目錄）解釋多核快取行為。

17. **[虛擬記憶體與位址轉譯](nodes/virtual-memory-address-translation.md)**
   - Goal: 解釋分頁、多層頁表、page fault、TLB 與位址轉譯開銷。

18. **[Prefetching 與 Prefetcher 設計](nodes/prefetching-prefetcher-design.md)**
   - Goal: 以 accuracy／coverage／timeliness 評估軟硬體、ML prefetcher、runahead 與指令 prefetching。

### Tier 5 — 晶片上互連與晶片邊界：NoC 與記憶體控制器

19. **[On-Chip Network 與 bufferless 路由器](nodes/on-chip-network-bufferless-routers.md)**
   - Goal: 用拓撲／routing／flow control 與 BLESS／CHIPPER／MinBD 解釋 NoC 緩衝區成本與無緩衝路由。

20. **[NoC 的 QoS、排程與壅塞控制](nodes/noc-qos-scheduling-congestion.md)**
   - Goal: 用 Aergia slack、Kilo-NoC 拓撲感知 QoS 與 HAT 節流解釋 NoC 排程與壅塞。

21. **[記憶體控制器與 QoS 排程](nodes/memory-controllers-qos-scheduling.md)**
   - Goal: 比較 FCFS／FR-FCFS／open row、STFM／PAR-BS／ATLAS／TCM／BLISS／PAMS 與 SMD／ML 控制器。

22. **[記憶體干擾控制與可預測效能](nodes/memory-interference-predictable-performance.md)**
   - Goal: 用 MCP、FST、MISE、ASM、A2C、A-DRM、FLIN 與 SMS／DASH 控制干擾並提供 slowdown 保證。

### Tier 6 — 封裝內／外主記憶體：DRAM 物理、低延遲與強健性

23. **[DRAM 延遲根源與次陣列低延遲設計](nodes/dram-latency-subarray-low-latency.md)**
   - Goal: 從 bitline／subarray／one-size-fits-all timing 解釋延遲，並比較 TL-DRAM、LISA、CROW、CLR-DRAM、SALP。

24. **[優於最差情況的 DRAM](nodes/better-than-worst-case-dram.md)**
   - Goal: 用溫度／位置／電壓／資料變異解釋 AL-DRAM、FLY-DRAM、DIVA、EDEN、HRM、Voltron 的延遲-電壓-可靠度取捨。

25. **[DRAM 安全基板與功率模型](nodes/dram-security-substrate-power.md)**
   - Goal: 說明 D-RaNGe、QUAC-TRNG、latency PUF、CODIC、ChargeCache 與 VAMPIRE 如何再利用 DRAM 物理現象。

26. **[記憶體資料保留與刷新](nodes/memory-data-retention-refresh.md)**
   - Goal: 用 retention profiling、DPD／VRT、RAIDR、HiRA 與 3D NAND retention 解釋資料保留與刷新成本。

27. **[RowHammer 與 RowPress](nodes/rowhammer-rowpress.md)**
   - Goal: 解釋 read disturbance 機制、攻擊與 TRR／PARA／BlockHammer／SMD 緩解，並區分 RowHammer 與 RowPress。

28. **[記憶體強健性的未來與硬體錯誤](nodes/memory-robustness-future-hardware-errors.md)**
   - Goal: 統整 scaling 下的新 read-disturbance 現象、錯誤偵測、新興記憶體與跨層強健性設計。

### Tier 7 — 記憶體內部運算與外部儲存

29. **[Processing-using-memory：RowClone 與原位運算](nodes/processing-using-memory-rowclone.md)**
   - Goal: 用 RowClone、Ambit、SIMDRAM、MIMDRAM、Flash-Cosmos、Pinatubo 解釋以記憶體單元本身運算。

30. **[Processing-near-memory、系統與商業 PIM](nodes/processing-near-memory-pim-systems.md)**
   - Goal: 以 Tesseract、Mensa、DAMOV、UPMEM、商業 PIM 與程式框架評估 PIM 的採用條件。

31. **[NAND Flash 錯誤機制與 retention](nodes/nand-flash-errors-retention.md)**
   - Goal: 用 Vth 分佈、program interference、read disturb、retention 與 3D NAND 變異解釋 flash 錯誤與 FCR／ROR／RFR。

32. **[Flash 讀重試、3D NAND 與資料抹除](nodes/flash-read-retry-3d-nand-sanitization.md)**
   - Goal: 分析 WARM／HeatWatch／PR2／AR2 與 Evanesco／SecureSSD 的可靠度、延遲與安全刪除取捨。

### Tier 8 — 綜合演練

33. **[解題工作坊 I：邏輯、FSM、管線與 Tomasulo](nodes/problem-solving-logic-pipeline-tomasulo.md)**
   - Goal: 在 FSM／Boolean、管線、Tomasulo、SIMD／systolic／VLIW／cache 反推題中演練架構推理。

34. **[解題工作坊 II：快取、分支預測與加速器](nodes/problem-solving-cache-branch-accelerator.md)**
   - Goal: 演練快取反推、分支預測、GPU utilization、VLIW／systolic 與記憶體階層真假題。

## Status

- [ ] Roadmap confirmed
- [ ] Node step lists written
- [ ] Articles written
