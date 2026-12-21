---
source: sources/onur-computer-architecture/20261221/course/2025-03-08-Digital Design and Computer Architecture - L6_ Timing & Verification II (Spring 2025).txt
source_type: text
source_lines: 389
status: absorbed
absorbed_at: 2026-12-21
created: 2026-12-21
updated: 2026-12-21
---

# L1 overview

- Physical origin of gate delay: transistor RC charging/discharging, rise/fall asymmetry (parallel PMOS vs series NMOS), temperature, supply voltage, aging, and implementation style; definitions of contamination delay (output starts changing) and propagation delay (output finishes changing).
- Critical (longest) path sets propagation delay; shortest path sets contamination delay; worked examples with input vectors, real 74xx NAND gate delay variation with voltage/temperature, different mux implementations, input-vector dependence, conductor RC delay, and why CAD tools automate min/max path analysis under worst-case corners.
- Glitches/hazards: when a single input transition reaches the output through fast and slow paths; glitch duration intuition (tpd - tcd), hazard-free logic costs area/energy vs dynamic power from glitches, and why Moore machines are preferred over Mealy to stop glitch propagation.
- Sequential timing: setup time, hold time, aperture time, metastability (RS latch example), flip-flop tccq/tpcq, register-to-register paths, setup constraint Tclk ≥ tpcq + tpd + tsetup (clock period, critical path, sequencing overhead), hold constraint tccq + tcd ≥ thold (independent of clock period), worked numeric example (215 ps, buffer insertion to fix hold violation).
- Clock skew: clock network delay differences, Alpha chip example, effective setup/hold equations with skew, H-tree clock distribution, keeping logic off the clock path, PLLs for frequency division.
- Verification overview: simulation, formal verification (SAT solvers), HDL timing simulators (Vivado), transistor-level SPICE; ~70% of processor design time; functional equivalence between HDL and synthesized netlist; design flow roles (synthesis guarantees logic equivalence, timing tools check constraints).
- Testbench methodology: DUT, golden/reference model, testbench not synthesizable; Verilog testbench constructs (`initial`, `#10`, `$display`, generated clock); manual, self-checking, file test-vector and automatic golden-model testbenches with pros/cons, error counting, coverage, and the impossibility of exhaustive testing (32-bit adder 2^64 cases ≈ 58.5 years at 1 test/ns).
- Timing verification and closure: annotated `#` delays, post-synthesis simulation with min/typical/max cell delays, SPICE/HS-SPICE, EDA tools (Vivado, Synopsys, Cadence), timing reports, iterative fixing (re-run heuristics, synthesis/place-and-route options, manual path simplification, Mealy→Moore, adding registers / pipelining), and two design principles: balance combinational delays across register stages and optimize for typical cases (bread-and-butter) without overloading rare cases.

# L2 detail

- `#L1-L7` — Welcome, reading reminders, and transition to timing and verification; preview of next week's move to microarchitecture and von Neumann basics.
- `#L8-L35` — Why ideal zero-delay logic fails in reality: buffer/NOT waveforms, RC charging of capacitance, resistance, rise/fall and NAND pull-up/pull-down asymmetry, temperature/voltage/aging effects, and definitions of contamination versus propagation delay.
- `#L36-L48` — Waveform notation and longest/shortest path analysis on a small AND-OR-AND circuit: propagation delay along the critical path vs contamination delay along the shortest path.
- `#L49-L56` — Worked timing examples with a concrete input vector (a=1,b=1,c=0,d=1), tracing how changing input a propagates along the critical path while changing d affects the output fastest.
- `#L57-L66` — Real gate delay data: 74xx-series NAND chip delay varying with supply voltage and temperature, comparison of 4:1 mux implementations (SOP vs tri-state vs 2:1 mux tree), and input-vector dependence.
- `#L67-L92` — Why min/max path analysis is hard: false paths, multiple routes, differing instances and conductor RC delays, worst-case corner design and its inefficiencies, automation by CAD tools, plus Q&A on conductors and transistor aging.
- `#L93-L121` — Glitches: how fast and slow paths produce a 1→0→1 output pulse, hazard examples and timing intuition, removing hazards with extra logic (trade-off with area/energy/dynamic power), whether glitches matter, and Moore vs Mealy glitch propagation in chained FSMs.
- `#L122-L161` — Sequential timing fundamentals: D flip-flop sampling, setup/hold/aperture windows, metastability and RS-latch analogy, flip-flop contamination/propagation delays (tccq/tpcq), and conservative delay definitions.
- `#L162-L185` — Register-to-register timing: combinational logic between R1 and R2, setup and hold violations, derived clock period constraint, sequencing overhead, and why slowing the clock fixes setup but not hold.
- `#L186-L222` — Setup and hold equations in detail, critical path determining fmax, worked numerical example (tpcq+tpd+tsetup = 215 ps, hold 55 ps < 70 ps), fixing hold violations by inserting buffers, and break.
- `#L223-L246` — Clock skew: clock network delay, real Alpha processor skew map, effective setup and hold with skew, H-tree and clock network design, avoiding logic on clock signals, and PLLs/FPGA clock selection.
- `#L247-L274` — Verification landscape: functionality vs timing, simulation/formal/HDL/SPICE tools, 70% design-time statistic, functional equivalence between HDL and synthesized gates, synthesis tools and their guarantees, designer responsibilities.
- `#L275-L296` — Testbench basics: DUT, reference/golden model idea, testbench-only constructs and non-synthesizability, three testbench types, and Verilog testbench syntax (`initial`, `#` delays, `$display`) with the first simple manual testbench.
- `#L297-L331` — Testbench styles: simple manual (pros/cons), self-checking with expected values, and file-based test vectors with generated testbench clock, `$readmem`-style loading, expected-output comparison and error counting.
- `#L332-L353` — Golden/reference model and automatic comparison testbench, coverage and scalability, separation of developer roles, exhaustive testing impossibility for a 32-bit adder (2^64 vectors ≈ 58.5 years), and alternative verification approaches.
- `#L354-L365` — Timing verification approaches: `#` delays in simulation, post-synthesis simulation with annotated min/typical/max delays, SPICE-level simulation, FPGA/ASIC EDA tools, user-set constraints (clock, skew), and timing reports.
- `#L366-L389` — Fixing timing violations: iterative tool re-runs and heuristics, placement/routing options, manual path optimization, Mealy-to-Moore conversion, splitting long paths with registers (pipelining), balancing stage delays, and the bread-and-butter (typical-case) design principle; course wrap-up for the digital design half.
