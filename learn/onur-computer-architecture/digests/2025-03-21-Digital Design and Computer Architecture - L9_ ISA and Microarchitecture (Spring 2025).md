---
source: sources/onur-computer-architecture/20261221/course/2025-03-21-Digital Design and Computer Architecture - L9_ ISA and Microarchitecture (Spring 2025).txt
source_type: text
source_lines: 1
status: absorbed
absorbed_at: 2026-12-21
created: 2026-12-21
updated: 2026-12-21
---

# L1 overview

- Finishes ISA topics: semantic gap (complex vs simple instructions/data types/addressing modes and the hardware-vs-software optimization burden) and the "level of indirection" principle (David Wheeler) as a way to change ISA trade-offs — examples include x86→ARM emulation on Apple Silicon, AMD/Intel secret micro-ops, NVIDIA Denver's ARM translation, and Transmeta's x86→VLIW Code Morphing.
- Register-count trade-off: more registers improve locality/register allocation but grow instruction encoding, register-file access time, area, and power; hints that out-of-order execution later separates architectural from physical registers via indirection.
- Questions the Von Neumann sequential-execution assumption by introducing the data-flow execution model: instructions fire when all operands (tokens) are ready, no program counter, inherently parallel; nodes are connected by arcs (true/false conditional node, relational nodes, copy/switch nodes, barrier synchronization, token "killer").
- Walks through a data-flow factorial program step by step (input n and constant 1, n>0 test, copy/switch, n×accumulator and n−1 decrement loop, token kill on false) and notes FPGAs/accelerators use graphical data-flow interfaces and that out-of-order CPUs internally convert sequential code into a data-flow graph.
- ISA vs microarchitecture: ISA is the contract (what the programmer/compiler assumes), microarchitecture is the hidden implementation; walks through a "car pedals vs engine" analogy and a "what belongs where" quiz (opcode/register count/PC in ISA; adder type, cycles per instruction, register-file ports, pipelining in microarchitecture), noting VLIW exposes scheduling.
- System/design-point trade-offs: power management (DVFS exposed to OS via ISA vs internal microarchitecture), hardware/software division of labor, workload evolution, extensibility (MMX/vector/matrix extensions), semantic gap and design-point definition — emphasizing indirection's cost in complexity and latency and the value of designing the whole hardware/software stack.
- Starts microarchitecture proper: architectural state AS → AS′ per instruction, programmer-invisible intermediate state, and the single-cycle machine (combinational logic, state at rising edge, clock period = critical path of slowest instruction, every instruction takes 1 CPI) vs the multi-cycle alternative (multiple clock edges per instruction, clock period chosen independently of worst instruction) and why the slowest instruction is single-cycle's Achilles' heel.

# L2 detail

- `#L1-L1` — One-line transcript of the full lecture: completion of ISA topics (semantic gap, complex vs simple instructions/data/addressing modes, costs for hardware vs software); the indirection principle and real examples (x86-on-ARM translation, secret micro-ops, NVIDIA Denver, Transmeta code morphing, virtual memory foreshadowing); the register-count trade-off; the data-flow execution model as an alternative to Von Neumann sequential processing (nodes, tokens, conditional/relational/barrier nodes, the factorial walkthrough, FPGA/data-flow links, out-of-order CPU connection); the ISA-versus-microarchitecture distinction with a quiz and design-point/power-management (DVFS) discussion; and the start of microarchitecture covering architectural state transitions, single-cycle vs multi-cycle machines, critical-path-driven clock period, and why single-cycle designs are impractical.
