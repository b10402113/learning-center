---
source: sources/compute-architecture/20261221/course/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.5.part.txt
source_type: text
source_lines: 1839
part: 5
status: absorbed
absorbed_at: 2026-12-21
created: 2026-12-21
updated: 2026-12-21
---

# L1 overview

- 2.4 Virtual Memory and Protection — Reviews page-based virtual memory and TLBs as the mechanism that isolates processes, then covers protection requirements (two privilege modes, non-writable processor state, mode-switch mechanisms, per-page PTE permissions). Introduces side-channel attacks on shared caches using a prime–probe example, plus mitigations (page-allocation randomization, timing obfuscation, cache flushing, LLC partitioning).
- 2.5 Cross-Cutting Issues: The Design of Memory Hierarchies — Five topics that interact with the memory system: autonomous instruction fetch units (block-based I-cache access, prefetching), special caches of translated microoperations, speculation and memory access (speculative exceptions, extra misses, side-channel leakage), cache coherency for multiprocessors and I/O (write-through/write-back, write buffers, noncacheable pages), and virtual machines with shadow page tables.
- 2.6 Putting It All Together: ARM Cortex-A53 and Intel Core i9 12900 — Detailed case study of two real memory hierarchies: the energy-efficient ARM Cortex-A53 (two-level TLB and cache, SPECInt2006 miss rates) and the Intel Core i9-12900 Alder Lake P-core (two-level TLB, three-level noninclusive cache, addressing steps, latency arithmetic, MPKI performance on SPECCPU2017).
- 2.7 Fallacies and Pitfalls — Fallacy that cache performance of one program predicts another; pitfalls of simulating too few instructions (warm-up, program phase behavior, input dependence shown with perl), failing to deliver high memory bandwidth, and pushing a memory technology without a clear speed or price advantage (XPoint vs. Flash).
- 2.8 Concluding Remarks: Looking Ahead — The memory wall history and why DRAM/SRAM scaling slowdowns, diminishing LLC returns, and streaming workloads (graphics, DNNs) revive it; Flash's role, prefetching, ILP/TLP for latency hiding, and the trade-offs of programmer-managed scratchpad memories.
- 2.9 Historical Perspectives and References — Points to online Appendix Section M.3 for the history of caches, virtual memory, and VMs; followed by Case Studies and Exercises by Balasubramonian, Jouppi, Muralimanohar, and Li: matrix-transpose cache optimization, a stride-based memory-system timing program, DDR rank/bank/row-buffer and power analysis, and exercises 2.18–2.39.

# L2 detail

- `#L1-L25` — 2.4 Virtual Memory and Protection: introduction to virtual memory's two functions (caching secondary storage, process separation) and the security/privacy motivation for architecture support.
- `#L26-L101` — Protection via Virtual Memory: processes and context switches, four architecture requirements for protection, page-table permission bits, TLB entries, TLB misses, and OS bugs as a vulnerability source.
- `#L102-L169` — Side-Channel Attacks on the Memory System: prime–probe attack on a shared cache with pseudocode, spy/victim/core-sharing conditions, and mitigations (randomize pages, obfuscate timing, flush caches, partition LLC); speculation/multithreading amplification.
- `#L170-L268` — 2.5 Cross-Cutting Issues: autonomous instruction fetch units, special instruction caches for microoperations, speculation and memory access, cached-data coherency for multiprocessors and I/O, and protection via virtual machines with shadow page tables.
- `#L269-L282` — 2.6 Putting It All Together: introduction comparing the ARM Cortex-A53 and Intel Core i9 12900, assuming familiarity with two-level virtually indexed caches and Appendix B's Opteron example.
- `#L283-L337` — The ARM Cortex-A53: IP core (hard vs. soft cores), ARMv8A, two-issue core, two-level TLB/cache organization, cache aliasing, address indexing (Figure 2.19 context), and SPECInt2006 miss-rate/penalty discussion (Figure 2.18, 2.20, 2.21).
- `#L338-L417` — The Intel Core i9: Alder Lake big.little P-core/E-core overview, x86-64, pipeline and clock rate, two memory channels, 48-bit virtual / 36-bit physical addressing, two-level TLB, three-level cache hierarchy and noninclusive L3, optional HBM L4.
- `#L418-L505` — Figure 2.20: ARM Cortex-A53 L1 data and global L2 miss rates across SPECInt2006 benchmarks (L1 0.5%–37.3%, median 2.4%; L2 global median 0.3%; MCF cache buster).
- `#L506-L593` — Figure 2.21: ARM Cortex-A53 average memory access penalty per data reference from L1 and L2, showing L2 misses contribute significantly despite lower miss rate.
- `#L594-L662` — Figure 2.22 and cache-hierarchy summary: i9 two-level TLB characteristics (entries, associativity, latency, hardware page-table walker) and Figure 2.23 three-level cache characteristics (capacities, 64-byte blocks, nonblocking, write-back, noninclusive L3, replacement schemes).
- `#L663-L842` — Figure 2.24: Intel i9 memory hierarchy diagram with numbered steps for instruction and data access (virtual/physical address split, TLB, L1/L2/L3, main memory; write handling via write buffer).
- `#L843-L932` — i9 memory access walkthrough: instruction TLB lookup and L2 TLB miss penalty (9 cycles), I-cache index/tag (24-bit tag, pipelined 4-cycle hit), L2 index/tag (15-cycle latency, 8 B/cycle), hashed L3 banks (50-cycle latency, 16 B/cycle), DRAM latency (~200-cycle total miss penalty), noninclusive fill behavior, merging write buffer, store path, prefetching.
- `#L933-L990` — Performance of the i9 memory system: demand vs. prefetch accesses, MPKI and MPKID1/MPKI2/MPKI3 definitions, instruction miss rates under 1%, Figure 2.25 SPECCPUINT2017 MPKI, and Figure 2.26 penalty-weighted MPKI interpretation.
- `#L991-L1052` — 2.7 Fallacies and Pitfalls (part 1): predicting one program's cache performance from another (Figure 2.27 gcc vs. lucas), pitfalls of short simulation traces, program phase variation, input dependence (Figure 2.28 perl), and not delivering high memory bandwidth (Figure 2.25/2.26 captions).
- `#L1053-L1130` — 2.7 Fallacies and Pitfalls (part 2): bandwidth behind caches (HBM), memory technologies that fit between existing ones (XPoint, CCD, bubble memory, Flash's success), and Figure 2.28 perl cumulative miss rates over the full run for five inputs.
- `#L1131-L1238` — 2.8 Concluding Remarks: Looking Ahead: Wulf–McKee memory-wall quote, history of the memory hierarchy, DRAM/SRAM scaling limits, four factors worsening the memory wall, Flash and phase-change memory, prefetching and ILP/TLP latency hiding, programmer-controlled scratchpads and HBM, end of Dennard scaling.
- `#L1239-L1245` — 2.9 Historical Perspectives and References (pointer to online Section M.3) and Case Studies and Exercises author credits.
- `#L1246-L1308` — Case Study 1: Optimizing Cache Performance via Advanced Techniques: concepts (nonblocking caches, compiler optimizations, prefetching), matrix transpose example and C loop, Exercises 2.1–2.3 (blocking, associativity, hardware vs. software prefetching, __builtin_prefetch).
- `#L1309-L1478` — Case Study 2: Putting It All Together: Highly Parallel Memory Systems: pointer-chasing C program (Figure 2.29) for measuring stride/cache-size latency, its derivation and usage, Figure 2.30 sample output, Exercises 2.4–2.7 (inferring L2/TLB/page/DRAM/multicore characteristics).
- `#L1479-L1601` — Case Study 3: Studying the Impact of Various Memory System Organizations: DDR3/DDR4 channels, DIMMs, ranks, banks, row buffers; Precharge/Activate/CAS command sequence and timings (tRP, tRCD, CL, 4-cycle transfer); Exercises 2.8–2.17 (row-buffer hit/miss latency, bank parallelism, Micron power calculator, open-page vs. close-page policies).
- `#L1602-L1839` — Exercises 2.18–2.39: CACTI/FT-CACTI cache access-time studies, banked vs. pipelined L1, critical-word-first, write buffers, filter/hierarchy depth, way allocation, PMD L2 energy, DDR ECC/chipkill, side channels, tag/data access schemes, Alloy Cache DRAM cache, cache replacement subpolicies, shared LLC interference, NUCA, LRU tracking, leakage power gating, memory bandwidth provisioning, channel placement, hibernation energy, aggressive prefetching; ends with the Chapter 3 table-of-contents page.
