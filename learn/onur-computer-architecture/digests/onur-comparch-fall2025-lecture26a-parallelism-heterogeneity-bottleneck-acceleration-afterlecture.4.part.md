---
source: sources/onur-computer-architecture/20261221/course/onur-comparch-fall2025-lecture26a-parallelism-heterogeneity-bottleneck-acceleration-afterlecture.4.part.txt
source_type: text
source_lines: 1035
part: 4
status: absorbed
absorbed_at: 2026-12-21
created: 2026-12-21
updated: 2026-12-21
---

# L1 overview

- Completes pipeline-parallelism data marshaling: methodology, results (16% benefit), coverage/accuracy/timeliness, and scaling with more cores, latency, and larger L2.
- Summarizes DM's broader applicability (task parallelism, remote functional units) and benefits (ACS 9%, pipeline 16%) and cites the ISCA 2010 paper.
- Returns to heterogeneous cores in current systems and expands on other uses of asymmetry: energy-efficient single-ISA heterogeneous multicore, routing each phase to the best-fit core.
- Compares asymmetric vs symmetric cores and surveys ways to achieve asymmetry: static (frequency or different microarchitecture) vs dynamic (frequency boosting/DVFS, core combination), including EPI throttling.
- Discusses pros/cons of frequency boosting vs a large core and presents "Asymmetry Everywhere": asymmetric, reconfigurable hardware resources with an automatic runtime that stitches best-fit resources per phase.
- Lists open research/design questions and gives concrete asymmetry examples: serial/parallel core specialization, VLIW vs OoO backends, streaming-optimized hierarchies, bandwidth- vs latency-optimized NoCs, asymmetric bandwidth partitioning and memory scheduling.
- Ends with heterogeneous technology examples: hybrid DRAM+PCM, reliable vs less-reliable DRAM, heterogeneous-latency and heterogeneous-refresh-rate DRAM.

# L2 detail

- `#L1-L22` — Pipeline parallelism with Data Marshaling: segment transfer diagram.
- `#L23-L47` — Pipeline parallelism methodology (workloads, 32-core CMP parameters).
- `#L48-L129` — DM on pipeline parallelism results (16% improvement).
- `#L130-L167` — DM coverage, accuracy, timeliness and hit rate results.
- `#L168-L185` — Scaling: DM benefit grows with more cores, higher interconnect latency, larger private L2.
- `#L186-L219` — Other applications of DM (task parallelism, remote functional units) and finer-grained remote execution.
- `#L220-L251` — Data Marshaling summary.
- `#L252-L266` — DM paper citation and Top Picks recognition.
- `#L267-L283` — Current systems with heterogeneous cores (Apple M1, Intel Alder Lake).
- `#L284-L338` — Using asymmetry for energy efficiency (single-ISA heterogeneous multicore): idea, advantages, disadvantages.
- `#L339-L358` — Asymmetric vs symmetric cores: pros and cons.
- `#L359-L392` — How to achieve asymmetry: static vs dynamic approaches.
- `#L393-L467` — Frequency boosting, EPI throttling goal, DVFS policy, possible techniques.
- `#L468-L490` — Boosting small vs large core: advantages and disadvantages.
- `#L491-L575` — "Asymmetry Everywhere" position paper and customization rationale.
- `#L576-L700` — Thought experiment: asymmetric hardware components, runtime stitching per phase, software versioning, many research questions.
- `#L701-L733` — Exploiting asymmetry examples: serial vs parallel sections on specialized cores.
- `#L734-L832` — Exploiting asymmetry examples: VLIW vs OoO backend, streaming memory phases, bandwidth- vs latency-optimized NoC.
- `#L833-L973` — Exploiting asymmetry examples: asymmetric bandwidth partitioning, multiple memory scheduling policies, hybrid DRAM+PCM memory.
- `#L974-L1035` — Exploiting asymmetry examples: reliable vs less reliable DRAM, heterogeneous-latency/refresh DRAM, closing title slide.
