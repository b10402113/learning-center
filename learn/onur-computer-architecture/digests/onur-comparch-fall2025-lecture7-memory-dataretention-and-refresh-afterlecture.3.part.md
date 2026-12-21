---
source: sources/onur-computer-architecture/20261221/course/onur-comparch-fall2025-lecture7-memory-dataretention-and-refresh-afterlecture.3.part.txt
source_type: text
source_lines: 1865
part: 3
status: absorbed
absorbed_at: 2026-12-21
created: 2026-12-21
updated: 2026-12-21
---

# L1 overview

- REAPER findings continued: new failing cells appear over time due to VRT, so ECC and online profiling are needed; single-cell failure probability rises with refresh interval and temperature, creating a profiling tradeoff between easy-to-find cells, hard-to-find cells, and false positives.
- Reach profiling profiles at a longer refresh interval and/or higher temperature so weak cells fail earlier, then trades off runtime, coverage, and false positives; REAPER is 2.5x faster at 99% coverage/50% FP and enables 16.3% performance and 36.4% DRAM power improvements.
- The lecture then replays the ISCA'13 experimental study (Liu et al.) in depth: DDR3 testing methodology, temperature dependence (46.5% retention-time reduction per 10°C worst case), retention-time distributions, and the definition of failure populations and data-pattern coverage.
- Data Pattern Dependence is severe: fixed patterns like all-0s/1s have low coverage (~30%), no tested pattern reaches 100%, coverage varies by vendor and worsens with technology scaling, and opaque address mapping plus internal remapping prevents the controller from constructing worst-case patterns.
- Variable Retention Time is common among weak cells, can change retention time by more than 4x without a clear bound, and state residence times can be ~1 day, making minimum-retention-time profiling very slow.
- The study concludes that accurate retention profiling must handle both DPD and VRT; suggested directions include manufacturer support, random patterns plus ECC, and online ECC-assisted profiling.
- Backup and seminar slides cover the SoftMC/DRAM Bender infrastructure, TRR-protected DDR4 testing, and summary slides restating that DPD and VRT are the key obstacles to retention profiling.
- Backup details also explain the Walk data pattern, DRAM activation/organization diagrams, and the view of VRT as a random process with exponentially distributed state times.

# L2 detail

- `#L1-L31` — Long-term continuous profiling: new failing cells keep appearing over time due to VRT, so ECC and online profiling are necessary.
- `#L32-L117` — Single-cell failure probability cartoon and real measurements: idealized step function vs distributed actual cell failure probability across refresh intervals.
- `#L118-L221` — Real single-cell failure probability continued: trial results (9/16 failures) and marking the operating point on the curve.
- `#L222-L426` — Single-cell failure probability analysis: hard-to-find cells, profiling at higher temperature/interval making cells easy to find, false positives, and the key observation about longer refresh/higher temperature.
- `#L427-L522` — REAPER outline, reach profiling key idea and pros/cons, implementation questions, and the three profiling metrics (runtime, coverage, false positives).
- `#L523-L617` — Evaluation methodology (Ramulator, DRAMPower, LPDDR4-3200), end-to-end performance, other analyses, and REAPER summary.
- `#L618-L692` — REAPER citation recap and in-DRAM ECC citations: DSN'19, BEER (MICRO'20), and HARP (MICRO'21).
- `#L693-L744` — Seminar in Computer Architecture Lecture 5b title, ISCA'13 paper citation, paper title/authors, and talk agenda.
- `#L745-L909` — DRAM cell and refresh background, refresh performance/energy overhead, previous work on reducing refreshes, RAIDR example, motivation, and the two profiling challenges.
- `#L910-L1021` — Data Pattern Dependence and Variable Retention Time challenge slides, goal of the study, and talk agenda.
- `#L1022-L1138` — DRAM testing platform/method (248 chips, five vendors), experiment design and structure, experiment parameters, and tested data patterns.
- `#L1139-L1261` — Temperature stability, dependence of retention time on temperature (46.5% per 10°C worst case), retention-time distribution, and agenda.
- `#L1262-L1401` — Terminology (failure population, coverage), tested patterns, coverage per chip family, DPD observations I and II, and effect of technology scaling.
- `#L1402-L1490` — DPD implications and suggestions, agenda, VRT mechanism, and example VRT cell.
- `#L1491-L1608` — VRT questions and test methodology, VRT across chip families, observations, time between state changes, and time spent in high retention state.
- `#L1609-L1656` — VRT implications on profiling mechanisms and talk agenda.
- `#L1657-L1750` — Summary and conclusions, paper title/authors, more on DRAM refresh, SoftMC, TRR-protected DDR4 analysis, updated testing infrastructure, and DRAM Bender.
- `#L1751-L1865` — Seminar title and more backup slides: Summary I/II, Walk data pattern, DRAM activation, true vs anti cell, DRAM organization, and VRT as a random process.
