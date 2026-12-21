---
source: sources/onur-computer-architecture/20261221/course/2025-04-12-Digital Design and Computer Arch. - L16_ Advanced Branch Prediction (Spring 2025).txt
source_type: text
source_lines: 577
status: absorbed
absorbed_at: 2026-12-21
created: 2026-12-21
updated: 2026-12-21
---

# L1 overview

- Completes static branch prediction: always-not-taken, always-taken, backward-taken, profile-based hint bits, program-analysis heuristics, programmer pragmas, and why all static methods fail to adapt to dynamic branch behavior.
- Introduces the last-time (one-bit) predictor and its loop analysis, then the two-bit saturating-counter (bimodal) predictor that adds hysteresis and significantly improves accuracy.
- Explains two-level branch prediction and global branch correlation: the global history register indexing a pattern history table, the Pentium Pro predictor, and G-share (PC XOR GHR) for better context and table distribution.
- Covers local branch correlation with per-branch history registers and pattern history tables, the global/local/mixed predictor taxonomy, and heterogeneity motivating hybrid predictors and meta/choice predictors.
- Presents real designs such as Alpha 21264, branch filtering/classification, loop predictors, indirect-target prediction, and the large hardware cost of modern branch prediction logic.
- Introduces perceptron predictors as single-layer linear classifiers over history bits, then TAGE-style tagged geometric history-length predictors and more advanced ideas like confidence estimation, pipeline gating, and neural/CNN research.

# L2 detail

- `#L1-L24` — Lecture introduction and recap: fetch-stage branch target buffer, direction predictor, the 20-stage IPC example showing 90% accuracy is insufficient, and today's plan to finish static predictors then cover runtime dynamic predictors.
- `#L25-L75` — Static branch prediction methods: always-not-taken (30-40%), always-taken, backward-taken/forward-not-taken, profile-based compiler hints with representativeness issues, program-analysis heuristics from branch opcodes, and programmer pragmas (likely/unlikely, OpenMP parallel directive) with their required ISA/language support.
- `#L76-L95` — Combining static predictors; dynamic compilation/JIT (Java, CLR, NVIDIA dynamic optimizer) as a partial adaptation mechanism; why runtime hardware predictors are needed to adapt to changing branch behavior without profiling or programmer hints.
- `#L96-L145` — Last-time predictor: one bit per branch based on previous outcome, accuracy examples (90% on phase changes), loop accuracy (n-2)/n, failure on alternating branches, implementation in the BTB or a PC-indexed table, and per-branch state-machine view.
- `#L146-L200` — Hysteresis and the air-conditioner analogy; two-bit saturating counter (bimodal) predictor with strongly/weakly taken and not-taken states, 1981 Smith paper, training and accuracy analysis, and why 85-90% accuracy is no longer enough for modern workloads and deep pipelines.
- `#L201-L238` — Two-level branch prediction and global branch correlation: correlated branch examples, global history as a bit vector, the equation-to-truth-table benchmark story, benchmark obsolescence, and why new workloads keep making prediction harder.
- `#L239-L279` — Global history register (GHR) indexing a table of saturating counters; two-level predictor concept; an execution example showing history-indexed predictions; the Pentium Pro implementation with 4-bit GHR and multiple two-bit-counter pattern history tables selected by branch address bits.
- `#L280-L313` — G-share predictor: hashing branch PC with global history via XOR to combine context and distribute entries across the pattern history table; accuracy gains, latency cost of the XOR, and fetch-address selection using BTB target.
- `#L314-L352` — Local branch correlation: per-branch history registers selected by PC, loop pattern 1110, local pattern history table, two-level local history predictor, loop-iteration identification, and history-length/table-size limits.
- `#L353-L392` — Global/local/mixed predictor taxonomy from the 1991 technical report; heterogeneity in branch predictability; hybrid branch predictors with a meta/choice predictor; warm-up benefits of simpler predictors; advantages and complexity/latency disadvantages.
- `#L393-L410` — Alpha 21264 hybrid predictor details: 12-bit global history, 1024-entry 10-bit local history table, three-bit local counters, global and local predictions, and a global-history-indexed choice predictor; increasing predictor complexity over generations.
- `#L411-L445` — Branch filtering and classification to stop biased branches polluting predictor structures; 90-97% average accuracy and compiler workload limits; loop branch predictor; introduction to perceptron and geometric-history predictors; indirect-branch target prediction; the large area of branch prediction logic.
- `#L446-L501` — Perceptron branch predictor: artificial neuron model, linear classification, weights, bias, GHR bits as +/-1 inputs, dot product and training, per-branch perceptrons indexed by PC, correlation learning, accuracy and wide-history benefits, multiplier/adder-tree cost and linear separability limits, Samsung and AMD implementations.
- `#L502-L528` — TAGE / tagged geometric history-length predictor: multiple tables for different GHR lengths forming a geometric series, PC/history hashing, tags, base predictor, selection/update heuristics, implementation complexity and critical path, and use as a slower more accurate predictor behind a fast one.
- `#L529-L577` — Analysis of which past branches are useful for predicting a current branch; full TAGE-style hybrid with global, local, statistical correction, skeleton history, loop predictor, and confidence; CNN research for hard branches; branch confidence estimation, pipeline gating to save energy, prediction contests, and concluding remarks on branch prediction's dominant role.
