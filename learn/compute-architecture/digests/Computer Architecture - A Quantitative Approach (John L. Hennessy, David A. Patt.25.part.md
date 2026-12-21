---
source: sources/compute-architecture/20261221/supplement/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.25.part.txt
source_type: text
source_lines: 1633
part: 25
status: absorbed
absorbed_at: 2026-12-21
created: 2026-12-21
updated: 2026-12-21
---

# L1 overview

- Appendix G: Vector Processors in More Depth (Krste Asanovic) — Full appendix text with TOC, a comparison table of vector-register architectures (registers, functional units, load-store units, lanes), and detailed treatment of performance, memory, compiler, and modern vector supercomputer topics beyond the Chapter 4 introduction.
- G.2 Vector Performance in More Depth — Explains why the chime approximation misses vector start-up time, which comes from functional-unit pipeline depth. Presents the strip-mined running-time formula T_n = ceil(n/MVL) × (T_loop + T_start) + n × T_chime, with T_loop = 15 for VMIPS, pipeline depths of 6 (add) and 7 (multiply), and worked examples showing a 1.16× to 1.3× overhead over pure chime counts. Introduces pulsed instruction start-up, multi-lane machines, and dead time between vector instructions (Cray C90 example).
- G.3 Vector Memory Systems in More Depth — Shows how many banks a vector processor needs to sustain one word per clock (e.g., 6-cycle access with 8 banks), and distinguishes access latency from bank busy time for SRAM, pipelined SRAM, and DRAM. Explains bank conflicts for non-unit strides, coprime stride/bank counts, inter-instruction conflicts, and multistage switching networks connecting many pipelines to thousands of banks.
- G.4 Enhancing Vector Performance — Covers flexible chaining (allowing dependent instructions in one convoy, with 77 cycles vs 141 for the ADDV/MULV example), and sparse-matrix techniques: index vectors, CVI, indexed loads/stores, vector masks, and a cost comparison showing scatter-gather wins when fewer than one-quarter of elements are nonzero.
- G.5 Effectiveness of Compiler Vectorization — Argues that vectorization depends on both program structure (true data dependences) and compiler capability. Cites a 100-kernel handwritten FORTRAN test suite (Callahan, Dongarra, Levine 1988) showing large variation in complete, partial, and unvectorized loops across processors and compilers.
- G.6 Putting It All Together: Performance of Vector Processors — Defines R_N (peak MFLOPS for infinite vectors), N_1/2 (length reaching half peak), and N_v (length where vector beats scalar), and sustains the analysis on VMIPS DAXPY at 500 MHz. Works through 3-chime chaining (T_start = 49, R_N = 250 MFLOPS, sustained 202 MFLOPS at Linpack average length 66, N_1/2 = 13, N_v = 2) and shows how adding memory pipelines (3 chimes → 1) and overlapping convoys/tailgating raise peak to 1000 MFLOPS while Amdahl's law limits real gains (1.7× and 2.5×).
- G.7 A Modern Vector Supercomputer: The Cray X1 — Describes the 2002 Cray X1's unusual Multi-Streaming Processor: four two-lane Single-Streaming Processors ganged on a module, each with a dual-issue out-of-order scalar unit (400 MHz) and vector unit (800 MHz), 64-bit lanes, 32 vector registers, shared 2 MB Ecache, four MSPs per node with 128 Rambus DRAM channels (>200 GB/sec), and system scaling to 1024 nodes. Explains the Multi-Streaming model (ganging four SSPs as an 8-lane processor or splitting outer loops) and the 2004 Cray X1E upgrade (two SSPs per chip, 565/1130 MHz, 18 GFLOPS).
- G.8 Concluding Remarks — Reflects on the convergence of vector supercomputers and superscalar microprocessors by 2011: commodity DRAM main memory, vector caches, CMOS logic, and standard-cell ASIC design now dominate vector machines, while microprocessors absorb vector-like SIMD extensions. Main memory bandwidth remains the key distinction; predicts vector architectures may "win the architecture wars" if wide SIMD units adopt scatter-gather.
- G.9 Historical Perspective and References — Traces the lineage from CDC STAR/CYBER 205 memory-memory vectors, 1980s minisupercomputers (Convex, Alliant), ETA-10, IBM 3090/VF, Cray-3/-4, C90, J90, SV1 and MSP, and compiler research (Kuck, Banerjee, Padua & Wolfe), then surveys benchmarks (Linpack, Perfect Club, SPEC, NAS, HPC Challenge).
- Exercises and References — Fourteen exercises (G.1–G.14) applying VMIPS timing, chaining, memory pipelines, sparse scatter-gather, dependence analysis, recursive doubling, partial sums, and simulator/compiler extensions at 500 MHz with T_loop = 15, followed by the appendix's ~50-entry reference list.

# L2 detail

- `#L1-L32` — Appendix G TOC, title page, Seymour Cray epigraph, and G.1 Introduction (pointing to Chapter 4 and listing Figure G.1's architecture characteristics)
- `#L33-L78` — G.2 Vector Performance in More Depth: start-up time as main chime-model overhead, convoy timing example (4.65 vs 4 cycles), and Figure G.1 characteristics of vector-register architectures
- `#L79-L177` — Pipeline depth formula, strip-mining overhead, derivation of the T_n equation, T_loop = 15, and Figures G.2–G.4 (start-up penalties)
- `#L178-L259` — Worked example A = B × s on VMIPS: strip-mined VMIPS code, T_chime = 3, T_start = 31, T_200 = 784 cycles (3.9 per element)
- `#L260-L330` — Pipelined Instruction Start-Up and Multiple Lanes: overlapping instruction start-up, Cray C90 dead-time example (94.1% vs 66.6%), and Figures G.5–G.6
- `#L331-L396` — G.3 Vector Memory Systems in More Depth: bank count example (8 banks, 6-clock access), access latency vs bank busy time for SRAM/DRAM, bank conflicts and switching networks, Figure G.7
- `#L397-L439` — G.4 Enhancing Vector Performance: Chaining in More Depth; flexible chaining, chained vs unchained timings (77 vs 141 cycles), Figure G.8
- `#L440-L546` — Sparse Matrices in More Depth: sparse representations, ALA T-style software dependence checks, CVI instruction, vector masks, scatter-gather code, and the f < 1/4 break-even condition
- `#L547-L563` — G.5 Effectiveness of Compiler Vectorization: program-structure vs compiler-capability factors and the 100-kernel FORTRAN test suite motivation
- `#L564-L598` — G.6 introduction: execution time T_n vs MFLOPS R_n, length-related measures (R_N, N_1/2, N_v), and Figure G.9 compiler vectorization results
- `#L599-L657` — Measures of Vector Performance: DAXPY convoys on VMIPS, 333 MFLOPS chime-only estimate, improvement options, and Figure G.10 chained inner loop
- `#L658-L738` — The Peak Performance of VMIPS on DAXPY: T_start = 49, T_n ≈ 4n + 64, R_N = 250 MFLOPS at 500 MHz, 1.33× over peak estimate
- `#L739-L771` — Sustained Performance of VMIPS on Linpack: average vector length 66, T_66 = 326, R_66 = 202 MFLOPS, unvectorized-code Amdahl effect
- `#L772-L860` — Worked examples for N_1/2 = 13 (half-peak vector length) and N_v = 2 (vector beats scalar)
- `#L861-L971` — DAXPY Performance on an Enhanced VMIPS: three memory pipelines (326 → 194 cycles, 1.7×), convoy overlap/tailgating, peak 1000 MFLOPS, T_66 = 130 (2.5×)
- `#L972-L1001` — Summary of vector performance measures: theoretical peak from T_chime, R_N, R_n, N_1/2, N_v formulas
- `#L1002-L1094` — G.7 A Modern Vector Supercomputer: The Cray X1; MSP/SSP organization, clocks, ISA registers, Ecache, node memory and network, Figures G.11–G.12
- `#L1095-L1183` — Multi-Streaming Processors (ganging SSPs, outer-loop parallelization, SSPs as independent processors) and the 2004 Cray X1E upgrade
- `#L1184-L1233` — G.8 Concluding Remarks: vector vs superscalar convergence, DRAM main memory, vector caches, CMOS/ASIC economics, SIMD future
- `#L1234-L1311` — G.9 Historical Perspective: CDC STAR/CYBER 205, minisupercomputers, ETA-10, IBM 3090/VF, Cray lineage, SV1/MSP, and vectorizing compiler research
- `#L1312-L1328` — Historical benchmark studies and suites: Linpack, Perfect Club, SPEC, NAS parallel benchmarks, HPC Challenge
- `#L1329-L1394` — Exercises G.1–G.3: peak VMIPS MFLOPS, fixed-length sequence timing with/without chaining, and loop performance/N_1/2/N_v analysis
- `#L1395-L1456` — Exercises G.4–G.7: memory bank strides, loop fission, Cray-1 Linpack compiler improvement, and vector-mask vs scatter-gather
- `#L1457-L1559` — Exercises G.8–G.14: VMIPS-II peak vs sustained, 2D array dependences, loop-carried dependence, reduction/recursive doubling/partial sums, simulator and compiler projects, discussion
- `#L1560-L1633` — References: bibliography for Appendix G (Asanovic, Callahan/Dongarra/Levine, Cray X1 papers, benchmark suites, and historical vector-machine sources)
