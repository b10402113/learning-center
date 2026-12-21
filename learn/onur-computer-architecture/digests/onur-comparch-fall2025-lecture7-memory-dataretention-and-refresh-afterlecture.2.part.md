---
source: sources/onur-computer-architecture/20261221/course/onur-comparch-fall2025-lecture7-memory-dataretention-and-refresh-afterlecture.2.part.txt
source_type: text
source_lines: 1688
part: 2
status: absorbed
absorbed_at: 2026-12-21
created: 2026-12-21
updated: 2026-12-21
---

# L1 overview

- HiRA refresh-access parallelization continued: hidden row activation overlaps a refresh of one row with activating another row in an electrically disconnected subarray of the same DRAM bank, saving about 51% of refresh time.
- HiRA works in 56 off-the-shelf SK Hynix DDR4 chips, supports concurrent coverage over 32% of rows in a bank, and HiRA-MC adds refresh-access and refresh-refresh parallelism with negligible area and no added memory latency.
- Simulation setup (Ramulator, 8-core, DDR4, SPEC2006 mixes) shows large preventive-refresh speedup (3.7x), periodic-refresh speedup (12.6%), and sensitivity to capacity, channels, ranks, and refresh thresholds.
- Refresh delay flexibility (REF postponement) and energy analysis: HiRA changes refresh timing, not the number of refreshes, and needs a power model for its operations.
- Data retention in flash memory: charge leakage causes retention errors (dominant flash error source), longer read latency for old data, and flash-specific error types (read, erase, program, retention), worsened by smaller threshold-voltage windows in MLC.
- Flash error characterization (Cai et al.) shows error rates grow exponentially with P/E cycles and retention errors dominate; solutions include correct-and-refresh with wear-dependent periods and in-place/remapping refresh.
- Backup slides repeat RowHammer and preventive refresh fundamentals, detail HiRA's ACT-PRE-ACT timing violation, second-row-activation behavior, and HiRA-MC concurrent refresh finder cases.
- Backup slides then duplicate the online profiling/AVATAR/REAPER material and end with REAPER's LPDDR4 characterization setup and study list.

# L2 detail

- `#L1-L59` — HiRA timing diagrams: refreshing RowA concurrently with activating RowB, and the time saved compared with sequential precharge/activate.
- `#L60-L116` — DRAM testing infrastructure (SoftMC on FPGA), HiRA results in 56 SK Hynix chips, and the three HiRA-MC functions.
- `#L117-L203` — Performance evaluation configuration (Ramulator, DDR4, SPEC2006), HiRA key results, hardware complexity, citation, and industry pointer.
- `#L204-L255` — Data retention in flash memory: limits of charge storage, SSD read-performance degradation for old files, and retention loss as a dominant error source.
- `#L256-L331` — NAND flash error types, experimental testing platform, and flash error analysis: retention errors dominate and increase with P/E cycles and retention time.
- `#L332-L456` — Flash retention solutions, Flash Correct-and-Refresh (ICCD'12), further flash retention papers, 3D NAND retention, PIEEE survey, and full lecture pointer.
- `#L457-L571` — HiRA backup slides: RowHammer vulnerability, preventive refresh, mitigation by refreshing neighbors, and HiRA's three challenges and solutions (ACT-PRE-ACT, disconnected subarrays).
- `#L572-L735` — HiRA operation diagrams, key results and 32% coverage, timing sweep t1/t2, second-row-activation RowHammer test, bank variation, HiRA-MC architecture and concurrent refresh finder.
- `#L736-L901` — HiRA-MC overview and case examples (refresh-access and refresh-refresh parallelism), CACTI area/latency table, and start of periodic refresh overhead estimation.
- `#L902-L987` — Latency reduction for two refreshes (78.25 ns to 38 ns), tested DRAM chips, HiRA-MC recap, HiRA for periodic refreshes and RowHammer thresholds.
- `#L988-L1168` — HiRA sensitivity to channels/ranks, workload memory-access histograms, and RowHammer mitigation across DRAM generations (garbled chart labels).
- `#L1169-L1274` — Refresh delay flexibility in DDRx (~70 us postponement), energy implications, and HiRA key results summary.
- `#L1275-L1348` — Backup section: profiling for DRAM retention failures, SIGMETRICS'14 mitigation study, and the online profiling system observations and flow.
- `#L1349-L1474` — Backup AVATAR slides: ECC-error-driven refresh upgrade, refresh savings, speedup vs capacity, and energy-delay product.
- `#L1475-L1632` — Backup PARBOR and MICRO'17 citations, REAPER title and slides: leaky cells, profiling goal, characterization of 368 LPDDR4 chips, tradeoff space, and reach profiling.
- `#L1633-L1688` — REAPER outline, experimental infrastructure details, and the list of LPDDR4 studies.
