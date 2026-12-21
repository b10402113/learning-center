---
source: sources/onur-computer-architecture/20261221/course/2025-04-11-Digital Design and Comp. Arch. - L15_ Dataflow, Superscalar Execution & Branch Prediction (S25).txt
source_type: text
source_lines: 365
status: absorbed
absorbed_at: 2026-12-21
created: 2026-12-21
updated: 2026-12-21
---

# L1 overview

- Completes the out-of-order execution story with its four requirements, the limited instruction-window nature of runtime dataflow, and the CPI/clock-cycle trade-offs of OoO.
- Contrasts dataflow ISAs with sequential ISAs, explaining why dataflow at the ISA level failed (state precision, debugging, programming) while internal dataflow in microarchitecture and FPGA dataflow succeeded.
- Defines superscalar execution as fetching, decoding, executing, and retiring N instructions per cycle, distinguishes it from out-of-order execution, and shows the duplicated datapath, dependency-checking logic, and renaming costs.
- Walks through a two-wide superscalar example, ideal IPC versus a dependency-limited 1.2 IPC, compiler instruction reordering, and real superscalar machines (Pentium, Alpha, AMD, Apple M1 micro-ops).
- Estimates the huge cost of branch mispredictions in a 20-stage five-wide processor and explains fine-grained multithreading and GPU-style latency hiding.
- Introduces branch prediction: what must be predicted (branch identification, direction, target), the branch target buffer, and static prediction methods including always-not-taken, always-taken, backward-taken, profile-driven hint bits, and their accuracy limits.

# L2 detail

- `#L1-L16` — Lecture opening and agenda: finishing out-of-order execution with precise exceptions, then dataflow and superscalar execution, then branch prediction; reminder that previous lectures must be reviewed.
- `#L17-L62` — OoO recap: linking consumers to producers via renaming, buffering in reservation stations, tag/value broadcast and wakeup/select; OoO as limited dataflow bounded by instruction-window size; trade-offs of higher complexity, longer critical paths, CPI versus clock-period effects, and the optional load/store lecture.
- `#L63-L101` — Dataflow at the ISA level versus microarchitectural dataflow: dataflow graphs and node firing, why dataflow ISAs struggled with precise state, debugging, and programmability, FPGA-based dataflow accelerators, and the program-counter versus dataflow ISA compromise.
- `#L102-L132` — Superscalar execution introduced as horizontal parallelism versus out-of-order vertical parallelism: N-wide fetch/decode/execute/retire, vertical plus horizontal dependency checking, and the orthogonality of scalar/superscalar and in-order/out-of-order designs.
- `#L133-L188` — Ordered superscalar processor example: duplicated instruction/data ports and register-file ports, two-wide execution, ideal vs dependency-limited IPC (2.0 vs 1.2 on a load-add sequence), compiler reordering, the six dependency-handling approaches, disadvantages of superscalar renaming and critical-path complexity, and real examples (Intel Pentium, Alpha, AMD micro-ops, Apple M1 eight-wide).
- `#L189-L235` — Branch prediction motivation and branch taxonomy: next-PC dependence, conditional/unconditional/call-return/indirect branches, variable-length instruction ISAs, and methods for handling control dependencies (stall, predict, delay slots, fine-grained multithreading, predication, multi-path/speculative execution).
- `#L236-L266` — Fine-grained multithreading: switching among independent thread contexts each cycle, per-thread PCs and registers, use in GPUs to hide latency with simple control logic, advantages of no dependency checking and branch-delay tolerance, and disadvantages including single-thread slowdown and cache/memory contention.
- `#L267-L345` — Branch frequency and misprediction cost analysis with a 20-stage pipelines and five-wide fetch: IPC calculations at 99%, 90%, and lower accuracy; wrong-path penalty and pipeline flush; always-PC+4 prediction, compiler basic-block layout reordering, trace caching, predication, and the CPI formula for always-not-taken prediction.
- `#L346-L365` — What branch prediction must determine (is it a branch, direction, target address), branch target buffer basics, and static prediction techniques: always-not-taken, always-taken, backward-taken/forward-not-taken, and profile-based compiler hint bits with the profile-representativeness problem.
