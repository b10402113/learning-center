---
source: sources/onur-computer-architecture/20261221/course/2025-03-29-Digital Design and Computer Arch. - L12_ Pipelined Processor Design II (Spring 2025).txt
source_type: text
source_lines: 641
status: absorbed
absorbed_at: 2026-12-21
created: 2026-12-21
updated: 2026-12-21
---

# L1 overview

- Explains how a pipelined datapath and control logic are derived from a single-cycle design by inserting pipeline registers and delaying control signals to the stage where they are used.
- Identifies the assumptions that make the ideal pipeline work and why real instruction pipelines violate them: heterogeneous stages, external/internal fragmentation, resource contention, dependencies, and multi-cycle operations.
- Covers resource hazards and the half-cycle register-file write/read trick, then defines true flow (RAW) dependencies versus false anti (WAR) and output (WAW) dependencies.
- Presents six general ways to handle flow dependencies and works through scoreboarding with valid bits and combinational dependency-checking comparators.
- Details stalling/bubble insertion, data forwarding paths and priority rules, and why a load-use dependency still requires a stall to protect the critical path.
- Explains control dependencies from the program counter, always-not-taken prediction and flush penalties, early branch resolution in decode with its clock-period tradeoff, and the motivation for better branch prediction.

# L2 detail

- `#L1-L12` — Course housekeeping and review: multi-cycle processor context, the transition to pipelining, and why pipelining improves performance without achieving a simple 4x speedup.
- `#L13-L64` — Designing a pipelined processor: partitioning the single-cycle datapath into five stages, inserting pipeline registers to isolate stages, propagating data and control signals, and answering why multi-cycle and pipelining are related.
- `#L65-L104` — Review of the five-stage datapath (IF/ID/EX/MEM/WB), what each pipeline register stores (instruction bits, PC+4, register values, immediates, store data B), and the assumption of an ideal, always-moving pipeline.
- `#L105-L151` — Control signals and checkpoints: delaying register-write and memory control to the correct stage, ensuring control and data signals travel together, and the textbook pipeline where writes occur only in the write-back stage.
- `#L152-L205` — Why the ideal pipeline is insufficient: dependent instructions, external and internal fragmentation, unequal stage latencies, and the taxonomy of pipeline interruptions (resource contention, data/control dependencies, long-latency operations, exceptions).
- `#L206-L240` — Resource contention: replicating resources or separate instruction/data memories, stalling the younger conflicting instruction, and the register-file half-cycle write-then-read forwarding trick.
- `#L241-L292` — Data dependency types: true flow (RAW) dependency versus false anti-dependence (WAR) and output dependence (WAW), why false dependencies arise from limited architectural register names, and why writes in program order simplify them.
- `#L293-L345` — Six approaches to flow dependencies (detect and wait, forward, software scheduling, out-of-order execution, value prediction, fine-grained multithreading), plus the basic stall-and-insert-bubbles example.
- `#L346-L405` — Stall and flush semantics; software versus hardware interlocking; scoreboarding with per-register valid bits; combinational dependency detection comparing source registers against destination registers in later stages; the MIPS acronym and its no-interlock design intent.
- `#L406-L461` — Data forwarding/bypassing: supplying a produced value directly instead of waiting for write-back, implementing stalls by disabling PC and pipeline-register writes and injecting bubbles, and compiler scheduling with NOPs or reordered independent instructions.
- `#L462-L545` — Forwarding implementation: ALU-output and memory-output forwarding paths, multiplexer selection logic, newest-definition priority, the load-use hazard that cannot be forwarded without lengthening the critical path, and the stall control needed for that case.
- `#L546-L641` — Control dependencies: the next-PC problem, always-not-taken prediction, flushing wrong-path instructions and the misprediction penalty, early branch resolution in the decode stage and its cost in clock period and hardware, forwarding for branch operands, and the introduction to dynamic branch prediction (backward-taken, history-based, and the need for high accuracy).
