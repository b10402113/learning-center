---
source: sources/onur-computer-architecture/20261221/course/onur-comparch-fall2025-lecture7-memory-dataretention-and-refresh-afterlecture.1.part.txt
source_type: text
source_lines: 1863
part: 1
status: absorbed
absorbed_at: 2026-12-21
created: 2026-12-21
updated: 2026-12-21
---

# L1 overview

- DRAM refresh basics: each cell stores charge in a capacitor through an access transistor, leakage requires every row to be activated/refreshed periodically (typically 64 ms), and refresh costs energy, performance, QoS predictability, and capacity scaling.
- Refresh overhead is large (performance and energy figures from RAIDR), motivating a cross-layer question: do all rows really need refresh every 64 ms when manufacturing process variation creates a wide retention-time distribution?
- RAIDR (ISCA'12) retains rows in retention-time bins using hardware Bloom filters and refreshes bins at different rates, cutting refreshes by 74.6% with 1.25 KB of controller storage and modest dynamic/idle energy and performance gains.
- Two hard challenges for retention-time profiling: Data Pattern Dependence (DPD, retention depends on nearby stored bits via bitline-bitline and bitline-wordline coupling) and Variable Retention Time (VRT, random state switches caused by trap-assisted gate-induced drain leakage).
- Experimental infrastructure and studies: FPGA-based DDR3 platform with temperature control over 248 commodity chips; VRT and DPD make profiling difficult, driving proposals such as AVATAR, PARBOR, REAPER, and online ECC-assisted profiling.
- On-die ECC interferes with retention profiling by creating direct and indirect errors; HARP decouples them via active profiling through an ECC bypass path plus reactive profiling with secondary ECC, improving profiling coverage and speed.
- Bloom filters are explained from scratch (operations, false positives, no false negatives) and justified as refresh-rate bins because over-refreshing a false-positive row is harmless and the filter never overflows.
- RAIDR can live in the memory controller or in DRAM chips, and the lecture transitions to refresh-access parallelization with HiRA: hiding row refresh latency by concurrently activating a row in an electrically disconnected subarray of the same bank.

# L2 detail

- `#L1-L9` — Title slide: Computer Architecture Lecture 7, "Data Retention in Memory," ETH Zürich Fall 2025.
- `#L10-L33` — Course framing: crossing abstraction layers between hardware and software, with DRAM data retention and refresh as the fitting example.
- `#L34-L86` — DRAM's place in the system (multi-core chip, memory controller, caches, banks) and the DRAM cell (capacitor + access transistor, rows of cells).
- `#L87-L126` — DRAM refresh: charge leakage, periodic row activation (N = 64 ms, moving to 32 ms), downsides, and a back-of-the-envelope exercise for a 16 EB DRAM.
- `#L127-L199` — Leaky DRAM cell and ISCA-50 25-year retrospective framing: RAIDR (ISCA'12), data-retention analysis (ISCA'13), and the original RowHammer paper (ISCA'14) with retrospective links.
- `#L200-L237` — Refresh overhead in performance and energy, then the problem statement: why refresh all rows every 64 ms instead of exposing what happens underneath?
- `#L238-L303` — Retention-time profile, manufacturing process variation, and design questions about who to expose the profile to, how much to expose, and how to determine it across layers.
- `#L304-L361` — Experimental DRAM infrastructure: FPGA-based testing platform, temperature control, and 248 commodity chips across five manufacturers.
- `#L362-L455` — RAIDR key idea and mechanism (profiling, binning with Bloom filters, heterogeneous refresh) plus results and scaling benefits.
- `#L456-L503` — Further readings on memory scaling and refresh-access parallelization; two takeaways about breaking abstractions and cross-layer cooperation.
- `#L504-L605` — "Making RAIDR work": profiling challenges, Data Pattern Dependence definition, coupling mechanisms, and implications for profiling.
- `#L606-L695` — Variable Retention Time challenge, example VRT cell, profiling implications, and pointer to the ISCA'13 experimental study.
- `#L696-L758` — Finding DRAM retention failures, comparative mitigation study (SIGMETRICS'14), and an online profiling system that starts with strong ECC and periodically tests regions.
- `#L759-L841` — AVATAR (DSN'15): upgrading a row's refresh rate on an ECC error to handle VRT without periodic full profiling.
- `#L842-L934` — AVATAR results: refresh reduction, speedup across DRAM densities, energy-delay product, and DSN 2025 Test of Time Award.
- `#L935-L995` — Data-dependent failure handling (PARBOR, MICRO'17), REAPER introduction, and the goal of efficiently identifying fast-leaking cells.
- `#L996-L1058` — REAPER experimental characterization of 368 LPDDR4 chips, reach profiling tradeoff, evaluation results, and summary.
- `#L1059-L1151` — In-DRAM ECC work (DSN'19, BEER MICRO'20, HARP MICRO'21), profiling with on-die ECC, and the three challenges on-die ECC introduces.
- `#L1152-L1322` — HARP: direct vs indirect errors, active profiling through ECC bypass, reactive profiling with secondary ECC, evaluation, and reference.
- `#L1323-L1494` — RAIDR binning with hardware Bloom filters: Bloom filter definition and examples, pros/cons, relevance as refresh-rate bins, and hardware use examples including BlockHammer.
- `#L1495-L1564` — RAIDR refresh controller: baseline auto-refresh, controller vs DRAM-chip implementations, overhead, results, and open questions.
- `#L1565-L1691` — Retrospective slides, recommended reading, DRAM refresh summary and future directions, and refresh-access parallelization papers.
- `#L1692-L1749` — HiRA introduction and the two DRAM refresh types: periodic refresh vs RowHammer preventive refresh.
- `#L1750-L1863` — Scaling of periodic refresh and RowHammer with DRAM capacity, HiRA goal and key insight: concurrently activate two rows in different subarrays of the same bank.
