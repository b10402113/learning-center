---
source: sources/onur-computer-architecture/20261221/course/2025-08-01-Digital Design and Comp. Arch. - L31_ Problem Solving VI (Spring 2025).txt
source_type: text
source_lines: 735
status: absorbed
absorbed_at: 2026-12-21
created: 2026-12-21
updated: 2026-12-21
---

# L1 overview

- Works a Boolean exam: fills a truth table for factorial (0,1,2 true) and divisible-by-4 outputs, derives and simplifies SOP expressions, and implements the factorial output using only NOR gates via double negation, De Morgan, and self-NOR for inversion.
- Designs a two-output Moore FSM for a "polyun" transit controller with passenger-count states (idle0/idle1/transit/unload2/unload1/emergency), doors A/B, reset and over-full/falling-out rules, then converts it to a Mealy FSM where a bell rings on door changes and in emergency.
- Another ISA-vs-microarchitecture item list (branch predictor, register bits, fetch width, register ratios, ALU count, issue width, SIMD, cache replacement, data bus, addressable memory, execution cycles, OS-selectable replacement policy, register ports, prefetcher config, L3 banks).
- Traces a Verilog "mystery module" using bit-indexed chunk extraction/sign handling over 10 cycles, and fills five blanks choosing output vs. reg vs. input, binary/decimal literal syntax, reduction AND, and reduction OR.
- Answers 15 memory-hierarchy true/false statements (DRAM energy, wordline/bitline scaling, destructive DRAM reads, PCM cost/endurance, locality, bank conflicts, TLB/page tables, virtual-memory translation path) and explains performance evaluation with weighted speedup, shared-resource slowdown, and which techniques explain baseline vs. "awesome" speedups.
- Reconstructs a Tomasulo dataflow graph from RAT/reservation-station snapshots (tags Z, X, Y, T), identifies the five-instruction program (adds/multiplies with R3/R5/R7 overwrite), and writes program order.
- Computes SIMD utilization for a 1024-thread, 32-thread-warp GPU kernel: 32 warps, solves for body length k from 11/32 utilization (k=7), and handles a second conditional including I<512 (k=4).
- Solves branch prediction on a multi-stage in-order pipeline: derives stages P=10 and branch stall D=6 from cycle tables for R1=2 and 4, then checks static, last-time, BTFNT, and backward-not-taken predictors against one correct prediction in four.
- Evaluates prefetchers on an access pattern a, a+1, a+9, a+10: stride prefetcher coverage 0 (no constant stride), next-2 prefetcher coverage ~50% and 3/2 bandwidth overhead, and n=8 achieves 100% coverage with 9/2 overhead.
- Reverse-engineers cache associativity for an 8-block, 4-byte-block FIFO cache by simulating 1/2/4/8-way states after five accesses and choosing addresses 0,8,16 to produce unique hit rates; also identifies the miss among follow-up addresses (28).
- Reverse-engineers a five-stage pipeline: ALU latencies (add 1, mul 3), forwarding exists from WB→EX, variable decode length explained by 1 vs. 2 register reads, minimum 1 read/1 write port, adding a read port cuts 16 to 13 cycles (16/13 speedup), and adding MEM→EX forwarding reaches 15 cycles.

# L2 detail

- `#L1-L45` — Boolean logic: truth table for factorial and divisible-by-4 outputs, SOP simplification using common factors (B+B'=1), and converting the simplified factorial expression to all-NOR gates using double negation, De Morgan, and C NOR C inversion tricks.
- `#L46-L151` — FSM design: Moore polyun controller with state outputs for doors A/B (idle 10, transit 00, unload 00, emergency 11), counter state logic for enter/leave/arrive/overfull/fall conditions, reset state, assumed self-loops; then a Mealy version with bell output 1 on door open/close transitions and constant ringing in emergency.
- `#L152-L171` — ISA vs. microarchitecture classification of processor features (predictors, instruction encodings, fetch/issue width, register counts, ALUs, SIMD, cache replacement, bus width, addressable memory, execution cycles, OS-selectable policy, physical register ports, prefetcher registers, L3 banks).
- `#L172-L255` — Verilog trace: posedge block with enable, 3-bit index vR1, 8-bit chunk extraction from in1, add/sub based on in2 bit, index wrap at 8, output register value sequence; then five blanks for `output`, `reg`, decimal vs. illegal literals, `&data` reduction, and `|state` reduction.
- `#L256-L387` — Memory/system true/false with reasoning: DRAM vs. register energy, wire length vs. access time, DRAM destructive read, PCM cost, technology mix, locality, block size, banking concurrency, row conflicts vs. row hits, PCM nonvolatility, hypothetical unconstrained system, page tables, translation on critical path, virtual memory and manager effort; plus weighted speedup and qualitative "awesome memory" performance question identifying the impossible technique (perfect branch predictor).
- `#L388-L511` — Tomasulo: system definition and rules (fetch/decode/WB one per cycle, add unit 2 stages with 2-entry RS, mul unit 4 stages with 3-entry RS, tag broadcast, allocation order, RS deallocation), dataflow graph (R1+R2→R8 tag Z, add R4+R7→R3, mul R3×R2→R5 tag X, mul R5×R7→R7 tag Y, mul R6×R3→R9 tag T), and valid program order constraints.
- `#L512-L543` — GPU SIMD utilization: 1024 threads → 32 warps; derive utilization equation for i mod 16 = 0 condition (solve k=7); second question with I<512 splits first 16 divergent warps from last 16 uniform warps (solve k=4).
- `#L544-L575` — Branch prediction pipeline: formula cycles = P + N - 1 + D*B, solve P=10 and stall D=6 from table; for R1=4 outcome sequence taken,taken,taken,not-taken with 3 mispredictions, check always-not-taken (yes), last-time (no), BTFNT (no), backward-not-taken (yes).
- `#L576-L623` — Prefetch bonus: alternating stride pattern a, a+1, a+9, a+10; stride prefetcher recognizing constant stride issues no prefetches (coverage 0%); next-n prefetcher with n=2 gives 50% coverage and 3/2 bandwidth overhead (duplicate prefetch requests merged); n=8 gives 100% coverage and 9/2 overhead.
- `#L624-L673` — Cache reverse engineering: FIFO, 8 blocks, 4-byte block; state after addresses 2,9,16,25,33 under 1/2/4/8-way; probe with 0,8,16 yields unique hit rates (2/3, 1/3, 0, 3/3) mapping to associativity; follow-up accesses 32,0,8,28 and identifying 28 as miss.
- `#L674-L735` — Pipeline reverse engineering: ALU add 1/mul 3 cycle latency, forwarding observed WB→EX for instruction 5, variable decode latency (2 cycles for two register reads, 1 for immediate or forwarded), minimum one read and one write port, adding a read port reduces 16→13 cycles (speedup 16/13), adding MEM→EX forwarding gives 15 cycles (16/15), plus in-order stall explanation.
