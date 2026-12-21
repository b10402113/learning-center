---
source: sources/onur-computer-architecture/20261221/course/2025-03-01-Digital Design and Computer Architecture - L4_ Sequential Logic II, Labs, Verilog (Spring 2025).txt
source_type: text
source_lines: 413
status: absorbed
absorbed_at: 2026-12-21
created: 2026-12-21
updated: 2026-12-21
---

# L1 overview

- Traffic-light controller FSM: smart Moore design (stay green while traffic present, yellow transition, red/green swap, yellow back), transition table with don't-cares, binary state encoding, next-state equations (noting S'1 simplifies to S1 XOR S0), output encoding (green=00, yellow=01, red=10), schematic, timing diagram with delays, and asynchronous reset.
- State encoding trade-offs: binary/full encoding minimizes flip-flops, one-hot encoding simplifies next-state/output logic, and output encoding works only for Moore machines; encoding affects area, delay and power.
- Moore vs Mealy trade-offs, illustrated with the "snail smiles on 1101" sequence detector (overlapping patterns, outputs on states vs transitions): Moore needs more states but has stable registered outputs, Mealy reacts faster but has input-to-output combinational paths and glitch exposure.
- FSM design procedure (start at reset state, enumerate states/transitions) and their role as control logic in processors, memory controllers, caches and systems; real systems use many disjoint communicating FSMs.
- Lab logistics and grading (10 labs, 30% of grade, in-class evaluation + reports), Basis 3 FPGA board, and the 9-lab sequence: comparator schematic, full adder on FPGA, seven-segment display, FSM turn-signal blinkers, ALU, testbench/verification, MIPS assembly, full 32-bit MIPS processor integration, performance improvements.
- FPGA internals and motivation: reconfigurable logic blocks, look-up tables (3-input/6-input LUTs), switch boxes, IO blocks, hard blocks (multipliers, embedded processors), advantages (parallelism, specialization, low development cost) and disadvantages (area/latency/power/reliability overhead).
- FPGA CAD flow: HDL → logic synthesis → placement and routing → bitstream generation, using Xilinx Vivado; lab submission rules.
- Hardware description language motivation and Verilog introduction: exponential transistor counts (and memories dominating them), need to describe/simulate/synthesize complex hardware, concurrency, hierarchical design (top-down planning, bottom-up implementation), module definitions, input/output ports, multi-bit vector ranges.

# L2 detail

- `#L1-L13` — Intro to the traffic-light controller FSM: fairness/quality-of-service aside, black-box interface with TA/TB inputs, LA/LB outputs, clock and reset, and why a reset state is required.
- `#L14-L25` — Designing the controller as a Moore FSM: states S0 (A green/B red, stay while TA), S1 (A yellow), S2 (B green, stay while TB), S3 (B yellow), and outputs defined inside states.
- `#L26-L69` — Transition table with don't-cares, 2-bit state encoding, next-state Boolean equations (S'1 simplifies to S1 XOR S0), output truth table and encoding (green/yellow/red), plus question on Karnaugh maps and encoding affecting design simplicity.
- `#L70-L108` — Schematic of state register plus next-state and output combinational logic, and a timing-diagram walkthrough including asynchronous reset, clock-edge state changes, and propagation delays.
- `#L109-L126` — State encoding options: binary/full encoding, one-hot encoding, and output encoding for Moore machines, with their area/logic trade-offs and why output encoding fails for Mealy machines.
- `#L127-L176` — Moore vs Mealy comparison using the "1101" snail sequence detector (overlapping transitions), stability/glitches, long input-to-output paths, flip-flop cost vs SRAM/DRAM, and when each style is preferable.
- `#L177-L187` — General FSM design procedure (identify states from text, start at reset state), analogy to programming, and FSMs as control logic controllers in processors and memory systems, often designed as disjoint machines.
- `#L188-L214` — Break, then lab logistics: session schedule, group work, FPGA distribution, grading weights (exams 70%, labs 30%), lab reports with late penalty, prior-year grade reuse, and Moodle/email.
- `#L215-L261` — What the labs teach (hardware/software interface, microarchitecture, trade-offs, FPGA prototyping, HDL, CAD tools), what an FPGA is, FPGA applications, and group research systems: SoftMC/DRAMBender, Rowhammer, RowPress, flash characterization, processing-in-DRAM prototype, MetaSys.
- `#L262-L295` — Basis 3 FPGA board tour and the lab-by-lab roadmap culminating in a working 32-bit MIPS processor running a snake program.
- `#L296-L330` — FPGA architecture in detail: logic blocks, switch boxes, IO blocks, LUTs, combining LUTs, configuration memories, hard special-purpose blocks and embedded processors, FPGA pros/cons, and heterogeneous systems (e.g., Apple M1).
- `#L331-L346` — Programming FPGAs with CAD tools: synthesis, placement and routing, bitstream generation, Xilinx Vivado and simulation/debug, and lab submission/grade-checking rules.
- `#L347-L366` — Motivation for hardware description languages: historical transistor counts (billions to trillions, memories dominating), and the hopelessness of manual configuration.
- `#L367-L392` — HDL roles (describe, simulate, synthesize), Verilog vs VHDL, why hardware-specific languages (wires/registers/clocks/concurrency) instead of C, and hierarchical design with top-down vs bottom-up methodology.
- `#L393-L413` — Verilog module syntax: module name, port list, input/output declarations, alternate port styles, multi-bit vector ranges (e.g., [31:0]), bit indexing, and conventions for vectors vs arrays.
