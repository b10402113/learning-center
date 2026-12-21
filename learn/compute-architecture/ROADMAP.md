---
subject: compute-architecture
status: draft
path: PPA-first selective trunk
created: 2026-12-21
---

# ROADMAP — compute-architecture

## Goal

建立對電腦架構的整體理解，能說明現代處理器的設計原則與量化取捨。

## Learning path

**PPA-first selective trunk。** 先讀 Ch.1 的功耗、成本、良率與 Dennard scaling 終結，建立 PPA 取捨的共同語言；接著依序進入記憶體階層（Ch.2）、資料層級平行與 GPU（Ch.4）、倉儲級電腦（Ch.6），以及領域特定架構（Ch.7）。這條主幹刻意略過 Ch.3 ILP 與 Ch.5 TLP，每一層都先建立核心模型，再處理跨層面議題、案例與迷思。

## How to use

Read the nodes in order. Each node is a Markdown container whose `steps` array sets the teaching order. Run `/nodes <subject>/<node-id>` to confirm a node and write its steps.

## Nodes

### Tier 1 — 基礎與 PPA 共同語言

1. **[電腦架構導論與定義](nodes/introduction-and-definition.md)**
   - Goal: 說明 75 年運算成長、五類電腦，並以 ISA、組織、硬體與 RISC-V 定義電腦架構。

2. **[技術趨勢與功耗能源](nodes/technology-and-power-trends.md)**
   - Goal: 說明五大技術趨勢，並用功率與能量公式解釋 DVFS、dark silicon 與碳排限制。

3. **[成本、可靠性與安全](nodes/cost-dependability-and-security.md)**
   - Goal: 用晶圓成本、良率、MTTF/MTTR 與 Spectre/row hammer 說明成本、可靠度與安全約束。

4. **[效能測量與定量設計原則](nodes/performance-and-quantitative-principles.md)**
   - Goal: 用 SPEC、Amdahl 定律、CPU 效能方程式與常見迷思量化設計取捨。

### Tier 2 — 記憶體階層

5. **[記憶體階層導論與記憶體技術](nodes/memory-hierarchy-and-technology.md)**
   - Goal: 用 locality、AMAT、三 C 模型與 SRAM、DRAM、Flash、HBM 特性建立記憶體階層的效能語言。

6. **[記憶體階層的十項進階最佳化](nodes/advanced-memory-optimizations.md)**
   - Goal: 用五類指標說明十項進階快取最佳化及其效能取捨。

7. **[虛擬記憶體與記憶體階層的跨層面議題](nodes/virtual-memory-and-cross-cutting.md)**
   - Goal: 說明分頁、TLB、保護、側通道、ARM 與 Intel 案例，以及記憶體階層的明日展望。

### Tier 3 — 資料層級平行

8. **[向量架構與資料層級平行](nodes/vector-and-data-level-parallelism.md)**
   - Goal: 用 DAXPY、RV64V、convoy/chime、記憶體銀行與 gather-scatter 說明向量架構與迴圈平行。

9. **[多媒體 SIMD 指令集擴充](nodes/simd-extensions.md)**
   - Goal: 比較 SIMD 與向量架構，並說明 x86 SIMD 演進與 Roofline 效能模型。

10. **[圖形處理器與 SIMT 執行](nodes/gpu-and-simt.md)**
    - Goal: 用 CUDA、PTX、warp、分支與記憶體結構說明 GPU 的 SIMT 執行模型與近代架構創新。

11. **[GPU、向量與 SIMD 的比較及謬誤](nodes/dlp-comparison-and-pitfalls.md)**
    - Goal: 用 Roofline 與實際案例比較 GPU、向量與 SIMD，並辨識 DLP 的常見迷思與陷阱。

### Tier 4 — 倉儲級電腦

12. **[倉儲級電腦導論與虛擬化硬體支援](nodes/wsc-introduction-and-virtualization.md)**
    - Goal: 說明 WSC 的設計目標、雲端效用運算，以及 VT-x、EPT、IOMMU 等虛擬化硬體支援。

13. **[倉儲級電腦的運算、儲存與網路](nodes/wsc-compute-storage-and-network.md)**
    - Goal: 說明 WSC 機架、伺服器異質性、儲存複本、Clos 網路與互連網路拓撲、路由、交換。

14. **[高效能 I/O 裝置架構](nodes/high-performance-io-devices.md)**
    - Goal: 說明 NIC、NVMe、卸載、interrupt moderation 與 SR-IOV、IOMMU 的資料路徑。

15. **[WSC 的供電與散熱](nodes/wsc-power-and-cooling.md)**
    - Goal: 用 PUE、供電鏈與冷卻演進說明資料中心的能源效率與散熱限制。

16. **[WSC 的成本、效率與自訂晶片](nodes/wsc-cost-efficiency-and-custom-silicon.md)**
    - Goal: 用 CAPEX/OPEX、利用率、能源比例性與 AWS 自訂晶片說明 WSC 最佳化與常見陷阱。

### Tier 5 — 領域特定架構

17. **[領域特定架構與深度神經網路](nodes/dsa-and-deep-neural-networks.md)**
    - Goal: 說明 DSA 的興起與五項指導原則，以及 DNN 的運算、模型家族與量化。

18. **[Google TPU v4 與 v4 lite](nodes/google-tpu.md)**
    - Goal: 用 MXU、systolic execution 與 HBM 說明 TPU 的資料流與 DSA 原則落實。

19. **[NVIDIA A100/T4、Graphcore IPU Bow 與 Samsung NPU](nodes/datacenter-ipu-and-npu.md)**
    - Goal: 比較資料中心 GPU、Graphcore IPU 與 Samsung NPU 的記憶體、稀疏化與功耗設計。

20. **[DNN 加速器的比較、跨層面議題與案例](nodes/dnn-accelerator-comparison-and-cases.md)**
    - Goal: 用 MLPerf、異質 SoC、能耗碳排與案例研究綜合比較 DNN 加速器並辨識陷阱。

## Status

- [ ] Roadmap confirmed
- [ ] Node step lists written
- [ ] Articles written
