---
source: sources/onur-computer-architecture/20261221/course/2025-07-18-Digital Design & Comp. Arch_ L26_ Problem Solving I (Spring 2025).txt
source_type: text
source_lines: 677
status: absorbed
absorbed_at: 2026-12-21
created: 2026-12-21
updated: 2026-12-21
---

# L1 overview

- Works through an exam FSM question: identifying a missing reset line/initial state, recognizing a Moore machine (output depends only on state), and stating the advantages of one-hot, binary, and output state encodings.
- Derives next-state and output Boolean equations for the same FSM under one-hot, binary (2-bit), and output encoding, then compares logic-gate and flip-flop counts to choose the smallest area.
- Walks through MIPS assembly for a Fibonacci function (stack save/restore, loop, `slti`, register conventions) and implements the x86 `rep movsb` instruction in MIPS, comparing code size and executed instruction counts.
- Solves two 5-stage pipeline problems contrasting a compiler-scheduled machine without interlocking against a hardware-forwarding machine, counting bubbles, reordered instructions, code size, and cycles per loop iteration (both ending at 129 cycles).
- Computes Tanner/Tomasulo hardware overhead: tag comparators per reservation-station entry (16), total tag comparators across reservation stations and the register alias table, minimum tag width (7 bits for 128 entries), RAT size, and total tag storage.
- Simulates Tomasulo out-of-order execution: reconstructs instruction sequences from reservation-station tags and RAT state, builds the timing diagram, and updates RAT/reservation stations at a given cycle.
- Covers Boolean logic (POS and SOP for 4-input functions on three-consecutive-ones and no-adjacent-equal-bits conditions) and an intuitive two-input XOR/AND circuit for the latter.
- Builds a dataflow-engine Fibonacci implementation step by step using compare, branch, copy, subtract, and add nodes, illustrating token firing and producer/consumer rules; finishes with scoreboarded pipelining cycle counts across four hardware configurations.

# L2 detail

- `#L1-L21` — Exam FSM question setup: missing reset line/initial state discussion, Moore vs. Mealy classification, and advantages of one-hot (less next-state logic), binary (fewer flip-flops), and output encodings (less output logic).
- `#L22-L83` — Builds the high-level truth table (current state, TA/TB inputs, 2-bit output, next state), then writes one-hot and 2-bit binary next-state/output Boolean equations.
- `#L84-L107` — Constructs an output encoding where each output bit is driven by a single state bit, derives its equations, and compares total area: 10 logic units/2 FFs versus 10 one-hot and 11+EXOR binary.
- `#L108-L149` — MIPS Fibonacci code walkthrough: stack save/restore of registers 16–18, `slti` loop bound, addition/shift of a and b, decrement, branch back, and discussion of register conventions and callee-saved registers.
- `#L150-L173` — Q&A on why saving callee-saved registers is a convention, what MIPS/LC3 material is examinable, and how instruction semantics are defined in the exam.
- `#L174-L199` — MIPS implementation of x86 `rep movsb`: byte-copy loop using registers 1/2/3 with increment/decrement; code size 28 bytes vs. 2 bytes; executed instruction count 6*ECX+1 and the ECX=0 edge case (1 instruction).
- `#L200-L275` — Two five-stage pipeline machines (no interlock+compiler scheduling vs. hardware forwarding with load only from WB), dependency diagram for load/store/addi/branch, reordering and bubble insertion, static code size (20 vs. 16 bytes), cycle counts, and which instructions stall/forward.
- `#L276-L323` — Tomasulo storage sizing: 8 functional units, 16-entry reservation stations, 32x64-bit registers; 16 tag comparators per RS entry, total comparators including RAT, 7-bit minimum tag for 128 entries, 72x32-bit RAT, and total tag bits.
- `#L324-L411` — First Tomasulo out-of-order exercise: reconstruct four instructions (MUL, ADD, ADD, MUL) from RAT/RS tags, simulate execution with 2-cycle add and 3-cycle multiply, and fill RAT/reservation-station state at end of cycle 12 (values 25/33/66).
- `#L412-L491` — Second Tomasulo exercise: deduce five instructions producing the before/after register-file values (10, 11, 21, 31, 310, 100, 410), trace them to cycle 8, and record RAT and reservation-station contents including tags and valid bits.
- `#L492-L527` — Boolean functions: truth table and product-of-sums for X (no three consecutive ones), sum-of-products for Y (no adjacent equal bits), and a two-input XOR/AND circuit for Y with a De Morgan justification.
- `#L528-L631` — Dataflow-engine Fibonacci: iterative design from n=0 and n=1 base cases to a general loop with compare/branch/copy/subtract/add nodes; token-by-token trace for n=2 and explanation of branch node semantics and constant token streams.
- `#L632-L677` — Pipelining homework cycle counting: non-pipelined 48 cycles, scoreboarded five adders/five multipliers without forwarding (28 cycles), with forwarding (saves cycles), single adder/multiplier variants (34 and 29 cycles), plus fetch/decode bottleneck discussion.
