---
source: sources/onur-computer-architecture/20261221/course/2025-04-18-Digital Design and Computer Arch. - L17_ VLIW and Systolic Array Architectures (Spring 2025).txt
source_type: text
source_lines: 457
status: absorbed
absorbed_at: 2026-12-21
created: 2026-12-21
updated: 2026-12-21
---

# L1 overview

- Contrasts hardware-scheduled superscalar/out-of-order execution with VLIW, where the compiler statically packs independent operations into one very long instruction word and hardware does no dependence checking.
- Explains VLIW bundle execution (e.g. ELI-512, Fisher's "smart compiler and dumb machine"), lockstep execution, NOP insertion, and why variable-latency loads and static schedules tied to the microarchitecture are VLIW's Achilles' heel.
- Traces VLIW history: Fisher and Rau startups, Transmeta's x86-to-VLIW code morphing, Intel IA-64/Itanium's partial VLIW with explicit dependence bits, and DSP/embedded success.
- Details key compiler techniques enabled by VLIW: trace scheduling with bookkeeping/makeup code, superblocks with tail duplication and single entry, and common subexpression elimination across the optimized path.
- Notes profile-guided optimization and dynamic binary translation/code optimization (Transmeta, NVIDIA, Apple) as lasting VLIW legacies.
- Introduces systolic arrays as a special-purpose, processor-centric execution model by H.T. Kung: chaining simple processing elements so data flows through them, improving computation-to-I/O balance and removing instruction overhead.
- Uses convolution (and CNN/AlexNet motivation) and matrix multiplication to show how multiply-accumulate PEs, staggered input timing, and 2D arrays compute dot products with no instructions.
- Generalizes systolic arrays to multidimensional arrays, local memory, adaptive weights, and pipeline-parallel "stage execution"; lists efficiency/bandwidth advantages and specialization downsides.

# L2 detail

- `#L1-L27` — Course logistics, overview of the lecture (VLIW and systolic arrays), and review of superscalar execution, hardware dependence checking, and instruction reordering.
- `#L28-L52` — Core VLIW idea: compiler packs independent operations into a bundle, hardware executes them concurrently with no dependence checking; heterogeneous PEs, static alignment, ELI-512 (512-bit, 16 MIPS ops), Fisher's paper.
- `#L53-L78` — Purest VLIW characteristics: multiple functional units, lockstep all-or-nothing execution, compiler scheduling horizontally and vertically, NOPs on failure, and the variable-latency load problem/cache miss stall.
- `#L79-L115` — History: Fisher's "a smart compiler and a dumb machine," similarity to RISC philosophy, why simple hardware (verification cost, power, frequency), statically predictable latencies, multiplication shortcuts, Fisher/Rau startups, Transmeta Crusoe, DSPs, Intel IA-64 with explicit dependency bits.
- `#L116-L142` — Trade-offs: advantages (no dynamic scheduling/renaming/alignment hardware) versus disadvantages (complex compiler, NOPs and code bloat, microarchitecture-coupled recompilation, lockstep stalls), and why VLIW failed for general-purpose CPUs.
- `#L143-L164` — Why VLIW mattered: compiler optimizations adopted broadly, trace scheduling on a frequently executed path with undo/makeup code, and the 1993 superblock idea with single entry and multiple exits.
- `#L165-L198` — Superblock example: probability-annotated CFG, side entries, tail duplication of a block (F), common subexpression elimination replacing a multiply with a move, and references to hyperblocks.
- `#L199-L222` — Compiler difficulty with memory dependence and latency, Ellis's compiler, ISA translation (virtual to implementation ISA), Transmeta code morphing, and hardware micro-op translation.
- `#L223-L236` — After the break: profile-guided optimization and its dependence on representative inputs, dynamic code optimizer feedback, and hardware-assisted profiling (Transmeta, NVIDIA, Apple).
- `#L237-L256` — Instructor's research group and bachelor/seminar opportunities; in-memory computing and student research examples.
- `#L257-L310` — Transition to memory-centric paradigms (processing-in-memory), then systolic arrays: processor-centric but special-purpose, H.T. Kung, motivation (simple regular hardware, high concurrency, balanced compute/IO, 1970s), PE chaining and the blood/cells analogy.
- `#L311-L328` — Systolic analogy and why it differs from classical instruction pipelining: PEs process different data elements, arrays can be multidimensional, local memory and kernels possible.
- `#L329-L368` — Convolution: mathematical definition, image filtering, CNN layers, matrix-multiplication formulation, AlexNet/ImageNet history and deeper CNNs.
- `#L369-L402` — Executing polynomial/convolution on a systolic array: multiply-accumulate PE, weight storage, staggered inputs every other cycle, output timing, and separate multiply/add stages for throughput.
- `#L403-L420` — Systolic 3x3 matrix multiplication: PE with M, N, R and pass-through P/Q, time-staggered A and B inputs, accumulating dot products into result cells.
- `#L421-L457` — Multidimensional/combined systolic arrays and least-squares example; advantages (bandwidth balance, no instruction fetch/decode overhead) and specialization downside; generalization to PEs with memory/instruction/kernels and pipeline-parallel stage execution; video processing example and closing.
