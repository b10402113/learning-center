---
source: sources/onur-computer-architecture/20261221/course/2025-05-09-Digital Design and Computer Arch. - L19_ GPU Architectures (Spring 2025).txt
source_type: text
source_lines: 591
status: absorbed
absorbed_at: 2026-12-21
created: 2026-12-21
updated: 2026-12-21
---

# L1 overview

- Reviews SIMD array vs vector processors, memory banking/high-bandwidth memory, and stride/bank-conflict behavior including row-major matrix multiplication, relatively-prime stride/bank conditions, and randomized address-to-bank hashing.
- Shows how modern GPUs combine array processing (multiple lanes in space) with vector processing (pipelining over time) and partition register files per lane; walks an 8-lane, 32-element example sustaining 24 operations per cycle.
- Covers automatic vectorization, vectorizability and Amdahl's law serial bottleneck, then SIMD ISA extensions (MMX packed arithmetic, compare, multiply-add, image overlay example, evolution to AVX and AMX) plus Cerebras and FPGA SIMD accelerators.
- Distinguishes programming model from execution model: sequential, SIMD data-parallel, and multithreaded SPMD; explains why GPU hardware is SIMD/MIMD but programmed as SPMD with threads and thread IDs.
- Introduces SIMT and warps/wavefronts: hardware groups scalar threads at the same program counter into a warp executed across SIMD lanes, with per-warp PC and mask, fine-grain multithreading to hide memory latency, and no vector-length or vector-register exposure to the programmer.
- Describes GPU hierarchy (streaming processor as SIMD pipeline, streaming multiprocessor with warp schedulers and shared resources), kernel/block/thread launch model compared with CUDA code, and reasons GPU programming is easier than vector programming.
- Details SPMD semantics and synchronization at barriers with the character-histogram example, setting up thread divergence.

# L2 detail

- `#L1-L19` — Lecture 19 overview: last execution-paradigm lecture, recap of irregular vs regular paradigms, GPUs as the most successful SIMD case and MIMD+SIMD combination.
- `#L20-L65` — SIMD review: array vs vector processors, modern GPUs as both, memory banks and shared buses/pins, bank conflicts, high-bandwidth memory with many banks.
- `#L66-L119` — Stride and bank conflicts, relatively prime numbers, row-major/column-major matrix-multiply strides (stride 1 for A row, stride 10 for B column with 16 banks), transposition, mitigation options (more banks/ports, layout, address hashing) and Bob Rau's paper.
- `#L120-L150` — Combining array and vector processing in space and time, partition of vector registers across lanes, 32-element/8-lane machine issuing one vector instruction per cycle and sustaining 24 operations per cycle across load/multiply/add units.
- `#L151-L176` — Automatic vectorization: independent loop iterations, scalar load/add/store code, grouping iterations into vector operations, loop-carried dependence counterexample.
- `#L177-L220` — Simplicity and limits of SIMD: vectorizability of code and applications, scalar bottleneck, Cray's fast scalar unit, Amdahl's law formula and speedup ceiling examples (50%, 99%, 99.9%).
- `#L221-L279` — SIMD ISA extensions: packed arithmetic in 32-bit ALUs, MMX (eight 8-bit etc. elements in one register, no vector length, sequential programming), packed compare/multiply-add examples, blue-screen image overlay with masks and packed AND/OR, x86 evolution MMX→AVX-512→AMX.
- `#L280-L299` — SIMD in ML accelerators: Cerebras wafer-scale MIMD of tiles each with four-way SIMD PEs, FPGAs and Microsoft BrainWave "mega SIMD"; break announcement.
- `#L300-L315` — GPU introduction: interconnect/multi-GPU scaling skipped due to time, compute focus, HBM memory mentioned, SIMD pipeline programmed through threads rather than SIMD instructions.
- `#L316-L341` — Programming model versus execution model definitions; sequential model executing on pipelined, out-of-order (dynamic loop unrolling), superscalar, or VLIW hardware.
- `#L342-L365` — Data-parallel SIMD programming model and multithreaded SPMD model on independent iterations with partitioned registers; SPMD as single program multiple data versus general MIMD threading.
- `#L366-L398` — SIMT terminology; GPU SIMD formed dynamically from threads rather than exposed at ISA; each thread has own context/register set; warps (NVIDIA) / wavefronts (AMD) as groups of threads at the same PC.
- `#L399-L443` — SIMD vs SIMT execution model comparison (one sequential stream of vector instructions vs multiple scalar streams grouped into warps); advantages of independent threads, flexible dynamic grouping, and no vector length; warp naming origin.
- `#L444-L503` — Warp pool and shader-core pipeline: per-warp PC/mask, single fetch/decode, SIMD lane distribution, warp scheduling policies; fine-grain multithreading hides cache miss latency, huge register files for many warps, no branch prediction/out-of-order; analogy between vector lanes and warp thread IDs.
- `#L504-L536` — Memory access with thread IDs, data partitioning for bandwidth, kernel launch with blocks/threads, serial host code and Amdahl's law, dynamic warp formation Q&A, CUDA-like code similarity to scalar code.
- `#L537-L561` — Real GPU organization (streaming processor = SIMD pipeline, streaming multiprocessor with warp schedulers, register files, shared memory, caches); comparison of warp-based SIMD vs traditional SIMD (scalar ISA, no vector length, dynamic grouping, SPMD programming).
- `#L562-L591` — SPMD programming model and barrier synchronization illustrated by parallel character counting over a 1,000-page book; different threads take different control-flow paths, setting up next lecture on divergence.
