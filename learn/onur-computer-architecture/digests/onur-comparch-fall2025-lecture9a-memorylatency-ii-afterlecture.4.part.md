---
source: sources/onur-computer-architecture/20261221/course/onur-comparch-fall2025-lecture9a-memorylatency-ii-afterlecture.4.part.txt
source_type: text
source_lines: 410
part: 4
status: absorbed
absorbed_at: 2026-12-21
created: 2026-12-21
updated: 2026-12-21
---

# L1 overview

- Completes CODIC application 2: cold boot attacks exploit DRAM data retention after power-off.
- CODIC self-destruction destroys all DRAM content during power-on using back-to-back CODIC commands issued inside DRAM.
- Evaluation setup uses real DDR3L/DDR3 chips (emulating CODIC-sig via 48h non-refresh) and Jaccard indices for intra/inter-response quality.
- CODIC-sig PUF shows near-1.0 intra-Jaccard, near-0 inter-Jaccard, and 1.8x faster evaluation than the best prior DRAM PUF (4.41ms with filter vs 7.95ms PreLatPUF with filter).
- Self-destruction is at least 2x faster than prior mechanisms, with ~0% runtime performance/power overhead and ~1.1% DRAM area overhead vs full memory encryption (~12–17% power overhead).

# L2 detail

- `#L1-L13` — Cold boot attack definition continued: attacker hot-swaps DRAM to another system; retention effect worsens at low temperature.
- `#L14-L33` — CODIC self-destruction observation and key idea (destroy all memory content at DRAM power-on).
- `#L34-L50` — How self-destruction works: in-DRAM circuit issues CODIC commands back-to-back to all rows, parallelized across banks with JEDEC timings and no runtime overhead.
- `#L51-L62` — Outline slide (background through conclusion).
- `#L63-L118` — Experimental setup (72 DDR3L + 64 DDR3 chips, SoftMC controller, emulation by 48h non-refresh) and metrics (Intra-/Inter-Jaccard targets).
- `#L119-L219` — Comparison points, Jaccard index results, PUF evaluation time (CODIC-sig 1.8x faster), additional paper findings, outline and self-destruction setup.
- `#L220-L313` — Self-destruction experimental setup, DRAM destruction time (2x/2.5x/552.7x faster), overhead comparison vs ChaCha-8/AES-128 encryption, secure deallocation note.
- `#L314-L366` — Outline and executive summary recapping CODIC substrate and security applications.
- `#L367-L410` — CODIC closing paper/talk-video/citation slide.
