---
source: sources/onur-computer-architecture/20261221/course/2025-02-28-Digital Design and Computer Architecture - L3_ Sequential Logic (Spring 2025).txt
source_type: text
source_lines: 1
status: absorbed
absorbed_at: 2026-12-21
created: 2026-12-21
updated: 2026-12-21
---

# L1 overview

- Finishes combinational logic: PLA full-adder recap, logical completeness of {AND, OR, NOT} and of NAND/NOR alone, equality comparator (XNOR per bit into an AND), and an ALU with a 3-bit function code (mux-selected AND/OR/ADD/SUB with two's-complement negation, set-less-than).
- Tri-state buffers: enable-gated switch, floating output, sharing a bus (CPU/memory/peripherals) with at most one driver enabled, tri-state multiplexers (2:1 and 4:1), and the transistor-level inverting tri-state buffer.
- Logic minimization tools: gate library characteristics (delay/power/area), the uniting theorem (eliminate a variable that does not affect the onset), don't-care 'X' truth-table compression, and a 4-input static priority circuit with grant equations (Y3 = A3, Y2 = A3'·A2, ...).
- Why sequential logic: circuits that remember past inputs; memories dominate real chips and form the basis of the memory hierarchy (flip-flops/latches vs SRAM, DRAM, flash, disk, tape in speed/cost per bit).
- Storage element build-up: cross-coupled inverters (bistable, metastable state), NAND-based SR latch (set/reset/idle, S=R=0 forbidden and metastable), gated D latch (write-enable + D, no forbidden state), and N-bit registers with shared write enable.
- Memory arrays: addressability vs address space, address decoder/word lines, mux-based read path, write-enable gated write path, building 2×3-bit and 4×3-bit read/write memories, and memory-based lookup tables (FPGA principle).
- Sequential systems and state: combination lock and traffic-light examples, finite state machines, asynchronous vs synchronous control, the clock, and why a level-sensitive latch fails as a state register.
- D flip-flop: master-slave pair of gated D latches with inverted clock phases, rising-edge-triggered sampling so state changes only at the clock edge and stays stable all cycle; N-bit state register from parallel flip-flops.

# L2 detail

- `#L1-L1` — A single-line transcript of the third lecture. It completes combinational logic with PLA/logical completeness, comparators, a function-coded ALU, tri-state buffers and shared buses, tri-state multiplexers, the uniting theorem, don't-care minimization, and a priority circuit. It then introduces sequential logic: cross-coupled inverters, SR latch and its forbidden input, gated D latch, registers, a decoder-addressed read/write memory array, lookup-table memory, and finite state machines with the clock, ending with the master-slave edge-triggered D flip-flop and state registers.
