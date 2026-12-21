---
source: sources/onur-computer-architecture/20261221/course/onur-comparch-fall2025-lecture4-memory-centric-computing-afterlecture.6.part.txt
source_type: text
source_lines: 563
part: 6
status: absorbed
absorbed_at: 2026-12-21
created: 2026-12-21
updated: 2026-12-21
---

# L1 overview

- Acknowledgments/newsletter slide, followed by backup slides beginning with concluding remarks on memory-centric computing.
- Self-Managing DRAM (SMD) lets the DRAM chip autonomously orchestrate in-DRAM maintenance (refresh, RowHammer protection, scrubbing) with a simple interface change (nack).
- SMD-based maintenance mechanisms include fixed-rate refresh, probabilistic RowHammer protection, variable-rate refresh, deterministic RowHammer protection, and periodic scrubbing.
- PAPI's key idea is online dynamic task scheduling in a heterogeneous PIM-enabled architecture that identifies kernel properties during LLM decoding.
- PAPI combines hybrid PIM units (FC-PIM with more FPUs for FC kernels; Attn-PIM with more capacity for attention/KV cache) and a runtime scheduler.
- PAPI evaluation on LLaMA-65B, GPT-3 66B, and GPT-3 175B reports speedup and energy-efficiency gains over AttAcc, GPU+HBM-PIM, and PIM-only baselines.
- The final slides state PAPI's conclusion and key contributions.

# L2 detail

- `#L1-L11` — Acknowledgments and SAFARI newsletter slide.
- `#L12-L43` — Backup slides: concluding remarks on principled, memory-centric system architectures.
- `#L44-L158` — Self-Managing DRAM: key idea, contribution (nack), SMD maintenance mechanisms, and talk reference.
- `#L159-L238` — PAPI LLM inference system: key idea, components, architecture, and talk outline.
- `#L239-L328` — PAPI hybrid PIM units (FC-PIM vs. Attn-PIM) and runtime scheduler (parallelism monitoring, arithmetic intensity predictor, kernel mapping).
- `#L329-L428` — PAPI evaluation methodology and performance analysis across LLMs, batch/parallelism settings, and baselines.
- `#L429-L563` — PAPI energy analysis, more-in-the-paper notes, conclusion, key findings/results, and paper reference.
