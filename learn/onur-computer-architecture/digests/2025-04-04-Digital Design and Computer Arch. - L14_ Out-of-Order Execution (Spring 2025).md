---
source: sources/onur-computer-architecture/20261221/course/2025-04-04-Digital Design and Computer Arch. - L14_ Out-of-Order Execution (Spring 2025).txt
source_type: text
source_lines: 751
status: absorbed
absorbed_at: 2026-12-21
created: 2026-12-21
updated: 2026-12-21
---

# L1 overview

- Motivates out-of-order execution as a way to tolerate long-latency operations and prevent one non-ready instruction from stalling independent younger instructions.
- Reviews register renaming and the register alias table, then introduces reservation stations and Tomasulo's algorithm as the dominant dynamic scheduling mechanism.
- Explains the four requirements for OoO execution: linking consumers to producers via tags, buffering instructions, tracking operand readiness through tag broadcast/wakeup, and selecting ready instructions for dispatch.
- Simulates a small multiply/add program cycle by cycle on one pipelined adder and multiplier, showing out-of-order dispatch, common-data-bus tag/value broadcast, dependency wakeup, and completion in about 20 cycles versus 25 with in-order forwarding.
- Shows how the internal machine state can be reverse-engineered into a dataflow graph, demonstrating that the microarchitecture behaves like a limited dataflow engine inside a sequential ISA.
- Extends OoO to precise exceptions with reservation stations, a front-end (future) register map, a reorder buffer, and an architectural register map, and explains the move to a single physical register file to eliminate value replication in modern processors.

# L2 detail

- `#L1-L29` — Introduction and framing: why OoO execution is universal in modern high-performance processors, review of the in-order-dispatch OoO-completion pipeline with a reorder buffer, and the distinction between in-order dispatch and out-of-order dispatch.
- `#L30-L73` — Register renaming recap: eliminating anti- and output-dependencies by renaming architectural registers to reorder-buffer/tag entries, the register alias table (RAT) and Intel terminology, and how the tag identifies the producer of a value.
- `#L74-L111` — The dispatch-stall problem: an unready multiply or variable-latency load blocks all younger instructions even when they are independent; comparison of two code sequences and the extra difficulty of unknown load latency.
- `#L112-L174` — Preventing dispatch stalls: compile-time scheduling, value prediction, fine-grained multithreading, and the key OoO idea of buffering non-ready instructions and dispatching in dataflow order; internal dataflow within a von Neumann ISA and latency tolerance.
- `#L175-L237` — Pictorial comparison of in-order versus out-of-order dispatch and the four hardware requirements; Tomasulo's algorithm and IBM 360/91 history (imprecise exceptions, later solved); reservation stations versus reorder buffer, the instruction window, and a real processor organization.
- `#L238-L317` — Tomasulo's algorithm in detail and simulation setup: RAT tags pointing to reservation-station entries, source valid/tag/value fields, common data bus, ready/wakeup logic, pipelined functional units, and initial state with one adder and one multiplier.
- `#L318-L475` — Cycle-by-cycle simulation (cycles 1 through 20): decoding and renaming instructions into reservation stations, waiting on tags, out-of-order execution, tag/value broadcasts, operand capture and wakeup, multiple definitions of R5 through renaming, and final completion in about 20 cycles.
- `#L476-L493` — Break preview and reservation-station deallocation and sizing: deallocating entries after broadcast, speculative retention, RS size as latency tolerance, and why load/store reservation stations are much harder due to dynamic addresses.
- `#L494-L618` — Reverse-engineering the dataflow graph from the cycle-7 RAT and reservation-station state: reconstructing six instructions, their tags, source values, destination registers, and dependency edges, and discussing what ordering cannot be recovered.
- `#L619-L662` — Design questions about reservation stations (distributed vs centralized, values in buffers vs centralized storage) and OoO with precise exceptions: front-end register file updated on completion, architectural register file updated on retirement, reorder buffer, and copying architectural state to front-end on exceptions.
- `#L663-L730` — Value replication across register files, reservation stations, and ROB; the physical register file solution with front-end/future and architectural register maps holding pointers; modern OoO organization, tag-only broadcasts, RS reading PRF before execution, and Pentium Pro to Pentium 4 evolution.
- `#L731-L751` — Real processor examples (Intel Pentium 4, Alpha 21264, MIPS, IBM POWER4/POWER5, AMD Zen 2, reverse-engineered Apple M1) illustrating instruction windows, physical registers, execution units, and the conclusion about modern OoO complexity.
