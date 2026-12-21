---
source: sources/onur-computer-architecture/20261221/course/onur-comparch-fall2025-lecture8-memorylatency-afterlecture.2.part.txt
source_type: text
source_lines: 1499
part: 2
status: absorbed
absorbed_at: 2026-12-21
created: 2026-12-21
updated: 2026-12-21
---

# L1 overview

- Tiered-Latency DRAM usage and migration: near segment as hardware-managed inclusive/exclusive cache, OS profile-based page mapping, or drop-in replacement; fast inter-segment migration across shared bitlines (~4 ns extra); tuning near-segment length trades cache capacity against latency; measured performance and power benefits.
- LISA (Low-Cost Inter-Linked Subarrays, HPCA 2016): exposes wide connectivity between subarrays via isolation transistors and a new Row Buffer Movement (RBM) command; enables RISC copying, VILLA hot-data caching, and Linked Precharge (LIP), with ~0.8% area overhead.
- CROW (Copy Row, ISCA 2019): in-DRAM row copying for CROW-cache, CROW-ref, and RowHammer protection, improving speed, energy, and reliability.
- CLR-DRAM (ISCA 2020): per-row dynamic capacity-latency reconfiguration by controlling cell-to-sense-amplifier connections in an open-bitline architecture.
- SALP (ISCA 2012): subarray-level parallelism by removing shared global decoder latches and selectively connecting local row buffers to a global row buffer, reducing bank conflicts at 0.15% area overhead.
- Fixed-latency mindset critique: real latency is heterogeneous across temperatures, chips, chip regions, voltage levels, and data; conservative worst-case timing margins waste latency; process variation and temperature dependence cause charge variation.
- Adaptive-Latency DRAM (HPCA 2015): reduce timing for the common case using temperature-dependent reliable timing parameter sets; DRAM characterization platforms (SoftMC, DRAM Bender); observations of faster sensing and shorter restore at low temperature.

# L2 detail

- `#L1-L151` — Leveraging TL-DRAM: four use cases (hardware-managed inclusive/exclusive cache, OS profile-based mapping, drop-in replacement), near-segment cache challenges, inter-segment row migration exploiting shared bitlines, and performance/power results showing gains with near-segment caching.
- `#L152-L197` — Single-core near-segment length sweep: tuning cell count trades cache capacity against access latency, plus the TL-DRAM paper citation.
- `#L198-L246` — LISA introduction: motivation that bulk data movement (memmove/memcpy, ~5% of cycles in Google datacenter) is inefficient, DRAM's low internal connectivity is the bottleneck, and the goal of wide inter-subarray connectivity.
- `#L247-L514` — LISA mechanism and applications: Row Buffer Movement (RBM) via charge sharing, RBM range/SPICE analysis and bandwidth estimates, Rapid Inter-Subarray Copying (RISC), Variable Latency DRAM (VILLA), Linked Precharge (LIP), results, and LISA paper details.
- `#L515-L652` — CROW (Copy Row DRAM): DRAM scaling challenges, conventional DRAM vs. CROW row-copy operation, use cases (CROW-cache, CROW-ref, RowHammer protection), key results (20% speedup, 22% DRAM energy reduction, small hardware overhead), and paper reference.
- `#L653-L834` — CLR-DRAM: motivation for dynamic capacity-latency trade-off, open-bitline baseline vs. mode-select transistor design, max-capacity and high-performance modes, latency reductions (tRCD, tRAS, tRP, tWR), system-level benefits, and paper reference.
- `#L835-L1022` — SALP: problem of bank conflicts, observations about subarrays and their local row buffers, reducing sharing of the global decoder (per-subarray latches) and global row buffer (designated bit latch), baseline vs. proposed bank organization, results (17% performance, 19% energy, 0.15% area overhead), and references.
- `#L1023-L1079` — Recap of the two causes of long latency and introduction to the fixed-latency mindset: latency is heterogeneous across temperatures/chips/regions/voltages/data; list of latency-exploitation works (AL-DRAM, FLY-DRAM, DIVA, Voltron, PUF, Solar DRAM, TRNG).
- `#L1080-L1325` — Why latency is high: manufacturing variation and conservative timing margins (worst-case temperature and device), DRAM charge storage and the sensing/restore/precharge steps, process variation (cell capacitance, contact resistance, transistor performance), temperature-dependent leakage, and the resulting timing parameters.
- `#L1326-L1499` — Adaptive-Latency DRAM: idea of optimizing timing for the common case, extra charge reducing sensing/restore/precharge latency, characterization infrastructure (SoftMC, DRAM Bender), experimental observations of faster sensing and reduced restore time, and AL-DRAM's online temperature-based timing selection.
