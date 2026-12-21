---
source: sources/onur-computer-architecture/20261221/course/2025-03-22-Digital Design and Computer Arch. - L10_ Microarchitecture Fundamentals and Design II (Spring 2025).txt
source_type: text
source_lines: 1
status: absorbed
absorbed_at: 2026-12-21
created: 2026-12-21
updated: 2026-12-21
---

# L1 overview

- Single-cycle MIPS microarchitecture fundamentals: data path (PC, instruction/data memories, multi-ported register file with two read + one write port, ALU, adders, multiplexers, sign-extension, tri-state/bus wiring) vs control logic; assumptions of single-cycle combinational memory reads and edge-triggered synchronous writes, and the "do no harm" principle for unused resources.
- Performance equation: execution time = #instructions × average CPI × clock cycle time; #instructions is fixed at the microarchitecture level (set by algorithm/ISA/compiler), leaving CPI and clock period as design degrees of freedom — single-cycle fixes CPI=1 but makes clock period determined by the slowest instruction.
- Builds the single-cycle data path incrementally: R-type ALU (rs/rt read, fun→ALU, rd writeback, PC+4 adder), I-type ALU/ADDI (sign-extended 16-bit immediate mux, destination register mux between rt and rd), LW (ALU computes address, data memory read, WB mux between ALU and memory), SW (same address path, rt data to memory, MemWrite), and J (concat top 4 bits of PC+4 with 26-bit target << 2, PC mux) — pointing out the common bug of using PC instead of PC+4.
- Control-flow data path: BEQ comparing two registers via ALU subtraction/equality, branch target adder (PC+4 + sign-extended/shifted offset), a growing PC-source mux, and the source of the "branch taken" control signal; delayed-branch slot mentioned as a "bad idea" for later.
- Control logic design: hardwired combinational truth table over opcode/funct vs microprogrammed control store; derives RegDst, MemtoReg, RegWrite, ALUSrc, MemRead, MemWrite, PC sources and ALU control; walks through control-signal tables for R-type, I-type, LW, SW, branch taken/not-taken, and J; "don't cares" for unused paths; notes some control signals depend on data-path results (e.g. branch taken).
- Evaluates the single-cycle design with optimistic latencies (memory 200 ps, ALU/adder 100 ps, regfile 50 ps, logic 0): J=200, R/I ALU=400, branch=350, SW=550, LW=600 ps; every instruction pays the worst case (LW), and realistic memory latencies (hundreds of ns) make the clock period absurdly long; also requires duplicated resources (multi-cycle memory, multiple adders) and cannot exploit common-case optimization.
- Three microarchitecture design principles — critical-path design (short combinational delay, break paths across cycles), common-case design (optimize frequent instructions), balance design (avoid bottlenecked/unused hardware) — and how single-cycle violates all three; introduces the multi-cycle alternative (one memory, one ALU, reusing resources across states, independent clock period) with its costs (extra microarchitectural registers, sequencing overhead, limited concurrency to be solved by pipelining).

# L2 detail

- `#L1-L1` — Single-line transcript covering the second single-cycle microarchitecture lecture: data path versus control logic, performance equation (instructions × CPI × cycle time), step-by-step construction of R-type/I-type/load/store/jump/branch data paths with multiplexers and PC update logic, "do no harm" control-signal rules, hardwired-versus-microprogrammed control and control-signal tables (including don't-cares), a critical-path latency analysis showing LW=600 ps versus J=200 ps and why memory realism makes single-cycle impractical, the three design principles (critical path, common case, balance), and the transition to multi-cycle microarchitectures with reuse of one memory and one ALU plus additional state registers and sequencing overhead.
