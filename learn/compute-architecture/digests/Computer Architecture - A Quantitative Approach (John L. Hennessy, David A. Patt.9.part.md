---
source: sources/compute-architecture/20261221/course/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.9.part.txt
source_type: text
source_lines: 1064
part: 9
status: absorbed
absorbed_at: 2026-12-21
created: 2026-12-21
updated: 2026-12-21
---

# L1 overview

- 4.5 Detecting and Enhancing Loop-Level Parallelism — Defines loop-level parallelism via data dependences (loop-carried vs. intraloop), shows when a loop with a non-circular loop-carried dependence can still be transformed to run in parallel, and covers recurrence detection. Explains affine array-index dependence testing (a·i+b vs. c·i+d), the GCD test, dependence classification (true, output, antidependence) with renaming, and the limits of single-loop-nest affine analysis.
- 4.6 Cross-Cutting Issues — Energy and DLP ("slow and wide" vs. "fast and narrow"): halving clock and doubling lanes keeps performance while lowering voltage and energy; simpler control than out-of-order. Covers banked/HBM stacked DRAM (4096–5120 wires, 8–32 GB, per-bank queues), and TLB-miss problems with strided access.
- 4.7 Putting It All Together: Embedded Versus Server GPUs and Tesla Versus Core i7 — Characterizes the Intel Xe (EU: 7-way multithreaded, 8-wide FP/INT SIMD, 128 32-byte regs/thread) and NVIDIA H100 Hopper (132 SIMD processors, HBM3 5120-bit, 3330 GB/s, 80B transistors, 814 mm², 700 W). Re-examines Lee et al. (2010) Core i7-960 vs. GTX 280 across 14 throughput kernels using rooflines: GPU 4.4× bandwidth, 15.2× on GJK due to gather-scatter, losses on Hist (atomics) and Solv (consistency), plus the 2012 AlexNet/CUDA turning point and updated Skylake/Xeon vs. Pascal/Hopper rooflines.
- 4.8 Fallacies and Pitfalls — GPUs as coprocessors (PTX flexibility), vector start-up overhead (CYBER 205 break-even >100 length), peak vector performance without scalar balance (Livermore kernels, harmonic mean), memory bandwidth limits (DAXPY at 1.5 refs/FLOP), and "just add threads" failing when accesses lack locality.
- 4.9 Concluding Remarks — DLP's resurgence in mobile/energy efficiency; GPUs and CPUs converging; gather-scatter as the key missing SIMD feature; RISC-V choosing vector over SIMD; DNNs/CUDA tipping the balance to GPUs.
- 4.10 Historical Perspective and References — Points to online Section M.6 (ILLIAC IV, Cray-1, SIMD extensions, GPU history) plus a short reference list (Patterson & Waterman, "SIMD Instructions Considered Harmful").
- Case Study and Exercises by Jason D. Bakos — "GPU vs Vector Processor for Low-Arithmetic-Intensity Machine Learning Tasks": batch-norm + ReLU kernel in float16, 18 multi-part exercises mixing arithmetic intensity, PTX/RV64V code, SIMT divergence, warps to hide latency, rooflines, chimes/convoys, reductions (recurrence doubling, partial sums, shared-memory bank conflicts), FDTD kernel, and a Conway's Game of Life CUDA project.

# L2 detail

- `#L1-L19` — 4.5 Detecting and Enhancing Loop-Level Parallelism opening: scope of loop-level analysis for vector/SIMD, data dependences vs. name dependences, why source-level analysis is easier than machine-code-level.
- `#L20-L26` — Figures 4.27 and 4.28: conversion between chapter terms and NVIDIA/CUDA and AMD jargon; SIMT vs. SIMD explanation.
- `#L27-L76` — Loop-carried dependences: `x[i]=x[i]+s` example; S1/S2 example showing loop-carried vs. intraloop dependence and why one forces serial execution.
- `#L77-L126` — Loop with non-circular S2→S1 dependence transformed to be parallel (semantics of partial ordering, prologue/epilogue code); inexact dependence information and basic-block load elimination; recurrence definition (Y[i]=Y[i-1]+Y[i]).
- `#L127-L234` — "Finding Dependences": affine indices, the m≤j,k≤n and a·j+b=c·k+d conditions, GCD test example, NP-completeness/exact-test hierarchy, classifying true/output/antidependences and removing them by renaming; limits for pointers and interprocedural references.
- `#L235-L275` — "Eliminating Dependent Computations": dot-product recurrence, scalar expansion, reduction loop, 10-processor parallel reduction, associativity caveat for integer and floating-point arithmetic.
- `#L276-L296` — 4.6 Cross-Cutting Issues: "Energy and DLP: Slow and Wide Versus Fast and Narrow" — voltage/clock/energy trade-off, simpler DLP control, fewer fetches/decodes, turning off unused portions.
- `#L297-L318` — "Banked Memory and High Bandwidth Memory": HBM 1–4 stacked DRAM in-package, 4096–5120 data wires, 8–32 GB capacity; per-bank request queues trading latency for bandwidth.
- `#L319-L325` — "Strided Accesses and TLB Misses": up to one TLB miss per element for strided accesses; comparison to cache collisions.
- `#L326-L350` — 4.7 opening: Iris Xe EU architecture (7-way multithreaded, 128 32-byte registers/thread, 8-wide FP/INT unit + 2-wide extended math, 16×16-bit/8×32-bit FP per cycle, 96 EUs, 12 MB L3) and NVIDIA Hopper H100 (2.0 GHz, 132 SIMD processors, 5120-bit HBM3 at 2.62 GHz → 3330 GB/s, 80B transistors, 814 mm², 4 nm, 700 W); Figure 4.29.
- `#L351-L373` — "Comparison of a GPU and a MIMD With Multimedia SIMD": Lee et al. (2010) Core i7-960 vs. GTX 280 methodology and Figure 4.30 characteristics/ratios; Figure 4.32 kernel description reference and Figure 4.33 performance reference.
- `#L374-L491` — Figure 4.31 roofline model: Core i7 920 42.66 GFLOP/s DP, 85.33 SP, 16.4 GB/s; GTX 280 78 DP, 624 SP, 127 GB/s; arithmetic-intensity 0.5 and 4 examples; ridge points 0.6 vs. 2.6; what is needed to hit compute peaks.
- `#L492-L566` — Roofline interpretation and the 14-kernel comparison: kernel-by-kernel reasons (memory bandwidth: LBM, SAXPY 5.0–5.3×, SpMV 1.9×; compute: SGEMM 3.9×, Conv 2.8×, FFT 3.0×, MC 1.8×, Bilat 5.7×; cache blocking: RC 1.6×, Search 1.8×, Sort 0.8×; gather-scatter: GJK 15.2×); Figure 4.32 and 4.33.
- `#L567-L629` — Synchronization analysis (Hist atomics 28% runtime, 1.7×; Solv barriers/consistency), gather-scatter importance (6 of 14 kernels), "Comparison Update" with Xeon 8180 vs. P100, Figures 4.34–4.36, SGEMM/CUDA and AlexNet history; GPU 2–5× faster than newer CPU in the updated comparison.
- `#L630-L758` — 4.8 Fallacies and Pitfalls: coprocessor/PTX flexibility (memory-oriented to RISC-V-like register ISA), vector start-up overhead (TI ASC, CDC STAR-100, CYBER 205 DAXPY 158 cycles, crossover >100), scalar vs. vector balance (Livermore kernels, Figure 4.37, MIPS M/120-5 vs. Stardent-1500 harmonic means), memory bandwidth (DAXPY 1.5 refs/FLOP, Cray-1 blocking), and "just add CUDA threads" requiring locality.
- `#L759-L800` — 4.9 Concluding Remarks: DLP renaissance, CPU/GPU convergence, gather-scatter gap in SIMD extensions, vector vs. GPU debate, RISC-V vector choice, DNN/CUDA tipping point.
- `#L801-L812` — 4.10 Historical Perspective and References (pointer to Section M.6) plus the Case Study heading and its listed concepts.
- `#L813-L816` — Case study setup: batch normalization + ReLU kernel C code description and float16 assumption.
- `#L817-L865` — Exercises 4.1–4.7: arithmetic intensity, PTX loop body, warps to hide latency, branch divergence expected time, RV64V assembly with initial register setup, convoys/chimes; Figure 4.37 continued from prior section; `vfmax.vf` instruction note.
- `#L866-L907` — Exercises 4.8–4.10: complex vector multiply (arithmetic intensity, strip-mining RV64V, chimes/cycles, multiple memory pipelines); vector processor vs. hybrid scalar+GPU comparison (200 MB in/100 MB out, 30 vs. 150 GB/s, DMA 10 GB/s, 10 ms latency).
- `#L908-L1000` — Exercises 4.11–4.14: reduction techniques (scalar expansion, recurrence doubling, partial sums in RV64V, CUDA shared-memory reduction bank conflicts), FDTD Maxwell kernel arithmetic intensity/roofline, GPU throughput and improvement choices.
- `#L1001-L1061` — Exercises 4.15–4.18: loop dependence analysis (A[i]/B[2i+4], renaming, S1/S2 parallelization), factors reducing GPU utilization, hypothetical GPU peak FLOPs vs. memory bandwidth, Conway's Game of Life CUDA programming project with PTX/simulator questions.
- `#L1062-L1064` — References: Patterson & Waterman (2017), "SIMD Instructions Considered Harmful," Computer Architecture Today Blog.
