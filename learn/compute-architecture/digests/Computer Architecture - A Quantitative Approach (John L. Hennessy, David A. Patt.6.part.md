---
source: sources/compute-architecture/20261221/course/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.6.part.txt
source_type: text
source_lines: 2616
part: 6
status: skipped
skip_reason: "Ch.3 ILP 不在所選 PPA-first 主幹"
created: 2026-12-21
updated: 2026-12-21
---

# L1 overview

- Chapter 3 title page and epigraphs — Opens the chapter on instruction-level parallelism with the America's Cup / "America" (IBM's first superscalar) anecdote and Marty Hopkins's skeptical 2000 quote on the Intel Itanium static-ILP bet.
- 3.1 Introduction — Defines ILP and the two approaches (hardware dynamic discovery vs compiler static discovery); gives the CPI equation `Pipeline CPI = Ideal pipeline CPI + Structural stalls + Data hazard stalls + Control stalls`; distinguishes data, name and control dependences, and defines RAW/WAW/WAR hazards, program order, exception behavior and data flow.
- 3.2 Basic Compiler Techniques for Exposing ILP — Compiler scheduling and loop unrolling on a 5-stage RISC-V pipeline: the figure gives FP latencies (load 1, add 3, multiply 4, divide 12 stalls); the 5-instruction loop drops from 9 to 7 cycles, a 4x-unrolled and scheduled loop reaches 14 cycles (3.5 cycles/element); discusses unknown loop bounds (`n mod k` / `n/k` split), and three limits: loop overhead, code size, register pressure.
- 3.3 Key ILP Concepts in Modern Superscalar Processors — Defines superscalar (ideal CPI < 1, deep 10–20 stage pipes, 2–16 wide issue) and outlines the five core mechanisms: branch prediction/speculation, register renaming for name dependences, dynamic OOO scheduling, speculative memory disambiguation, and the reorder buffer for precise exceptions; includes the quantitative argument that 95% prediction accuracy bounds sustained speed-up, and the three-part front-end / execution engine / back-end diagram.
- 3.4 Reducing Branch Costs with Advanced Branch Prediction — Surveys dynamic direction prediction: correlating `(m,n)` and gshare predictors, tournament (local vs global) predictors, tagged hybrid/TAGE predictors with multiple history lengths and tags, use fields, and predictor initialization (hint bits, forward/backward default); includes the Intel Core i7 920 vs 6700 evolution, branch-target buffers with penalty calculation and branch folding, return address stacks and indirect-jump predictors, and integrated instruction fetch units.
- 3.5 Overcoming Name Dependences with Register Renaming — Details renaming with a unified register file: renaming map vs architectural map, the four physical-register states (free, used-not-ready, used-ready, architectural), the issue/dispatch/completion/commit/recovery transitions, multi-port and intra-bundle dependence constraints, register freeing policy, and four alternative implementations (no architectural map, ARF+RRF, renaming registers in ROB, renaming table in ROB).
- 3.6 Overcoming Data Hazards with Dynamic Scheduling — Describes instruction wakeup and dispatch with a centralized scheduler and reorder buffer (entry fields, comparators, broadcast buses), the four-step issue/dispatch/complete/commit flow and its width trade-offs, two worked examples on ROB and physical-register state, precise exceptions and speculative branch recovery with checkpoints, wakeup/scheduling latency optimizations, the full pseudocode of execution steps, and distributed reservation stations including AMD's hybrid scheduler design and age-matrix compaction.

# L2 detail

- `#L1-L75` — Chapter 3 title page and epigraphs; 3.1 Introduction: ILP definition, hardware vs software approaches, pipeline CPI equation and Figure 3.1 technique-to-CPI mapping.
- `#L76-L130` — What Is Instruction-Level Parallelism? Basic blocks and branch frequency, loop-level parallelism example, unrolling, and SIMD/vector alternative.
- `#L131-L240` — Data Dependences and Hazards / Data Dependences (register vs memory dependence, three consequences of a dependence); Name Dependences (antidependence, output dependence, register renaming).
- `#L241-L277` — Data Hazards: RAW, WAW, WAR definitions, relation to dependence types, and why RAR is not a hazard.
- `#L278-L398` — Control Dependences: the two ordering constraints, exception behavior (branch/load example), data flow (branch-selection example), liveness and software speculation.
- `#L399-L534` — 3.2 Basic Compiler Techniques for Exposing ILP; Basic Pipeline Scheduling and Loop Unrolling; Figure 3.2 FP latencies; 9-cycle unscheduled vs 7-cycle scheduled loop; 4x unrolling example.
- `#L535-L628` — Unrolling with unknown loop bounds, scheduled 4x-unrolled loop (14 cycles, 3.5 cycles/element), Summary of Loop Unrolling and Scheduling and its three limiting effects.
- `#L629-L754` — 3.3 Key ILP Concepts in Modern Superscalar Processors: functional equivalency and OOO superscalar; Deeper Pipelining and Multiple Issue; Control dependences, branch prediction, speculation and the accuracy-bound calculation.
- `#L755-L821` — Name dependences and register renaming (Figure 3.3 loop name dependences, physical register maps); Data dependences and OOO execution with dynamic scheduling (wakeup, readiness, cache-miss example).
- `#L822-L968` — Memory dependences and speculative memory disambiguation; Speculation Recovery and Precise Exceptions / Reorder Buffer (ROB operation, branch/memory mispeculation, exceptions); Superscalar Processor Overview (front-end, execution engine, back-end) and Figure 3.4.
- `#L969-L1100` — 3.4 Reducing Branch Costs with Advanced Branch Prediction: intro; Correlating Branch Predictors (eqntott b1/b2/b3 example, `(m,n)` predictor bit formula, gshare predictor).
- `#L1101-L1246` — Tournament Predictors: local vs global predictors, selector counters, Figures 3.5–3.8 misprediction comparisons, two-level local history predictor for low-iteration loops.
- `#L1247-L1366` — Tagged Hybrid Predictors: history-length trade-off, aliasing, PPM and TAGE, Figure 3.9 five-component predictor, tags, use fields, and predictor initialization.
- `#L1367-L1521` — The Evolution of the Branch Predictor in Intel Processors: Core i7 920 (2-bit, global, loop-exit) vs i7 6700 tagged hybrid, Figures 3.10–3.11 mispredict-per-thousand comparisons.
- `#L1522-L1660` — Branch-Target Buffers: BTB structure and tags (Figure 3.12), BTB handling steps (Figure 3.13), penalty table and example (Figure 3.14), branch folding with stored target instructions.
- `#L1661-L1745` — Specialized Branch Predictors: return address stack (Figure 3.15), indirect jumps, loop branches; Integrated Instruction Fetch Units (integrated prediction, prefetch, buffering).
- `#L1746-L1846` — 3.5 Overcoming Name Dependences with Register Renaming: unified register file, renaming map vs architectural map, physical-register states and encodings (Figures 3.16–3.17).
- `#L1847-L2113` — Renaming operations (issue, dispatch, completion, commit, recovery), multi-porting, intra-bundle dependences (Figure 3.18), register freeing, and Alternative Implementations for Register Renaming.
- `#L2114-L2192` — 3.6 Overcoming Data Hazards with Dynamic Scheduling: wakeup and dispatch, centralized scheduler entry fields (Figure 3.19), ROB fields (Figure 3.20), execution-engine block diagram (Figure 3.21).
- `#L2193-L2326` — Four-step execution flow (issue, dispatch, completion, commit/recovery), width sizing, and the first Dynamic Scheduling example with ROB/scheduler/rename-register state.
- `#L2327-L2478` — Dynamic Scheduling examples and precise exceptions (Figures 3.22–3.23), speculative loop example, branch misprediction recovery with renaming checkpoints, exception handling at commit.
- `#L2479-L2512` — Dynamic Scheduling: The Details: simplified store timing and wakeup/schedule/read latency chain for dependent instructions.
- `#L2513-L2616` — Figure 3.24 pseudocode for issue, execution, load/store and commit/recovery; distributed reservation stations vs centralized scheduler, AMD Milan hybrid schedulers, age matrices.
