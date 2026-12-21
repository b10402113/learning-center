---
source: sources/compute-architecture/20261221/course/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.4.part.txt
source_type: text
source_lines: 2017
part: 4
status: absorbed
absorbed_at: 2026-12-21
created: 2026-12-21
updated: 2026-12-21
---

# L1 overview

- Chapter 2 TOC and opening — Table of contents for Chapter 2 "Memory Hierarchy Design" (sections 2.1–2.9), a 1946 epigraph from Burks, Goldstine, and von Neumann on the memory hierarchy, and the chapter title.
- 2.1 Introduction — Defines the memory hierarchy as a response to locality of reference (temporal and spatial) and cost-performance trade-offs, introduces the inclusion property, and quantifies the processor–DRAM performance gap (Figure 2.2). Shows the Intel Core i9 12900 peak demand of 3840 GiB/s versus 56 GiB/s for two-channel DDR5, explains power as a first-order constraint (caches can be 25–50% of PMD power), and reviews cache basics: set-associative placement, write-through vs. write-back, write buffers and write merging, miss rate, the three C's model, misses per instruction, average memory access time (AMAT = Hit time + Miss rate × Miss penalty), and the six basic cache optimizations from Appendix B including multilevel AMAT.
- 2.2 Memory Technology and Optimizations — Surveys SRAM (6T cells, on-chip caches, banking), DRAM (address multiplexing with RAS/CAS, row buffers, destructive reads, refresh, Amdahl's memory-capacity rule of thumb), SDRAM evolution (synchronous interface, burst mode, DDR double data rate, internal banks, capacity scaling history), power reduction (voltage scaling, power-down modes, LPDDR and GDDR variants), packaging innovations (2.5D interposer and 3D stacked HBM), Flash (NAND page reads, erase blocks, write limits and wear leveling, cost per GiB), phase-change memory (Xpoint), and dependability (hard/soft errors, parity, ECC, Chipkill with error-rate comparisons).
- 2.3 Ten Advanced Performance Optimizations for Memory Hierarchies — Organizes ten optimizations into five metric categories (hit time/power, bandwidth, miss penalty, miss rate, prefetch parallelism) and works through each: pipelined L1 caches with virtual indexing and set associativity (CACTI data, way prediction, victim caches); multiple banks and ports for L1 D-caches with interleaving and collision probability; better replacement policies (MIN, LRU, NRU, 2-bit recently-referenced counters); multibanked L2/L3 caches; nonblocking caches and MSHRs; critical word first and early restart; compiler optimizations (loop interchange, blocking with blocking factor B); hardware prefetching (Skylake-SP prefetchers, CPI/MPKI data); compiler-controlled prefetching with worked examples; and multiple memory buses plus HBM as an L4 cache (Loh-Hill scheme, alloy cache). Concludes with a complexity/benefit summary table (Figure 2.17).

# L2 detail

- `#L1-L25` — Chapter 2 table of contents (2.1–2.9), Burks–Goldstine–von Neumann epigraph, and chapter title "Memory Hierarchy Design".
- `#L26-L68` — 2.1 Introduction: locality (temporal/spatial), memory hierarchy rationale, inclusion property, and the processor–DRAM performance gap.
- `#L69-L258` — Figure 2.1: memory hierarchy levels, sizes, and access times for a personal mobile device, laptop/desktop, and server.
- `#L259-L277` — 2.1 continued: Intel Core i9 12900 peak bandwidth demand (3840 GiB/s) vs. DDR5 supply (56 GiB/s), cache power (static/dynamic), and PMD power budgets.
- `#L278-L301` — Figure 2.2: processor vs. DRAM performance gap over time with historical improvement rates.
- `#L302-L304` — 2.1 continued: caches can consume 25–50% of power in PMDs; need to consider performance and power together.
- `#L305-L402` — Basics of Memory Hierarchies: block placement, set associativity, write-through/write-back, write merging, miss rate, three C's model, misses per instruction, and average memory access time.
- `#L403-L492` — Six basic cache optimizations from Appendix B (block size, capacity, associativity, multilevel caches, read priority, address translation), multilevel AMAT equation, and i9 vs. Arm Cortex-A53 design contrast.
- `#L493-L522` — 2.2 Memory Technology and Optimizations: SRAM, DRAM, Flash, access time definition, burst transfer, and HBM bandwidth motivation.
- `#L523-L548` — SRAM Technology: 6-transistor cells, on-chip cache integration, block-width organization, access-time and energy scaling, banking.
- `#L549-L595` — DRAM Technology: address multiplexing (RAS/CAS), single-transistor cells, precharge, destructive reads, refresh overhead (<5%), and Amdahl's capacity rule.
- `#L596-L608` — Figure 2.3: internal DRAM organization with banks, rows, row buffer, Activate/Precharge commands.
- `#L609-L678` — Improving Memory Performance Inside a DRAM Chip: SDRAMs—synchronous interface, burst mode, wider DRAMs, DDR, internal banks, capacity scaling, and DIMM/chip naming conventions.
- `#L679-L684` — Figure 2.4: DDR SDRAM capacity and access-time trends by generation.
- `#L685-L707` — Reducing Power Consumption in SDRAMs: voltage scaling, banking, power-down mode, LPDDR variants, and GDRAM/GDDR.
- `#L708-L711` — Figure 2.5: DDR clock rates, chip bandwidth, chip names, DIMM bandwidth, and DIMM names.
- `#L712-L720` — Off-chip access costs: 50–100× L1 latency and ~100× L1 energy, motivating large LLCs and HBM.
- `#L721-L735` — Packaging Innovation: stacked or embedded DRAM/SRAM—interposer (2.5D) and vertical (3D) stacking, HBM concept.
- `#L736-L760` — Figure 2.6: DDR3 power consumption in low-power, typical, and fully active modes.
- `#L761-L776` — Packaging continued: HBM stacks (up to 32 GiB, 4 TB/s), heat/noise challenges, and use in GPUs/DSAs.
- `#L777-L837` — Flash Memory: NAND architecture, five key properties (page reads, block erase, nonvolatility, write endurance, cost), write leveling, and controller functions.
- `#L838-L853` — Phase-Change Memory Technology: resistive crosspoint cells, memristor naming, Xpoint, advantages over Flash, stalled adoption.
- `#L854-L897` — Enhancing Dependability in Memory Systems: hard/soft errors, parity, ECC, Chipkill, and unrecoverable-error rate comparisons.
- `#L898-L931` — 2.3 Introduction: five categories of the ten advanced memory-hierarchy optimizations and their complexity ordering.
- `#L932-L966` — First Optimization: pipelined L1 caches with virtual indexing and set associativity; four-stage pipelined access and CACTI modeling.
- `#L967-L992` — Example problem comparing 32 KiB 2-way vs. 4-way L1 caches plus Figure 2.8 CACTI access-time data.
- `#L993-L1011` — Example answer: 4-way AMAT 1.77 vs. 2-way 1.38, associativity trade-off with pipelining.
- `#L1012-L1036` — Cache energy consumption vs. size/associativity and Figure 2.9 CACTI energy data.
- `#L1037-L1058` — Energy-aware cache design and way prediction: accuracy, one-cycle penalty, use in ARM/MIPS processors.
- `#L1059-L1065` — Victim caches: small buffers of recently ejected lines and their current relevance.
- `#L1066-L1096` — Second Optimization: multiple banks and ports for L1 D-caches; sequential interleaving and conflict considerations.
- `#L1097-L1121` — Example: probability of bank collisions with eight banks and four references.
- `#L1122-L1151` — Figure 2.10: four-way interleaved cache banks using block addressing.
- `#L1152-L1168` — Dual porting vs. banking; Example problem comparing single-ported 4-bank, dual-ported 2-bank, and quad-ported caches.
- `#L1169-L1185` — Figure 2.11: CACTI estimated access times for 1/2/4 banks and 1/2/4 ports.
- `#L1186-L1208` — Example answer: dual-ported 2-bank design gives lowest access time (0.875 ns).
- `#L1209-L1270` — Third Optimization: better replacement policies—Belady's MIN, LRU, NRU, 2-bit recently-referenced predictor, Jaleel et al. simulation results.
- `#L1271-L1280` — Fourth Optimization: multibanked L2 and L3 caches for lower power/latency and higher bandwidth; i9 and Arm examples.
- `#L1281-L1318` — Fifth Optimization: nonblocking caches—hit-under-miss, miss-under-miss, Farkas & Jouppi and Li et al. studies, effective miss penalty.
- `#L1319-L1338` — Factors determining outstanding-miss support plus Example problem on required outstanding references.
- `#L1339-L1378` — Figure 2.12: effectiveness of nonblocking cache with 1, 2, and 64 hits under miss.
- `#L1379-L1398` — Example answer: 9 references at peak bandwidth, 18 with 50% collision; CPI reduction data from Li et al.
- `#L1399-L1444` — Implementing a nonblocking cache: hit/miss arbitration, out-of-order miss returns, MSHRs, energy and deadlock issues.
- `#L1445-L1471` — Sixth Optimization: critical word first and early restart to reduce miss penalty; SPECint2006 reference counts.
- `#L1472-L1504` — Seventh Optimization: compiler optimizations—loop interchange with row-major 2D array example.
- `#L1505-L1572` — Blocking: temporal locality, submatrix blocking factor B, matrix multiply code, 2N³/B + N² words vs. 2N³ + N².
- `#L1573-L1606` — Figure 2.13: snapshot of array accesses x, y, z for unblocked matrix multiplication (N=6, i=1).
- `#L1607-L1638` — Figure 2.14: array access pattern with blocking factor B=3.
- `#L1639-L1690` — Eighth Optimization: hardware prefetching of instructions and data—stream buffers, Skylake-SP prefetchers (DCUI, DCUP, L2A, L2P), prefetch accuracy/power.
- `#L1691-L1807` — Figure 2.15: CPI and MPKI3 ratios with prefetching on/off on Skylake-SP across SPECCPU2017 benchmarks.
- `#L1808-L1837` — Ninth Optimization: compiler-controlled prefetching—register vs. cache prefetch, faulting vs. nonfaulting (nonbinding), software pipelining.
- `#L1838-L1894` — Prefetch Example 1: identifying cache misses (251 total), inserting prefetches 7 iterations ahead, resulting in 19 nonprefetched misses with 400 prefetch instructions.
- `#L1895-L1914` — Prefetch Example 2: cycle-time calculation showing the prefetched code is 6.2× faster.
- `#L1915-L1926` — Pointer prefetching: Luk & Mowry results on recursive data structures, 4%–31% improvement.
- `#L1927-L1945` — Tenth Optimization: multiple memory buses/channels and memory modules for bandwidth; combining SDRAM and HBM creates NUMA.
- `#L1946-L1972` — HBM as an LLC: tag storage problem (1 GiB L4 needs 96 MiB tags), Loh-Hill (L-H) scheme, alloy cache design.
- `#L1973-L2001` — Miss handling in HBM caches and Figure 2.16: speedup of L-H, SRAM-tags, alloy cache, and ideal LLC across SPECrate.
- `#L2002-L2017` — HBM deployment outlook and Memory Hierarchy Optimization Summary referencing Figure 2.17's impact/complexity matrix.
