---
source: sources/onur-computer-architecture/20261221/course/onur-comparch-fall2025-lecture9b-memorycontrollers-afterlecture.txt
source_type: text
source_lines: 2628
status: absorbed
absorbed_at: 2026-12-21
created: 2026-12-21
updated: 2026-12-21
---

# L1 overview

- Memory controllers must obey 50+ DRAM timing constraints, track resources (channels, banks, ranks, buses, row buffers), handle refresh, manage power, and optimize performance + QoS; other long-latency memories (flash/SSD, PCM, STT-MRAM) raise similar control issues.
- DRAM types (DDR, LPDDR, GDDR, HBM, HMC, etc.) share a similar core microarchitecture but differ in interfaces, banks, power, and 3D stacking; simulators Ramulator and Ramulator 2.0 support many.
- Scheduling and row-buffer policies: FCFS, FR-FCFS (row-hit then oldest), open/closed/adaptive row policies, and power modes with transition latency.
- QoS-aware scheduling is needed because threads interfere and memory hogs cause unfair slowdowns; covered policies include Stall-Time Fair, PAR-BS, ATLAS, TCM, Blacklisting/BS, BLISS, Staged, DASH, MISE, and ASM.
- Machine-learning controllers: Ipek et al.'s reinforcement-learning self-optimizing memory controller, MORSE, Pythia, Hermes, and Sibyl show data-driven/self-tuning control.
- Self-Managing DRAM (SMD) adds an ACT_NACK interface so maintenance (refresh, RowHammer protection, scrubbing) occurs autonomously in-DRAM.
- Data-aware and expressive architectures (XMem, Locality Descriptor, hybrid memories, HRM, EDEN, SMASH, VBI, NERO, NATSA, near-memory accelerators) exploit data semantics across the stack.

# L2 detail

- `#L1-L8` — Lecture 9b title slide: Memory Controllers, ETH Zürich, Fall 2025.
- `#L9-L34` — DRAM vs other long-latency memories (flash, PCM, STT-MRAM) and common controller responsibilities.
- `#L35-L48` — Flash/SSD controllers: specialized flash-specific functions (ECC, wear leveling, voltage optimization, garbage collection).
- `#L49-L69` — Another view of SSD controller and many error types/mitigations (Proc. IEEE 2017).
- `#L70-L80` — More up-to-date book chapter on flash SSD errors.
- `#L81-L111` — Modern SSD controller research: MQSim and FLIN.
- `#L112-L144` — Modern SSD controller research: Evanesco data sanitization and SSD read-retry optimization.
- `#L145-L189` — Modern SSD controller research: HeatWatch and Venice; lecture and special-course links.
- `#L190-L224` — Solid-State Drives course info (Spring 2023) and project course details.
- `#L225-L248` — DRAM types by purpose (commodity, low-power, high-bandwidth, low-latency, 3D stacked); similar microarchitecture but different analog interfaces complicate controllers.
- `#L249-L293` — DRAM types circa 2015 and feature comparison vs DDR3 (bank groups, 3D stacking, layers, logic layer).
- `#L294-L390` — Ramulator paper/source code and Ramulator 2.0 modular DRAM simulator.
- `#L391-L406` — Demystifying workload–DRAM interactions study.
- `#L407-L484` — DRAM control logic is large: die photos/info for AMD Barcelona, Apple M1, AMD Ryzen 5000, IBM POWER10.
- `#L485-L526` — DRAM controller functions: correctness/refresh/timing, request service, buffering/scheduling, power/thermal management; modern controller diagram.
- `#L527-L539` — Lecture breakpoint slide ("We covered until here") and note that further slides are for self-study.
- `#L540-L598` — DRAM scheduling policies I (FCFS, FR-FCFS, command-level priority) and DRAM bank operation review.
- `#L599-L655` — Scheduling policy prioritization dimensions and row buffer management policies (open, closed, adaptive).
- `#L656-L712` — Open vs closed row policy command-sequence table.
- `#L713-L733` — DRAM power management: active, all-banks-idle, power-down, self-refresh states and transition latencies.
- `#L734-L784` — Difficulty of DRAM control: many timing constraints (e.g., tWTR, tRC), resource conflicts, refresh, power, reordering, fairness/QoS.
- `#L785-L848` — Additional DRAM operation references (SALP, Tiered-Latency DRAM) and why many timing constraints exist.
- `#L849-L876` — DRAM controller design gets harder with heterogeneous agents (CPUs, GPUs, HWAs) and competing goals.
- `#L877-L950` — Self-optimizing memory controllers: human-driven policy limits, reinforcement-learning idea and mapping to memory control.
- `#L951-L1067` — RL controller design: goal, states (queue/ROB attributes), actions (activate/read/write/precharge/NOP), reward (+1 for read/write), performance results, pros/cons.
- `#L1068-L1104` — Citation, 15-year retrospective, MORSE multi-objective scheduler, and "self-optimizing architectures" framing.
- `#L1105-L1165` — Today's human-driven system architecture vs an intelligent data-driven architecture where controllers learn policies.
- `#L1166-L1223` — Related learning-based controllers: Pythia prefetching, Hermes off-chip load prediction, Sibyl hybrid SSD data placement.
- `#L1224-L1369` — Intelligent architectures: data-centric/data-driven/data-aware; problems with today's architectures; thinking across the full stack; blueprint/date and PIM tutorials.
- `#L1370-L1489` — Self-Managing DRAM (SMD): maintenance-operation problem, ACT_NACK key idea, SMD-based refresh/RowHammer/scrubbing variants, summary (9.2% speedup, 6.2% lower DRAM energy).
- `#L1490-L1569` — Memory interference: inter-thread/application interference, uncontrolled example, STREAM vs RANDOM memory hogs.
- `#L1570-L1700` — How the memory hog works, measured unfair slowdowns (2.82x vs 1.18x), FR-FCFS unfairness, and DoS/priority issues with more cores.
- `#L1701-L1756` — Memory performance attacks citation, need for interference-aware/QoS-aware memory, and three QoS scheduling goals.
- `#L1757-L1917` — QoS-aware memory readings I–X: Stall-Time Fair, PAR-BS, ATLAS, TCM, Blacklisting, BLISS, Staged Memory Scheduling, DASH, MISE, Application Slowdown Model.
- `#L1918-L1958` — Memory control growing more complex with heterogeneous agents; memory controllers as critical future research.
- `#L1959-L2011` — Backup slides: data-aware architectures intro and corollaries on data-centric/data-driven/data-aware shortcomings.
- `#L2012-L2131` — Limited expressiveness of current interfaces; expressive cross-layer interfaces (XMem) and data properties to expose.
- `#L2132-L2219` — XMem Atom abstraction example and enabled optimizations; expressive interfaces for GPUs and Locality Descriptor summary.
- `#L2220-L2369` — Hybrid memory management example (DRAM+PCM) and Heterogeneous-Reliability Memory (DSN 2014) classification/mapping.
- `#L2370-L2432` — Data-aware cross-layer hybrid system management and EDEN for error-tolerant DNN layers.
- `#L2433-L2504` — EDEN evaluation results (CPU/GPU/Eyeriss/TPU energy, system speedup) and SMASH sparse-matrix indexing acceleration.
- `#L2505-L2576` — Data-aware virtual memory (Virtual Block Interface), NERO climate modeling accelerator, NATSA time-series accelerator.
- `#L2577-L2605` — FPGA-based near-memory acceleration, pointer chasing in 3D-stacked memory, GenASM approximate string matching, genome analysis primer.
- `#L2606-L2628` — Closing: data-aware (expressive) computing architectures and rethinking the entire computing stack.
