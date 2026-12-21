---
source: sources/onur-computer-architecture/20261221/course/onur-comparch-fall2025-lecture5-memory-centric-computing-ii-afterlecture.4.part.txt
source_type: text
source_lines: 1418
part: 4
status: absorbed
absorbed_at: 2026-12-21
created: 2026-12-21
updated: 2026-12-21
---

# L1 overview

- Reports FPGA near-HBM performance/energy results and introduces the UPMEM processing-in-DRAM engine (DIMMs with many DPUs, up to 2,560 DPUs) and its architecture.
- Summarizes experimental characterization of UPMEM: the PIM architecture is fundamentally compute-bound, best for memory-bound workloads with simple/no arithmetic and minimal inter-DPU communication.
- Lists the open-source PrIM benchmark suite (vector add, SpMV, BFS, histogram, etc.) and presents real-PIM systems work: ML training frameworks, SparseP for SpMV, TransPimLib for transcendental functions, sequence alignment (AIM, BIMSA), homomorphic operations, SwiftRL, PIM-Opt, and PyGim for GNNs.
- Surveys commercial PIM deployments (Samsung Function-in-Memory DRAM and AxDIMM, SK Hynix AiM, Alibaba PIM recommendation, CXL near-memory devices).
- Concludes the lecture: memory as a combined computation and storage substrate, principled design over precedent, and a blueprint for data-centric architectures, with references, tutorials and funding.

# L2 detail

- `#L1-L22` — Near-HBM FPGA-based accelerator (IBM POWER9, CAPI2/OCAPI, DDR4/HBM) and 5–27x performance / 12–133x energy results.
- `#L23-L57` — UPMEM processing-in-DRAM engine introduction: R-DIMM modules with DPUs, capacities and clock variants.
- `#L58-L235` — 2,560-DPU PIM system topology: host CPUs, ranks, channels and PIM chips.
- `#L236-L273` — Videos and papers on the UPMEM PIM system and benchmarking/experimental characterization.
- `#L274-L530` — Key takeaway 1: arithmetic throughput and operational-intensity saturation showing UPMEM is compute-bound; most suitable workloads are memory-bound.
- `#L531-L612` — Key takeaway 2: most PIM-suitable workloads use no or simple arithmetic (bitwise, integer add/sub).
- `#L613-L693` — Key takeaway 3: most PIM-suitable workloads require little or no inter-DPU communication; speedup over CPU/GPU graphs.
- `#L694-L720` — UPMEM PIM system summary and citation.
- `#L721-L810` — PrIM benchmark suite application domains and benchmarks.
- `#L811-L836` — PrIM benchmarks open-source pointers.
- `#L837-L882` — ML training on a real PIM system: data representation, LUTs, layout optimizations, speedups; ISPASS paper.
- `#L883-L948` — SpMV on real PIM: SparseP library of 25 kernels, analysis across 26 matrices and design recommendations.
- `#L949-L968` — TransPimLib: efficient transcendental functions for PIM.
- `#L969-L1022` — Sequence alignment on real PIM: AIM framework, supported algorithms and 1.8X-28X speedup; BIMSA follow-up.
- `#L1023-L1074` — Homomorphic operations on real PIM, SwiftRL reinforcement learning, and PIM-Opt ML training announcement.
- `#L1075-L1109` — PIM-Opt (PACT 2024) and PyGim graph neural network library on real PIM (SIGMETRICS 2025).
- `#L1110-L1174` — Commercial PIM: Samsung Function-in-Memory DRAM, AxDIMM, SK Hynix Accelerator-in-Memory, Alibaba PIM recommendation, CXL near-memory.
- `#L1175-L1302` — Concluding remarks: challenge of data-centric architectures, principle vs precedent, and summarizing major processing-in-DRAM advances.
- `#L1303-L1418` — Principled design examples, data-centric/driven/aware blueprint, stack revisit, PIM tutorials, references, funding and thank-you.
