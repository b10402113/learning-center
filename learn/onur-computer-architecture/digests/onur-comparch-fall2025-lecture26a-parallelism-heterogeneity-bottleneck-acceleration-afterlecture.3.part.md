---
source: sources/onur-computer-architecture/20261221/course/onur-comparch-fall2025-lecture26a-parallelism-heterogeneity-bottleneck-acceleration-afterlecture.3.part.txt
source_type: text
source_lines: 1022
part: 3
status: absorbed
absorbed_at: 2026-12-21
created: 2026-12-21
updated: 2026-12-21
---

# L1 overview

- Completes BIS hardware details: Acceleration Index Table, Bottleneck Table, Scheduling Buffers, mechanisms, and hardware cost (<19 KB).
- Reports BIS tradeoffs, methodology, comparison points (SCMP, ACMP, ACS, FDP), and performance/scaling results: BIS outperforms ACS/FDP and ACMP, with 59% critical-path coverage.
- Summarizes BIS and moves to Utility-Based Acceleration (UBA), which balances accelerating bottlenecks vs lagging threads and picks among multiple running applications using a utility metric combining criticality and local speedup.
- Covers the remaining lecture in a "further slides" section: introduces the Staged Execution (SE) model where code segments run on different cores with work queues.
- Identifies the inter-segment data locality problem: cache misses on data produced by one segment and consumed by the next, limiting ACS and pipeline parallelism.
- Introduces Data Marshaling (DM): profiler identifies stable "generator" instructions, compiler inserts marshal instructions, and hardware records/pushes produced cache blocks to the next segment's core.
- Details DM profiling, marshal instruction semantics, support/cost (small Marshal Buffer, ISA prefixes), advantages/disadvantages, and ACS-with-DM configuration.
- Presents DM simulation methodology and ACS results, ending in the pipeline-parallelism DM setup.

# L2 detail

- `#L1-L31` — BIS execution flow with Bottleneck Table, Scheduling Buffer, and Acceleration Index Table.
- `#L32-L49` — BIS basic mechanisms and extensions (false serialization, preemption, multiple large cores).
- `#L50-L75` — BIS hardware structures and storage cost.
- `#L76-L104` — BIS performance tradeoffs: bottleneck speedup vs thread loss, shared vs private data locality.
- `#L105-L136` — BIS evaluation methodology: workloads and simulation parameters.
- `#L137-L159` — BIS comparison points: SCMP, ACMP, ACS, FDP.
- `#L160-L177` — BIS performance improvement over ACS/FDP/ACMP.
- `#L178-L194` — Why BIS works: coverage and accuracy of bottleneck prediction.
- `#L195-L219` — BIS scaling with more small cores and more large cores.
- `#L220-L262` — BIS summary and paper reference.
- `#L263-L274` — "Improving on BIS?" and UBA paper citation.
- `#L275-L292` — Lecture checkpoint and 2024 lecture title slide.
- `#L293-L313` — Further-study slides: bottleneck timing diagrams for ACS and BIS.
- `#L314-L369` — Lagging threads and two acceleration problems (bottlenecks vs lagging threads; multiple applications).
- `#L370-L402` — Utility-Based Acceleration (UBA) goal and utility-of-acceleration metric.
- `#L403-L421` — UBA components: bottleneck/lagging-thread identification and acceleration coordination.
- `#L422-L458` — UBA results and paper reference.
- `#L459-L497` — Staged Execution Model (I): split code into segments, per-core work queues, benefits and examples.
- `#L498-L553` — Staged Execution Model diagrams (II-IV): segments S0/S1/S2 and work-queue assignment.
- `#L554-L578` — Staged execution segment spawning across cores.
- `#L579-L665` — Staged execution examples (ACS, producer-consumer pipeline parallelism) and the inter-segment cache miss problem.
- `#L666-L672` — "What if we eliminated all inter-segment misses?" prompt.
- `#L673-L729` — Terminology (inter-segment data, generator instruction) and key observation: generator instruction set is stable.
- `#L730-L789` — Data Marshaling cooperation: compiler/profiler and hardware roles; profiling algorithm.
- `#L790-L832` — Marshal instructions (when/where to send) and DM hardware/ISA support and cost.
- `#L833-L857` — Data Marshaling advantages and disadvantages.
- `#L858-L923` — Accelerated Critical Sections with DM diagram and simulation methodology.
- `#L924-L1006` — DM on ACS results (charts and speedup).
- `#L1007-L1022` — Pipeline parallelism with DM diagram (continues into next part).
