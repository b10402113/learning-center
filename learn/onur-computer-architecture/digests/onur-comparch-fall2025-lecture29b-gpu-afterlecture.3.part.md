---
source: sources/onur-computer-architecture/20261221/course/onur-comparch-fall2025-lecture29b-gpu-afterlecture.3.part.txt
source_type: text
source_lines: 1859
part: 3
status: absorbed
absorbed_at: 2026-12-21
created: 2026-12-21
updated: 2026-12-21
---

# L1 overview

- Continues SIMT memory access and shows how GPU programs hide warps while exposing kernels/blocks; covers CUDA sample code and the host/device split.
- Maps GPU blocks to warps and the Streaming Multiprocessor structure (SPs, warp schedulers, register file, shared memory).
- Contrasts warp-based SIMD with traditional SIMD, explains the SPMD programming model, and compares SIMD vs SIMT.
- Explains branch divergence, SIMD utilization, and dynamic warp formation/merging; then large warps and two-level warp scheduling to address divergence and long-latency stalls.
- Surveys NVIDIA GPU evolution and microarchitecture (GTX 285, V100 Tensor cores, A100, H100) and the Edge TPU baseline accelerator.
- Clarifies GPU terminology (warp/wavefront, streaming processor, SIMD functional unit, GPU core).
- Closes with backup slides on fine-grained multithreading.

# L2 detail

- `#L1-L96` — SIMT memory access continuation and warp memory bandwidth requirement.
- `#L97-L173` — Warps not exposed to programmers, CUDA sample code, GPU programming lecture, and heterogeneous systems courses.
- `#L174-L328` — From blocks to warps: Streaming Multiprocessor diagram, SPs, warp scheduler, and shared memory/L1.
- `#L329-L362` — Warp-based SIMD vs traditional SIMD.
- `#L363-L395` — SPMD programming model.
- `#L396-L424` — SIMD vs SIMT execution model and SIMT advantages recap.
- `#L425-L454` — Threads taking different control-flow paths in warp-based SIMD.
- `#L455-L506` — Control-flow problem: branch divergence and SIMD utilization.
- `#L507-L646` — Dynamic warp formation/merging idea, example, and MICRO 2007 reference.
- `#L647-L691` — Hardware constraints on warp grouping and GPU analysis links.
- `#L692-L783` — Large warps and two-level warp scheduling: divergence and latency underutilization, two-level round-robin.
- `#L784-L853` — Large warp microarchitecture example and paper reference.
- `#L854-L869` — Large warps paper details and transition to example GPUs.
- `#L870-L1006` — NVIDIA GeForce GTX 285: cores, SIMD functional units, warps, thread contexts, and GPU evolution plot.
- `#L1007-L1095` — Evolution of NVIDIA GPUs and NVIDIA V100 architecture with Tensor cores.
- `#L1096-L1227` — Tensor Core microarchitecture (Volta) and its warp-shared registers.
- `#L1228-L1277` — Edge TPU baseline accelerator and research lecture link.
- `#L1278-L1328` — Lecture 18b systolic link, NVIDIA A100 specs, block diagram, core, and evolution chart.
- `#L1329-L1403` — Updated NVIDIA GPU evolution, H100 block diagram and core specs.
- `#L1404-L1518` — Food-for-thought comparisons (GPUs vs systolic), courses, seminar, and research opportunities.
- `#L1519-L1584` — Closing title and clarification of GPU terms (warp/wavefront, SP, SIMD unit, core).
- `#L1585-L1859` — Fine-grained multithreading recap, pipeline examples, Niagara, advantages/disadvantages, and lecture links.
