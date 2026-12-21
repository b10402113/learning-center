---
source: sources/onur-computer-architecture/20261221/course/2025-07-31-Digital Design & Comp. Arch_ L29_ Problem Solving IV (Spring 2025).txt
source_type: text
source_lines: 993
status: absorbed
absorbed_at: 2026-12-21
created: 2026-12-21
updated: 2026-12-21
---

# L1 overview

- Solves a Boolean logic exam: expands minterms into an SOP expression and simplifies it by factoring common terms (warning that Karnaugh maps were not covered), then converts a formula entirely into NOR gates using double negation, De Morgan's law, and idempotent AND/OR tricks.
- Fills in five missing Verilog tokens (output reg declaration, reg signal, case default, non-blocking assignments) and traces a two-always-block sequential circuit (state toggle and up/down counter output) over 16 clock cycles.
- Simplifies a Mealy FSM by removing unreachable states (C, then D), traces LSB-first input inversion behavior, and designs a Moore FSM that outputs 1 when a serial MSB-first binary number is divisible by 8.
- Classifies common processor features as ISA (memory space, SIMD support, endianness, page size, cache flush, branch hints) versus microarchitecture (fetch width, non-programmable registers, ALU count, register ports, cache geometry, pipeline stages, prefetcher behavior) when choosing between two manuals.
- Computes CPI (4.4 then 8.4 after latency increase), compares P1/P2 via execution time (P2 ~1.05x faster), and uses Amdahl's law to choose between ALU (1.25x) and asymmetric LSU optimization.
- Works a 5-stage pipeline with compiler-inserted NOPs vs. hardware interlocking: schedules loads/add/store/subi/branch, computes 1330 vs. 830 cycles, and discusses branch-delay/NOP ambiguity.
- Reconstructs a Tomasulo dataflow graph from RAT/reservation-station snapshots (tags L, F, A, B) and writes the five-instruction program order.
- Computes SIMD utilization for two GPU code segments with warp size 32: derives formulas for J<5 and J between 5 and 9 for both code variants, identifies J=9 as equal utilization, and compares speed.
- Evaluates branch misprediction rates for always-taken, single global 2-bit saturating counter, and per-branch 2-bit counters on five branches over 1,000 iterations.
- Reverse-engineers a cache from three back-to-back access sequences and hit rates: concludes 16-byte blocks, 2-way associativity, FIFO replacement, and chooses two addresses (e.g., 2048 then 0) to distinguish 4 KB from 8 KB capacity.
- Explains the run-ahead execution bug question (dropping every other run-ahead instruction still preserves correctness because nothing commits) and schedules a 4x4 systolic array performing convolution with multiple kernels.

# L2 detail

- `#L1-L93` — Boolean minterm SOP simplification by common-term factoring, then conversion to all-NOR gates via simplification, double negation, De Morgan, and self-AND/OR, with step-by-step work for each subterm.
- `#L94-L149` — Verilog fill-in-the-blank: `output reg` for O_data driven in an always block, 32-bit `reg` enval, `default` case item (rejecting illegal 2-bit binary/hex literals), and non-blocking `<=` reset/update assignments.
- `#L150-L221` — Verilog trace of a sequential circuit: `&out` condition, state toggle, up/down 2-bit counter `myreg`, parallel always-block semantics, 16-cycle output pattern (0,1,2,3,0,3,2,3,0...), and multiple-driver warning Q&A.
- `#L222-L285` — FSM: removes unreachable C then D, draws reduced Mealy machine, traces LSB-first input with post-first-one inversion, and designs 4-state Moore FSM detecting divisibility by 8 (last three bits zero) with reset/output assignment.
- `#L286-L317` — ISA vs. microarchitecture manual question: reasons from the programmer contract for memory locations, fetch width, branch hints, register counts, non-programmable registers, SIMD, ALUs, physical register ports, endianness, page size, coherence, cache flush, pipeline stages, and prefetchers.
- `#L318-L379` — Performance evaluation: CPI weighted sum (4.4), CPI with +4 latency (8.4), execution-time comparison with doubled frequency (P2 1.05x faster), and Amdahl's-law comparison of ALU vs. LSU optimizations (ALU 1.25x chosen).
- `#L380-L451` — Five-stage pipeline machines A and B: builds first-iteration timelines, inserts NOPs for load-use and add/store dependencies in A, computes 13*100+3=1330 cycles vs. 8*100+3=830 cycles in B, and addresses branch bubble and instruction-reordering ambiguity.
- `#L452-L547` — Tomasulo exercise: system parameters (2-entry add RS, 3-entry mul RS, pipelined units, broadcasting, RAT), derives dataflow nodes (add R4+R7→R3, add R1+R2→R8, mul R3×R2→R5, mul R4×R5→R4, mul R6+R3→R9), and writes the five-instruction sequence in program order.
- `#L548-L665` — GPU SIMD utilization: 32 warps from 1024 threads, code 1 utilization 7/8 for J=0, code 2 100%, then derives piecewise utilization formulas for J=0..4 and J=5..9 for both codes, finds equality at J=9, and compares expected runtime.
- `#L666-L780` — Branch prediction with five branches and 1000 iterations: always-taken misprediction counts, detailed global 2-bit counter trace segmented by I ranges (0–249, 250–499, 500–999) totaling mispredictions, and easier per-branch 2-bit counter analysis.
- `#L781-L927` — Cache reverse engineering: tests block sizes to find 16 bytes, eliminates 8-way and 4-way associativity across 4 KB/8 KB, distinguishes LRU vs. FIFO via sequence 3, determines state of set 0, and selects 2048 then 0 to expose capacity; includes a brief correction at lines 929–931 to the SIMD equation (J-4).
- `#L928-L945` — Runahead execution bug question: a buggy processor dropping every other run-ahead instruction can still finish correctly (nothing commits) and can be faster (skips to dependent memory ops) or slower (misses useful prefetches), but never produces wrong results.
- `#L946-L993` — 4x4 systolic array convolution: PE MAC with north/west inputs propagating south/east, schedules input and weight values across cycles so rows compute dot products for multiple filters (A/B/C/D kernels), reusing propagated values and pipelining successive output elements.
