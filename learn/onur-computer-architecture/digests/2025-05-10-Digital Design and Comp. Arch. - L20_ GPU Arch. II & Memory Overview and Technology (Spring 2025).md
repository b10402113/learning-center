---
source: sources/onur-computer-architecture/20261221/course/2025-05-10-Digital Design and Comp. Arch. - L20_ GPU Arch. II & Memory Overview and Technology (Spring 2025).txt
source_type: text
source_lines: 599
status: absorbed
absorbed_at: 2026-12-21
created: 2026-12-21
updated: 2026-12-21
---

# L1 overview

- Finishes GPU architecture: origin from graphics to general-purpose GPUs, SPMD programming vs SIMD hardware, and why decoding each instruction once gives GPUs an edge over MIMD multiprocessors.
- Explains branch divergence via masks and warp splitting/merging, SIMD utilization (active lanes / total lanes), dynamic warp formation across warps at the same PC with lane-conflict constraints, and how merging threads reduces divergence.
- Covers latency-hiding by staggering warp groups (biased/progressive scheduling to avoid all warps hitting memory stalls together), large-warp regrouping, and GPU exam-style utilization questions.
- Surveys real GPU evolution (GTX 285 to V100 to H100): growing stream processors/cores, tensor cores for 4x4 matrix multiply-accumulate, SIMD vs systolic TPU contrast, sparse tensor cores with compressed indices, and lower-precision (FP8) formats.
- Motivates the memory half of the course: memory dominates chip area, performance (Alpha "It's the memory, stupid", Google data: only 10–20% of time retiring instructions), energy (DRAM access ~100–800x arithmetic; storage ~64,000x a 32-bit add), reliability (density-dependent errors, Rowhammer), cost, and carbon.
- Introduces virtual memory as a programmer/microarchitect compromise and the ideal-memory requirements (zero latency, infinite capacity/bandwidth, zero cost/energy) that force a hierarchy.
- Compares memory technologies: flip-flops, SRAM (6T cross-coupled inverter, differential sensing), DRAM (1T1C capacitor, destructive read/refresh, dense/cheap), flash/disk/tape non-volatile.
- Shows generic memory array organization (decoder, word lines, bit lines, read logic), segmentation/banking to build large fast memories, and previews the DRAM hierarchy (channel, DIMM, rank, chips, banks, rows/columns, mats) and HBM stacking.

# L2 detail

- `#L1-L31` — Course plan (finish GPUs, then memory); GPU history from graphics libraries to general-purpose use; SPMD vs SIMD recap, SPMD on MIMD vs GPU, scalar ISA under SIMT, fine-grain multithreading introduction.
- `#L32-L67` — Control-flow divergence: threads at same PC follow different paths; GPU splits warp into two masked warps, executes each path with active masks, merges at reconvergence; 50% utilization example; equivalence to vector masked execution.
- `#L68-L102` — Dynamic warp formation: combining active threads from different warps at the same PC; SIMD utilization definition; waiting warp pool; lane-overlap constraint preventing merging threads in occupied lanes; utilization improvement examples.
- `#L103-L158` — Animation of baseline vs dynamic warp formation on simple and nested control flow (blocks A–G), masks per warp, merging B/C/D/E/F warps and hardware cost; cannot move threads across lanes; sample exam question on warp count and SIMD utilization.
- `#L159-L183` — Long-latency stall problem when all warps hit the same load simultaneously; proposed grouping of warps into staggered groups so some advance earlier (20–30%+ gains); large-warp example combining active threads from smaller warps.
- `#L184-L220` — Real GPU examples: GTX 285 (30 cores, 8 SIMD units each, 32-thread warps, up to 32 warps/1024 contexts), V100 (80 cores, 64 SIMD units, larger caches), tensor cores as specialized SIMD matrix multiply-accumulate with intra-warp register sharing, contrast with Google systolic TPU.
- `#L221-L273` — Newer GPUs: sparse tensor cores and compressed/zero-eliminated matrix format, graph sparsity analogy, H100 144 cores, FP8 and smaller data types for energy/performance, high-bandwidth memory, wrap-up on SIMD vs systolic vs GPU trade-offs and course pointers; break.
- `#L274-L321` — Memory chapter begins: extra-credit Amdahl review, course readings, paradigms recap; memory prevalence in chips (caches, register files, controllers), Pentium 4 on-chip cache vs modern chips with stacked memory, I/O pins/signaling cost, GPU on-chip memory, memory limits encountered throughout earlier lectures.
- `#L322-L398` — Data-intensive applications (ML/LLMs, genomics, graphs) and memory growth; Dick Sites' Alpha "It's the memory, stupid" (4 IPC vs 1 instr/5 cycles, 5% performance); Google 2015 data (10–20% retiring); energy numbers (20 pJ add, DRAM 16 nJ, SRAM 50 pJ, 32-bit add 6400x vs DRAM, storage 64,000x), mobile app energy, >90% memory energy; reliability/Rowhammer and FPGA test infrastructure; cost and carbon/capacity footprint.
- `#L399-L457` — Programmer's memory view and virtual memory abstraction (system-managed, indirection, productivity vs control and complexity); ideal memory (zero latency, infinite capacity/bandwidth, zero cost/energy) vs decoder/capacity trade-off; hierarchy/self-similar arrays; technology spectrum flip-flop vs SRAM vs DRAM (1T1C capacitor, refresh) vs flash/magnetic non-volatile, speed/density/cost table.
- `#L458-L498` — Generic memory array organization: n-bit address → m-bit data, 2^n rows by m columns, address decoder, word lines, bit lines, read/mux circuits; 1024x32 example; abstraction independent of cell technology.
- `#L499-L532` — Cell operation: access transistor as switch controlled by word line; DRAM capacitor shares charge with precharged bit line, sense amplifier detects small disturbance; density and noise/Rowhammer; SRAM cross-coupled inverter with bit and negated bit lines, two access transistors, differential sensing, write controllers for SRAM/DRAM.
- `#L533-L561` — Building large memories via segmentation/banking/interleaving: latency and parallel-access benefits, data-to-bank mapping, bank conflicts, hierarchy levels (controller, channel, DIMM, rank, chip, bank) and smaller mats.
- `#L562-L599` — High-bandwidth memory logic-on-memory stacking preview; detailed DRAM hierarchy: channel with DIMMs, 2 ranks sharing address/command buses with rank-select bits, rank of 8 chips each contributing 8 bits for 64-bit word (pin constraint), chip with 8 banks, bank as 32,000-row x 2KB column matrix with row buffer and byte mux; next step smaller subarrays.
