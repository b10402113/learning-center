---
source: sources/onur-computer-architecture/20261221/course/onur-comparch-fall2025-lecture26b-parallelism-heterogeneity-bottleneck-acceleration-ii-afterlecture.txt
source_type: text
source_lines: 1928
status: absorbed
absorbed_at: 2026-12-21
created: 2026-12-21
updated: 2026-12-21
---

# L1 overview

- Lecture 26b revisits and consolidates the heterogeneity and bottleneck-acceleration material: agenda and readings, then asymmetric multi-core design.
- Recaps Accelerated Critical Sections (ACS) and generalizes to Bottleneck Identification and Scheduling (BIS), defining multithreaded bottlenecks as contended code segments (serial portions, critical sections, barriers, pipeline stages).
- Covers Utility-Based Acceleration (UBA) with bottleneck vs lagging-thread identification and a utility metric combining criticality and local speedup.
- Re-presents Data Marshaling (DM) for inter-segment data locality in staged execution: generator instructions, marshal instructions, hardware cost, advantages/disadvantages, and DM results on ACS and pipeline parallelism.
- Repeats the energy-efficiency use of asymmetric cores, asymmetric vs symmetric tradeoffs, and static/dynamic methods to create asymmetry.
- Covers frequency boosting and EPI throttling via DVFS, with advantages and disadvantages compared to large-core switching.
- Revisits "Asymmetry Everywhere" and its runtime-managed, reconfigurable best-fit resources, plus research questions.
- Surveys exploiting asymmetry across components: core specialization, VLIW/OoO backends, streaming hierarchies, NoC bandwidth/latency, bandwidth partitioning, memory scheduling, and heterogeneous DRAM technologies.

# L2 detail

- `#L1-L9` — Lecture 26b title and date.
- `#L10-L49` — Agenda and readings for parallelism, heterogeneity, and bottleneck acceleration.
- `#L50-L74` — Asymmetric multi-core recap: Accelerated Critical Sections citation.
- `#L75-L131` — BIS recap: multithreaded bottlenecks and BIS paper reference.
- `#L132-L220` — "Improving on BIS?": UBA overview, bottleneck diagrams, lagging threads, and two key problems.
- `#L221-L295` — UBA goal, utility-of-acceleration metric, architecture, results, and paper citation.
- `#L296-L309` — Better bottleneck acceleration: Data Marshaling paper citation.
- `#L310-L350` — Staged Execution Model (I): segmentation, work queues, benefits, examples.
- `#L351-L519` — Staged execution diagrams, segment spawning, two examples, and inter-segment locality problem.
- `#L520-L580` — Eliminating inter-segment misses prompt; terminology (inter-segment data, generator instruction) and stable-generator observation.
- `#L581-L622` — Data Marshaling compiler/hardware cooperation and profiling algorithm.
- `#L623-L659` — Marshal instructions semantics and DM hardware/ISA support and cost.
- `#L660-L708` — DM advantages and disadvantages.
- `#L709-L741` — Accelerated Critical Sections with DM: diagram of data transfer to large core.
- `#L742-L856` — ACS with DM methodology and simulation results.
- `#L857-L919` — Pipeline parallelism with DM: diagram and methodology.
- `#L920-L1002` — DM on pipeline parallelism results.
- `#L1003-L1039` — DM coverage, accuracy, timeliness, and scaling results.
- `#L1040-L1124` — Other applications of DM and Data Marshaling summary.
- `#L1125-L1139` — Data Marshaling paper citation and Top Picks recognition.
- `#L1140-L1155` — Current systems with heterogeneous cores (Apple M1, Intel Alder Lake).
- `#L1156-L1232` — Using asymmetry for energy efficiency and asymmetric vs symmetric pros/cons.
- `#L1233-L1285` — Static vs dynamic asymmetry and configurable-core readings (MorphCore, Federation, Core Fusion, Composable Lightweight Processors).
- `#L1286-L1361` — Frequency boosting, EPI throttling, DVFS, and EPI throttling techniques.
- `#L1362-L1394` — Frequency boosting on small vs large cores: advantages and disadvantages.
- `#L1395-L1482` — "Asymmetry Everywhere" position paper and customization rationale.
- `#L1483-L1593` — Thought experiment (asymmetric resources, runtime stitching, software versions) and research questions.
- `#L1594-L1661` — Exploiting asymmetry: serial vs parallel sections on specialized cores; VLIW vs OoO backend.
- `#L1662-L1734` — Exploiting asymmetry: streaming memory phases and bandwidth- vs latency-optimized NoC.
- `#L1735-L1802` — Exploiting asymmetry: bandwidth partitioning and multiple memory scheduling policies.
- `#L1803-L1918` — Exploiting asymmetry: hybrid DRAM+PCM, reliability heterogeneity, heterogeneous-latency/refresh DRAM.
- `#L1919-L1928` — Closing title slide.
