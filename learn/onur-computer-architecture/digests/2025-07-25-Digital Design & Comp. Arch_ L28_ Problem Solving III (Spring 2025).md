---
source: sources/onur-computer-architecture/20261221/course/2025-07-25-Digital Design & Comp. Arch_ L28_ Problem Solving III (Spring 2025).txt
source_type: text
source_lines: 721
status: absorbed
absorbed_at: 2026-12-21
created: 2026-12-21
updated: 2026-12-21
---

# L1 overview

- Analyzes branch correlation on a loop with three sequential `if` tests (multiple-of-2/3/6): identifies loop branch B1 as locally correlated, B4 as globally correlated with B2/B3, and computes the net delta of a 2-bit global-history pattern-history-table entry over 120 iterations.
- Programs a 3x3 systolic array of MAC processing elements: derives PE equations (P=M, Q=N, R=R+M*N) and schedules A/B matrix elements by cycle so the accumulators hold C = A×B.
- Explains GPU SIMD utilization across three problems: warps = ceil(iterations/warp-size), execution paths of if/else, divergence within warps, maximum/minimum utilization, array-value conditions for each, and why dynamic warp formation is not assumed.
- Works vector processor sizing and timing: minimum banks to avoid stalls (100 at stride 1, 101 at stride 2), computes vector length m from a cycle equation (m=1000), and re-derives timing with chaining enabled.
- Reverse-engineers three 4-block caches (direct-mapped, 2-way, fully associative, LRU) from a miss trace: identifies which blocks share sets, predicts miss sequences, and computes miss rates.
- Infers cache hierarchy parameters from latency-vs-address graphs: L1 size/latency/associativity, L2 presence, and DRAM latency for two processors.
- Evaluates prefetcher coverage/accuracy for stride, next-block, and run-ahead execution on regular and multiplicative array access patterns.
- Interprets microbenchmark latency traces to find L1/L2 block sizes, L1 capacity, associativity, and FIFO vs. LRU replacement, then solves a cache-design puzzle for block size, capacity, associativity, and replacement policy.

# L2 detail

- `#L1-L77` — Branch prediction exercise: local correlation for the for-loop branch B1 only, global correlation (B4 implies B2/B3), and expected PHY-table counter change over 120 iterations using values 1–6 and probabilities (result -1/6 per iteration, scaled to 120).
- `#L78-L145` — Systolic array matrix multiplication: PE equations P=M, Q=N, R=R+M×N, pass-through outputs, and cycle-by-cycle input alignment of A rows and B columns for a 3x3 array producing C.
- `#L146-L175` — GPU SIMD utilization part 1: warps = ceil(n/32), 24-ones/8-zeros array A giving utilization (32+8)/(32+32)=40/64, and conditions for 100% utilization (every 32 elements all divisible or all non-divisible by 3).
- `#L176-L235` — Vector processor: minimum banks (100 for stride 1, 101 for stride 2), latency expressions for loads/add/multiply/store, solving for vector length m=1000, and recalculating total cycles with chaining enabled.
- `#L236-L293` — GPU SIMD utilization part 2 (1025 iterations, warp size 32): 33 warps, max utilization 1025/1056, array-A condition per 32-thread group, minimum utilization with divergence in every warp, case a_i=i giving 1025/1472, and Q&A on dynamic warp formation assumptions.
- `#L294-L347` — GPU SIMD utilization part 3 (64-thread warps, 4096 threads, 64 warps): six instructions, utilization 134/320 implies only five instructions execute and two of every 64 B values are less-than; 100% condition by groups of 64; minimum utilization 132/384.
- `#L348-L511` — Cache trace reverse engineering for direct-mapped (D), 2-way (T), and fully associative (F) 128-byte/32-byte-block caches: derives set pairs (A,B), (H,D), (G,C), (E,F), simulates F/T miss sequences, and defines miss-rate computation.
- `#L512-L567` — Cache hierarchy inference from latency-vs-max-address plots: identifies L1 latency/size/associativity (20 ns/16 B/2-way for CPU1; 10 ns/32 B/direct-mapped for CPU2), absence or presence of L2, per-level latencies, and DRAM latency.
- `#L568-L591` — Prefetcher coverage and accuracy: stride prefetcher on strided application A (coverage 248/250, accuracy 248/249), zero on multiplicative application B, next-block prefetcher for A (249/250), and run-ahead execution suitability for B vs. A.
- `#L592-L645` — Microbenchmark cache analysis: code 1/code 2 with stride and size, timestamp latency array, identifies L1 32-byte blocks, L2 32-byte blocks and 128-byte capacity, L1 4 KB size, max associativity 32 from replacement of block 0, FIFO vs. LRU experiment, and interpretation of averaged-latency arrows for L1/L2 sizes.
- `#L646-L721` — Cache design puzzle: determines 64-byte block size from hit-rate sequences, tests associativity (1/2/4/8-way) using multiples of address ranges, resolves 4 KB vs. 8 KB capacity via LRU/FIFO eviction of 8K, and concludes 4-way LRU 8 KB cache with 64-byte blocks.
