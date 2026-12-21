---
source: sources/onur-computer-architecture/20261221/course/2025-03-07-Digital Design and Computer Architecture - L5_ HDL, Verilog II, Timing & Verification.txt
source_type: text
source_lines: 1
status: absorbed
absorbed_at: 2026-12-21
created: 2026-12-21
updated: 2026-12-21
---

# L1 overview

- Verilog basics continued: bit slicing, concatenation and replication, identifiers/comments, and the hierarchy principle (verify each module before composing higher levels; top-down planning, bottom-up implementation).
- Structural ("gate-level") modeling: module instantiation with explicit wires, named vs positional port connections, predefined primitive gates where the first port is the output, and a 2:1 multiplexer example.
- Behavioral modeling: the `assign` keyword, bitwise/reduction/conditional (? :) operators, muxes and priority chains, synthesis minimizing logic (multi-level depth trade-offs, heuristics, constraints like frequency/area), and number literals (`n'bval`, x/z, underscores, default 32 bits).
- Simulation and hardware thinking: functional vs post-synthesis simulation, testbench waveforms, verification difficulty as designs scale, the "don't treat HDL as software" warning, expression of the same design at multiple abstraction levels, parameterized modules, and `#` delays only for simulation.
- Sequential Verilog: `always` blocks with sensitivity lists, `posedge`/`negedge`, `wire` vs `reg` (reg not always a register), non-blocking (`<=`) assignment, asynchronous vs synchronous reset, enabled flip-flop, D-latch sensitivity, combinational always blocks (`@*`, full assignment, default/casex, avoiding unintended latches), and blocking vs non-blocking evaluation (concurrency, iteration to converge).
- Signal assignment rules (non-blocking with clocked always, continuous assign for simple combinational logic, blocking for complex combinational logic, no multiple drivers) and FSM implementation in Verilog: state parameters, state register, next-state `case` with safe `default`, output logic — shown for a divide-by-3 FSM and Moore/Mealy versions of the smiling-snail detector.
- Preview of timing and verification (5B): propagation/contamination delay, glitches, setup/hold times and maximum clock speed, verification challenges, and design trade-offs among area, speed, power/energy, design time and time-to-market.

# L2 detail

- `#L1-L1` — A single-line transcript of the fifth lecture. It covers Verilog syntax (slicing, concatenation, replication), structural instantiation and primitives, behavioral `assign` operators and number literals, simulation versus synthesis, parameterized modules, and hardware-centric coding style. The second half explains sequential Verilog: `always` blocks, asynchronous/synchronous reset, `reg`, non-blocking versus blocking assignments, combinational always blocks and latches, and implementing FSMs (divide-by-3 and the smiling snail). It ends with a short preview of timing/verification trade-offs.
