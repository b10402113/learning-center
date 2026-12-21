---
source: sources/onur-computer-architecture/20261221/course/onur-comparch-fall2025-lecture1-intro-afterlecture.4.part.txt
source_type: text
source_lines: 1659
part: 4
status: absorbed
absorbed_at: 2026-12-21
created: 2026-12-21
updated: 2026-12-21
---

# L1 overview

- Hybrid main memory (DRAM + PCM/technology X) managed by hardware/software data allocation, and why main memory needs intelligent controllers; industry intelligent DRAM controllers, Microsoft's Panopticon, recent JEDEC changes, and DRAMSec 2024 evaluation.
- Memory interference and predictable performance for heterogeneous agents (CPUs, GPUs, hardware accelerators): resource allocation, QoS and performance metrics; memory schedulers (Staged Memory Scheduling, DASH, MISE, ASM) and machine-learning/reinforcement-learning memory controllers (ISCA'08).
- Three directions for solving the memory scaling problem: fix it (smarter memory/controllers), eliminate/minimize it (replace or augment DRAM with new technologies), or embrace it (heterogeneous memories with intelligent data mapping); all require software/hardware/device cooperation.
- Solution 1 — new memory architectures (memory-centric design, reliability at low cost, energy/latency/bandwidth/waste reduction, compute near data) and a survey of DRAM architecture research; Solution 2 — emerging memory technologies (PCM, 3D XPoint/Optane) and the hybrid-memory literature.
- Heterogeneous-Reliability Memory (HRM): characterizing application data error tolerance, mapping vulnerable data to reliable memory and tolerant data to low-cost/less-tested memory with software recovery; EDEN: approximate DRAM for error-tolerant DNN layers with energy/performance gains.
- Data-aware architectures and expressive interfaces: today's processor-centric, data-oblivious architectures; exploiting compressibility, approximability, locality, sparsity, criticality, access semantics; XMem atoms, GPU Locality Descriptor, MetaSys; case studies (SMASH, VBI, NERO, NATSA, pointer chasing, GenASM, graph PIM, SISA, mobile PIM).
- Simulation and outlook: Ramulator and Ramulator 2.0 as fast, modular DRAM simulators (multi-standard support, RowHammer mitigation case studies), the next lectures' agenda on PIM/retention/RowHammer/low-latency/data-aware architectures, and memory scaling challenges.

# L2 detail

- `#L1-L30` — Hybrid main memory diagram (CPU + fast durable DRAM + large non-volatile slow PCM with HW/SW data management) and the foreshadowing that main memory needs intelligent controllers.
- `#L31-L75` — Industry intelligent memory controllers, Microsoft's Panopticon solution, JEDEC 2024 improvements, and evaluation of industry solutions (DRAMSec 2024).
- `#L76-L173` — Memory interference in shared main memory; predictable performance in heterogeneous CPU/GPU/accelerator systems; Staged Memory Scheduling (CPU-GPU), DASH, MISE, and ASM for fairness/QoS/performance predictability.
- `#L174-L194` — The future of memory controllers as a critical research area and memory control with machine learning / reinforcement learning (Self-Optimizing Memory Controllers, ISCA'08).
- `#L195-L317` — How to solve the memory problem: fix (intelligent memory/controllers), eliminate/minimize (new technologies), embrace (heterogeneous memories); solutions require software/hardware/device cooperation across the stack.
- `#L318-L514` — Solution 1: new memory architectures — memory-centric design, key issues (reliability at low cost, energy, latency, bandwidth, waste, compute close to data) and an extensive list of DRAM architecture/optimization papers, including avoiding DRAM.
- `#L515-L573` — Solution 2: emerging memory technologies — Phase Change Memory operation, density/scaling expectations, and the shortcomings of emerging technologies.
- `#L574-L626` — PCM-as-main-memory readings (ISCA'09, IEEE Micro'10), Intel Optane persistent memory (3D XPoint), and the long list of NVM/hybrid-memory research papers.
- `#L627-L692` — Hybrid memory systems combining DRAM and technology X; memory error vulnerability and exploiting error tolerance with hybrid memory (Microsoft web-search workload case, cost/availability tradeoffs).
- `#L693-L804` — Heterogeneous-Reliability Memory (HRM): characterizing/classifying application memory-error tolerance, mapping data across reliable/parity/low-cost memories, evaluation results (server/consumer PC tradeoffs), and HRM as an example of the expanded-view axiom.
- `#L805-L893` — EDEN for DNNs: DRAM-intensive inference, mapping error-tolerant layers to low-voltage/low-latency DRAM partitions, iterative approximate-DRAM process, and energy/performance results across CPU, GPU, Eyeriss, and TPU.
- `#L894-L1024` — Data-aware architectures: why today's architectures are bad at data (processor-centric, human-driven, component-aware), data properties to exploit, limited expressiveness, expressive memory interfaces, and the XMem cross-layer abstraction.
- `#L1025-L1169` — Rich cross-layer abstractions in detail: generality/low programmer effort/low overhead goals, XMem Atom abstraction and enabled optimizations, expressive interfaces for GPUs, Locality Descriptor, and the MetaSys FPGA prototype.
- `#L1170-L1368` — Accelerator and co-design case studies: HRM, EDEN, SMASH sparse matrix indexing, Virtual Block Interface, NERO weather modeling, NATSA time series, FPGA near-memory acceleration, pointer chasing, GenASM, genome analysis, graph PIM, SISA graph mining, and mobile-workload PIM.
- `#L1369-L1494` — Data-aware (expressive) computing as a future challenge; rethinking the entire stack; simulating memory systems with Ramulator (motivation, supported DRAM standards, case study) and Ramulator 2.0 (paper, optional assignment, RowHammer mitigation and DDR5 PRAC case studies).
- `#L1495-L1609` — Agenda for the next several lectures (PIM, retention, memory interference, RowHammer, low-latency memory, data-driven/data-aware architectures, memory controllers/QoS) and guiding papers: PIM primer, PIM workload-driven perspective, memory scaling position paper/extended chapter, recent memory-centric computing paper.
- `#L1610-L1659` — RowHammer retrospective/survey updates and a PhD thesis on DRAM read-disturbance mitigation, ending with a summary of memory scaling challenges (retention, reliability/RowHammer, latency/parallelism, energy/power, and memory's inability to do more than store data).
