---
source: sources/onur-computer-architecture/20261221/course/2025-03-05-Digital Design and Comp. Arch. - Recorded Lecture 4_ Sequential Logic II, Labs, Verilog.txt
source_type: text
source_lines: 1
status: absorbed
absorbed_at: 2026-12-21
created: 2026-12-21
updated: 2026-12-21
---

# L1 overview

- Rigorous FSM design recap: sequential vs combinational, state register / next-state logic / output logic, why a transparent D latch is insufficient, the master-slave rising-edge D flip-flop and N-bit flip-flop state register (~34 transistors per flip-flop vs one DRAM cell).
- Traffic-light FSM built step by step: specification and black box (inputs TA/TB, outputs LA/LB, clock, reset), Moore state diagram (S0-S3), compressed transition truth table with don't-cares, binary state encoding, SOP next-state equations (S'1 = S1 XOR S0), output encoding/equations, full schematic, and a timing diagram with asynchronous reset and propagation delays.
- Timing intuition: clock period must accommodate worst-case combinational delay through next-state and output logic; a too-short clock causes wrong or missed state transitions; this motivates multi-cycle processing and pipelining later.
- State encoding trade-offs (binary/full, one-hot, output-encoded for Moore only), Moore vs Mealy trade-offs with the "1101" smiling-snail detector (5 states Moore vs 4 states Mealy, glitches and output-stability concerns).
- FSM design procedure (states, transitions, reset, outputs), FSMs as control logic throughout hardware (instruction decode, execution control, accelerators, memory subsystem), and the hierarchy of concurrent FSMs; teaser of the LC-3 processor datapath built from all prior blocks.
- Lab logistics and roadmap: 10 labs / 30% of grade, Basis 3 FPGA board, labs covering comparator schematic, full adder, seven-segment display, FSM turn signals, ALU, testbench verification, MIPS assembly, full 32-bit MIPS processor, and performance analysis.
- FPGA internals and tooling: reconfigurable logic blocks, 3-/6-input LUTs, switch boxes, IO blocks, configuration memories/hard blocks, pros and cons, and the CAD flow (synthesis, placement and routing, bitstream) in Xilinx Vivado; research uses (DRAMBender, Rowhammer, RowPress, flash characterization, processing-in-DRAM).
- HDL and Verilog introduction: transistor-count growth and memory dominance, why hardware needs its own language (concurrency, clocks, wires, registers), top-down vs bottom-up hierarchy, Verilog module/port syntax and multi-bit vector ranges.

# L2 detail

- `#L1-L1` — A single-line transcript of the recorded fourth lecture. It first consolidates sequential logic and FSM design: D flip-flop-based state registers, a complete traffic-light controller built from Moore state diagram through transition table, encoding, SOP equations, schematic, and timing diagram, plus state-encoding trade-offs and Moore/Mealy comparison with the 1101 sequence detector. The second half covers the lab sequence on the Basis 3 FPGA board, FPGA architecture and CAD flow, and an introduction to hardware description languages with Verilog module and port syntax.
