---
source: sources/onur-computer-architecture/20261221/course/2025-07-31-Digital Design & Comp. Arch. - L30_ Problem Solving V (Spring 2025).txt
source_type: text
source_lines: 985
status: absorbed
absorbed_at: 2026-12-21
created: 2026-12-21
updated: 2026-12-21
---

# L1 overview

- Solves Spring 2020 exam problems starting with Boolean minimization: rewrites an expression using only NAND via double negation, and factors a four-variable SOP to a minimal formula.
- Analyzes Verilog code: explains why incomplete case assignments infer a latch (sequential circuit), adds a clocked state register to fix a divide-by-3 FSM, and traces non-blocking assignment semantics; finds wire/always/multiple-driver/assign-to-reg syntax errors.
- Designs a Moore FSM detecting the 0-1-1 bit pattern with reset assumption x=0, classifies/simplifies a Mealy FSM by removing unreachable states, and recognizes it detects 0→1 and 1→0 edges.
- Distinguishes ISA vs. microarchitecture manual content (ALU multiply algorithm, PC width, branch penalties, TLB flush, reorder buffer, fetch width, SIMD, MMIO, non-programmable registers, cache replacement, scheduling, system calls, addressable memory).
- Repeats performance evaluation: CPI 6.0, P2 CPI 7.9 with doubled clock, speedup 1.52x, and uses Amdahl's law to choose faster memory unit (1.25x) over branch unit (1.08x).
- Reverse-engineers a pipelined machine from a execution timeline: deduces E3→E1 and condition forwarding, hardware interlocking, inserts NOPs for software interlocking, and computes cycle T=682 and dynamic instruction N=390 for a 98-iteration loop.
- Walks through a Tomasulo reverse-engineering problem from an execution diagram: infers cache hit/miss latency (1/8 cycles), unknown cache line size, reservation-station entries, ALU count/pipelining, branch prediction, branch-resolution stage, and reconstructs the original program with squashed wrong-path instructions.
- Computes SIMD utilization for a 4096-thread, 64-thread-warp GPU kernel with two ifs: 64 warps, inference from 134/320 that 2 of every 64 B values are less-than and others equal, 100% conditions, and minimum utilization 132/384.
- Reverse-engineers a 128-byte-block, 4-way, LRU cache from two back-to-back sequences and designs a 3-address probe (8k, x, y) with x an odd multiple of 1k to distinguish 4 KB vs. 8 KB caches.
- Works branch prediction on a 15-stage pipeline with 15-cycle stalls: resolves branches at stage 5 (4 bubbles), counts 98 instructions and 36 branches in nested loops, derives 6 mispredictions, and tests static/last-time/BTFNT/2-bit counter predictors.
- Solves VLIW scheduling: lists design goals (reduce hardware complexity and dependency checking), schedules 12 short instructions into four-slot long instructions respecting latencies and dependencies (finishing in 13 cycles), and computes slot utilization 12/(13×4)≈23.1%.

# L2 detail

- `#L1-L17` — Boolean circuit minimization: converts a formula to all-NAND using double negation, and expands/factors minterms to simplify a four-variable SOP expression.
- `#L18-L53` — Verilog sequential vs. combinational: incomplete case statement infers latch; divide-by-3 FSM is missing the clocked current-state register and needs a posedge-reset always block.
- `#L54-L91` — Verilog simulation with sensitivity list on `sel`: step 1 computes temp=1 and out=0 using non-blocking semantics; step 2 changing B has no effect; identifies wire assigned in always, multiple drivers on tmp, and `assign` to a reg.
- `#L92-L131` — FSM design: Moore detector for pattern 011 starting from assumed implicit 0; classifies given FSM as Mealy, removes unreachable state and redundant S1 to minimize states, and identifies edge-detection purpose.
- `#L132-L167` — ISA vs. microarchitecture manual selection across 15 features, reasoning from the programmer contract and preferring the cheaper ISA manual when both apply.
- `#L168-L207` — Performance evaluation: weighted CPI (6.0), new P2 CPI with added latencies (7.9), execution-time speedup with doubled frequency (1.52x), and Amdahl's law comparison of branch (1.08x) vs. memory (1.25x) optimizations.
- `#L208-L295` — Pipeline reverse engineering: derives E3→E1 and condition-register forwarding paths, confirms hardware interlocking from stalls/no NOPs, rewrites timeline with NOPs for software interlocking, computes T=682 cycles for R1=98 and N=390 dynamic instructions over 98 iterations, including branch-target assumption discussion.
- `#L296-L573` — Tomasulo exam walkthrough: reads system description (four stages, ALU vs. memory units, reservation stations, cache-miss stalls, squashed instructions), infers hit latency 1, miss latency 8, unknown line size, RS size/ALU count (two in flight or two ALUs), ALU pipelining, branch prediction, W-stage resolution, and reconstructs the program including wrong-path mul/store and branch target LB1.
- `#L574-L639` — GPU SIMD utilization (64-thread warps, 4096 iterations): 64 warps; from utilization 134/320 deduces only five instructions execute and 2 of every 64 B values are below the threshold (others equal); lists three ways to achieve 100%; derives minimum utilization 132/384 with one thread per divergent path.
- `#L640-L697` — Cache reverse engineering: identifies 128-byte block size by hit counts, rules out 1-way/2-way/8-way associativity to conclude 4-way, tests FIFO vs. LRU using second-sequence hits (LRU), and designs probe sequence 8k, x (odd multiple of 1k), y=32k to distinguish 4 KB vs. 8 KB capacity.
- `#L698-L813` — Branch prediction on a 15-stage pipeline: derives total cycles = 15+N-1 + bubbles*branches, finds 4 bubbles ⇒ resolution at stage 5; counts 98 instructions and 36 conditional branches in nested 5-iteration loops; infers 6 mispredictions from 136 cycles and evaluates always-taken/not-taken, last-time, backward-taken/forward-not-taken, and 2-bit counter predictors (local/global, strong/weak start).
- `#L814-L985` — VLIW: identifies design goals (hardware complexity, dependency-checking simplification), explains fully pipelined functional units and latencies (load 3, int add 2, float add 4, branch 1), schedules 12 instructions into four-slot VLIW bundles with dependency tracking, shows instruction 8 has two valid slots, and computes 13-cycle execution time and 12/52 ≈ 23.1% slot utilization.
