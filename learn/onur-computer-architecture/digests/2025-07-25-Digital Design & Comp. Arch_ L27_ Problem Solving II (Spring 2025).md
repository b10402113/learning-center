---
source: sources/onur-computer-architecture/20261221/course/2025-07-25-Digital Design & Comp. Arch_ L27_ Problem Solving II (Spring 2025).txt
source_type: text
source_lines: 753
status: absorbed
absorbed_at: 2026-12-21
created: 2026-12-21
updated: 2026-12-21
---

# L1 overview

- Opens with a 15-item classification quiz separating instruction set architecture (ISA) choices from microarchitectural design decisions such as cache organization, ALU multiplication algorithm, and decode width.
- Reverse-engineers a pipelined processor's timeline from a code listing: finds forwarding paths (E3→E1, M→E1, E3→condition registers), identifies hardware interlocking, and computes cycle T, dynamic instruction count N, and total execution cycles for a loop.
- Reviews memory technology true/false statements covering SRAM vs. DRAM, PCM read/write asymmetry, bit lines, virtual memory, TLB, page faults, and bank-level parallelism.
- Simplifies a four-state FSM to two states and designs a minimal Moore FSM that detects the 0-0-1-1 pattern, including reset behavior and state definitions.
- Solves vector processing problems: determines minimum banks to avoid stalls for each stride (100 for odd, 101 for even), translates a C loop to vector assembly with mask registers, and counts execution cycles (1822) under bank conflicts.
- Works Boolean/performance/systolic-array questions: SOP and minimization for Fibonacci-number and >3 detectors, two-input NAND implementation, CPI and speedup calculations (P2 1.25x faster), and scheduling a 2x2 systolic matrix multiply plus scaling to 4x4 (19 cycles).
- Covers VLIW static scheduling (7 operations in 5 cycles, 5n loop time) and cache reverse engineering: distinguishing direct-mapped, 2-way, and fully associative 4-block caches with two extra accesses, LRU vs. MRU behavior, and identifying stride vs. next-block prefetchers from coverage/accuracy metrics.
- Ends with Verilog exam questions: tracing a Fibonacci-output module for 10 cycles and finding declaration/syntax/logic bugs in a 2D character-movement module.

# L2 detail

- `#L1-L17` — Intro and ISA vs. microarchitecture classification of 15 statements (immediate width, ALU multiply algorithm, register index bits, cache size/org, prefetch hints, datatypes, coherence, bus width, memory scheduling, instruction encoding, rename logic, decode width, miss latency, PC width).
- `#L18-L71` — Pipeline reverse-engineering part A: marks register dependencies in the code and derives forwarding paths from the execution timeline (E3→E1, M→E1, E3→condition registers) with cycle evidence.
- `#L72-L101` — Identifies hardware interlocking from the absence of compiler-inserted bubbles; analyzes a snapshot at cycle T and computes that the loop has iterated to R1=124, with different first-iteration vs. later-iteration cycle counts.
- `#L102-L135` — Computes dynamic instruction count n=51 for the snapshot loop and total execution time of the assembly (using first iteration 19 cycles, later iterations 10 cycles, final instruction).
- `#L136-L173` — Memory technology true/false: DRAM latency vs. register file, SRAM main memory, power per cell, DRAM read/write speed, PCM read/write and non-volatility, endurance caveat, streaming locality, bank conflicts, TLB, virtual memory benefits, page faults, and TLB reach (4 KB × 1024 = 4 MB).
- `#L174-L213` — FSM simplification: builds state transition table for states A–D, shows A/B/D equivalent, reduces to a two-state machine with state X and C, where output is inverted input.
- `#L214-L245` — Moore FSM design to detect 0-0-1-1: minimal states (reset/xxx1, 10, 00, 001, 0011) with output assigned per state, reset assumes input has been high, and transitions for all input cases.
- `#L246-L327` — Vector machine setup: VLD/VST semantics, vector registers, banks and interleaving, row-buffer size/latency (100 miss, 50 hit), stride definition; derives minimum banks per stride (100 odd, 101 even).
- `#L328-L371` — Translates a 46-iteration C loop to vector assembly: configure stride and vector length, VLD A and B, compare-to-zero, mask setup via LDM, conditional VST for true path, VNOT for else path, shift-right, multiply, add, and store result.
- `#L372-L421` — Computes vector code execution cycles with 8 banks and A/B in different rows: 455-cycle loads/stores, operations hidden behind memory latency, critical path totals 1822 cycles.
- `#L422-L465` — Combinational circuit truth table for Fibonacci-number and greater-than-3 outputs; SOP expression, Boolean minimization, and two-input NAND-gate implementation of A+B.
- `#L466-L505` — Performance evaluation: CPI of P1 (4.4), CPI of P2 with doubled frequency and +4-cycle latencies (8.4), execution-time speedup (P2 1.25x), and comparison of ALU vs. LSU latency optimizations.
- `#L506-L573` — 2x2 systolic array matrix multiplication: PE MAC/propagation behavior, cycle-by-cycle input scheduling for C = A×B, and extension to 4x4 matrices taking 19 cycles.
- `#L574-L607` — VLIW compilation: schedules seven operations across load/add/mul/branch units in five cycles with NOPs, computes useful-operation ratio 7/5 and loop execution time 5n.
- `#L608-L659` — Cache reverse engineering: three 4-block configurations (direct-mapped, 2-way, fully associative), traces addresses 0,2,4, shows accesses 0 then 2 distinguish hit rates 100%/50%/0%, maps configurations, and explains why MRU replacement prevents identification.
- `#L660-L677` — Prefetcher identification from coverage/accuracy tables: stride prefetcher (M2, waits for second access, one less request) vs. next-block and fourth-next-block prefetchers; parity argument rules out next-block for M1.
- `#L678-L753` — Verilog questions: traces a module outputting Fibonacci numbers for 10 cycles (var4 counts 0..9, output 55 at index 9) and answers syntax/declaration/always-block choices for a 2D movement module while finding its missing no-movement guard bug.
