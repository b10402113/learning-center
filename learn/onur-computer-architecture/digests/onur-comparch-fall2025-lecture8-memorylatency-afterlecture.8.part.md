---
source: sources/onur-computer-architecture/20261221/course/onur-comparch-fall2025-lecture8-memorylatency-afterlecture.8.part.txt
source_type: text
source_lines: 201
part: 8
status: absorbed
absorbed_at: 2026-12-21
created: 2026-12-21
updated: 2026-12-21
---

# L1 overview

- Continues the VAMPIRE power observations: idle and read current vary systematically by bank and row address, and newer DRAM modules deliver smaller generational power savings than their datasheets indicate.
- Summarizes the four new DRAM power findings: real modules consume less than vendor IDD values state, power depends on data values, structural bank/row variation affects power, and generational savings are overstated.
- Presents VAMPIRE (Variation-Aware model of Memory Power Informed by Real Experiments): inputs are a DRAM command trace with timing and written data, and it models data-dependent read/write, idle/activate/precharge, and structural-variation-aware power per vendor.
- Reports VAMPIRE's validation accuracy of 6.8% mean absolute percentage error versus much higher errors for DRAMPower and the Micron model, and lists new studies it enables (variation-aware physical page allocation, smarter power-down scheduling, data-dependency-aware cache line encoding with 12.2% energy reduction).
- Closes with the SIGMETRICS 2018 citation for the DRAM power characterization paper.

# L2 detail

- `#L1-L45` — Structural variation in DRAM power across banks and rows, with read current varying by row address and idle current varying across banks for all vendors.
- `#L46-L58` — Fourth observation: generational power savings are smaller than expected for IDD0 activate-precharge and IDD4W write, with similar trends for idle and read currents; actual savings much lower than datasheets indicate.
- `#L59-L70` — Summary of the four new observations on DRAM power consumption.
- `#L71-L103` — VAMPIRE variation-aware DRAM power model: inputs from a memory-system simulator (command trace, timing, written data), modeling components (read/write data-dependent, idle/activate/precharge, structural variation aware), per-vendor output and optional ranges, open-source release.
- `#L104-L144` — VAMPIRE accuracy validation: mean absolute percentage error 6.8% across vendors versus 32.4% and 160.6% for prior models, much more accurate for all vendors.
- `#L145-L182` — New studies enabled by VAMPIRE: variation-aware physical page allocation, smarter DRAM power-down scheduling, and data-dependency-aware cache line encodings; evaluation with 23 SPEC 2006 applications via Pin and Ramulator, showing 12.2% DRAM energy reduction.
- `#L183-L201` — SIGMETRICS 2018 citation and links for "What Your DRAM Power Models Are Not Telling You".
