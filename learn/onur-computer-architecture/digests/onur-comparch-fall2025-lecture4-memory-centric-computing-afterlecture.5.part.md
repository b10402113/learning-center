---
source: sources/onur-computer-architecture/20261221/course/onur-comparch-fall2025-lecture4-memory-centric-computing-afterlecture.5.part.txt
source_type: text
source_lines: 1997
part: 5
status: absorbed
absorbed_at: 2026-12-21
created: 2026-12-21
updated: 2026-12-21
---

# L1 overview

- SimplePIM finishes with performance evaluation showing comparable or better results than hand-optimized UPMEM code.
- A survey of PIM acceleration work covers GPU PIM, genomics, time series, graph mining, databases, ML inference, and security issues/side channels in PIM.
- FPGA-based near-memory acceleration (POWER9 + HBM FPGA) delivers large performance and energy gains.
- UPMEM is a real commercial processing-in-DRAM system (DIMMs with DPUs) and a 2,560-DPU system; characterization yields three key takeaways about compute-bound behavior, suitable workloads, and inter-DPU communication.
- PrIM benchmarks span multiple application domains, and real-PIM work extends to ML training, SpMV (SparseP), transcendental functions, sequence alignment, reinforcement learning, and GNNs.
- Industry PIM products include Samsung FIM/AxDIMM, SK Hynix AiM, Alibaba PIM, and CXL near-memory offerings.
- Concluding remarks emphasize memory as a combined computation and storage substrate and principled, data-centric architecture design.

# L2 detail

- `#L1-L30` — SimplePIM LoC results and performance evaluation summary.
- `#L31-L395` — Catalog of PIM acceleration papers (GPU, genomics, time series, graph, DB, ML, RAG) and PIM security issues.
- `#L396-L448` — Security papers, PIM in the real world, and PIM tutorials.
- `#L449-L552` — Tutorial listings and FPGA-based processing near memory (POWER9, HBM, CAPI2/OCAPI, results).
- `#L553-L675` — UPMEM processing-in-DRAM engine: DIMM modules, DPUs, and 2,560-DPU system.
- `#L676-L802` — Experimental analysis of UPMEM, SRC TECHCON presentation, and related work references.
- `#L803-L1407` — UPMEM characterization takeaways 1–3, PrIM benchmarks, summary, ML training, and ML training talk.
- `#L1408-L1572` — More real-PIM work: ML training papers, SpMV/SparseP, TransPimLib, and sequence alignment.
- `#L1573-L1713` — AIM summary, BIMSA, homomorphic operations, SwiftRL, PIM-Opt, and PyGim GNN library.
- `#L1714-L1955` — Industry PIM (Samsung FIM/AxDIMM, SK Hynix AiM, Alibaba, CXL) and concluding remarks on principled design.
- `#L1956-L1997` — Tutorials, SAFARI open-source tools, paper/artifact references, funding acknowledgments, and thank-you slide.
