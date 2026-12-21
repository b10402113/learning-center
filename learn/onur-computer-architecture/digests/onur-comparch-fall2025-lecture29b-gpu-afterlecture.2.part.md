---
source: sources/onur-computer-architecture/20261221/course/onur-comparch-fall2025-lecture29b-gpu-afterlecture.2.part.txt
source_type: text
source_lines: 1086
part: 2
status: absorbed
absorbed_at: 2026-12-21
created: 2026-12-21
updated: 2026-12-21
---

# L1 overview

- Explains that GPUs are SIMD engines underneath but are programmed with threads, contrasting programming models with hardware execution models.
- Compares three programming models for a data-parallel loop: sequential SISD, data-parallel SIMD, and multithreaded SPMD.
- Introduces SIMT, warps, dynamic thread-to-warp grouping, SIMD vs SIMT execution models, and the two major SIMT advantages.
- Describes warp-level fine-grained multithreading for latency hiding, warp scheduling, and warp instruction-level parallelism.
- Compares vector and GPU SIMD unit structures (per-thread registers per lane) and frames SIMT memory access bandwidth requirements.

# L2 detail

- `#L1-L27` — Continuation of Cerebras WSE MIMD-with-SIMD tile slide and link.
- `#L28-L52` — GPUs are SIMD engines underneath; programming model vs hardware execution model.
- `#L53-L81` — Detailed distinction between programming model and execution model.
- `#L82-L159` — Data-parallel loop example and programming model 1: sequential SISD.
- `#L160-L265` — Programming model 2: data-parallel SIMD with vectorized code.
- `#L266-L325` — Programming model 3: multithreaded SPMD/SPMD-on-SIMT.
- `#L326-L423` — GPU as SIMD/SIMT machine, warps formed dynamically, SPMD on a SIMT machine.
- `#L424-L505` — SIMD vs SIMT execution model and two major SIMT advantages.
- `#L506-L543` — Fine-grained multithreading of warps.
- `#L544-L744` — Fine-grained multithreading recap, warps and warp-level FGMT, high-level GPU view, and latency hiding.
- `#L745-L824` — High-level GPU view and latency hiding via warp-level fine-grained multithreading.
- `#L825-L1023` — Warp execution, warp ILP, vector unit structure, and GPU SIMD execution unit structure.
- `#L1024-L1086` — Warp instruction-level parallelism and SIMT memory access loads/stores introduction.
