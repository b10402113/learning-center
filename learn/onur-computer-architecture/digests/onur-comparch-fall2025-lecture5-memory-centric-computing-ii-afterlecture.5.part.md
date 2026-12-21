---
source: sources/onur-computer-architecture/20261221/course/onur-comparch-fall2025-lecture5-memory-centric-computing-ii-afterlecture.5.part.txt
source_type: text
source_lines: 564
part: 5
status: absorbed
absorbed_at: 2026-12-21
created: 2026-12-21
updated: 2026-12-21
---

# L1 overview

- Backup slides: acknowledgments, newsletter pointer and concluding remarks on principled memory-centric system architectures.
- Presents Self-Managing DRAM (MICRO 2024): the DRAM chip autonomously handles refresh, RowHammer protection and scrubbing via a single nack interface change, with fixed/probabilistic/variable-rate/deterministic mechanisms.
- Details PAPI's hybrid near-memory LLM inference system (ASPLOS 2025): FC-PIM vs Attn-PIM devices, dynamic runtime scheduling based on RLP/TLP and arithmetic intensity, and simulation evaluation on LLaMA-65B and GPT-3.
- Reports PAPI results: 1.8x/1.9x/11.1x speedup and 3.4x/3.4x/1.2x energy efficiency over AttAcc, GPU+HBM-PIM and PIM-only, plus conclusions.

# L2 detail

- `#L1-L11` — Acknowledgments, SAFARI tagline and newsletter slide.
- `#L12-L43` — Backup slides start: concluding remarks on memory-centric systems, enabling in-memory computation, and future research across the stack.
- `#L44-L142` — Self-Managing DRAM (MICRO 2024): autonomous in-DRAM maintenance, nack interface mechanism, and SMD-FR/PRP/VR/DRP/MS maintenance variants.
- `#L143-L159` — Self-Managing DRAM citation and source code.
- `#L160-L334` — PAPI LLM inference system: key idea (online dynamic scheduling), hybrid PIM unit components (FC-PIM with more FPUs, Attn-PIM with more capacity), runtime scheduler, evaluation methodology and performance/energy results.
- `#L335-L495` — PAPI evaluation details: baselines, three LLMs, datasets, performance (1.8X, 1.9X, 11.1X) and energy efficiency (3.4X, 3.4X, 1.2X) analyses.
- `#L496-L546` — More-in-the-paper notes and conclusion: LLM kernels' varying demands across RLP/TLP and hybrid scheduling contribution.
- `#L547-L564` — PAPI paper citation and end of source.
