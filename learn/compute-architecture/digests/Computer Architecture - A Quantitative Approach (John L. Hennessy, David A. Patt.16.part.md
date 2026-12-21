---
source: sources/compute-architecture/20261221/supplement/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.16.part.txt
source_type: text
source_lines: 2018
part: 16
status: absorbed
absorbed_at: 2026-12-21
created: 2026-12-21
updated: 2026-12-21
---

# L1 overview

- Appendix A: Instruction Set Principles — Defines instruction set architecture (ISA) as the portion of the computer visible to the programmer or compiler writer, and surveys the design space: a taxonomy of stack, accumulator, and general-purpose register architectures; instruction-set measurements; the role of compilers; and a RISC-V case study. It concludes with fallacies, pitfalls, and a historical perspective. Appendix K is cross-referenced for other RISC architectures (MIPS, Power ISA, SPARC, Armv8), embedded RISC variants, and older architectures (80x86, IBM 360/370, VAX).

- A.2 Classifying Instruction Set Architectures — The basic differentiation is internal storage: stack, accumulator, or registers. GPR architectures split into register-memory and load-store (plus memory-memory), and nearly all architectures designed after 1980 use load-store GPRs because registers are faster than memory and easier for compilers to allocate. Figures A.1–A.4 compare operand locations, code for C = A + B, memory-operand/operand-count combinations, and the qualitative advantages of the three common GPR types.

- A.3 Memory Addressing — All instruction sets discussed are byte addressed with 8/16/32-bit (and usually 64-bit) accesses; little-endian and big-endian conventions order bytes in a word, and alignment (A mod s = 0) avoids multiple memory accesses. Addressing modes specify constants, registers, and memory locations, with the effective address produced by the mode. Measurements on VAX and Alpha programs show that displacement and immediate modes dominate (address modes coverage 75%–99%), with widely distributed displacement values and a recommendation of 12–16-bit displacements and 8–16-bit immediates.

- A.4 Type and Size of Operands — Operand type is usually encoded in the opcode rather than tagged by hardware. Common types are 8-bit character, 16-bit half word, 32-bit word/single-precision floating point, and 64-bit double-precision floating point; integers use two's complement, characters use ASCII or Unicode, and business architectures add packed decimal. Figure A.11 shows byte accesses dominate integer programs while double-word accesses dominate floating-point programs, and register-narrow accesses are rare.

- A.5 Operations in the Instruction Set — Operators fall into categories such as arithmetic/logical, data transfer, control flow, system, floating point, decimal, string, and graphics (Figure A.12). Simple operations dominate execution: the top 10 simple 80x86 instructions account for 96% of instructions executed in SPECint92 integer programs (Figure A.13).

- A.6 Instructions for Control Flow — Control flow changes are conditional branches, jumps, procedure calls, and returns, with conditional branches dominating. PC-relative addressing gives position independence and fewer bits; register-indirect jumps support returns, case/switch, virtual functions, function pointers, and shared libraries. Branch displacement measurements show most branches go forward and short displacements suffice; comparisons are mostly simple and often against zero; procedure linkage uses a mix of caller and callee saving fixed by an ABI (Figures A.14–A.17).

- A.7 Encoding an Instruction Set — Instruction encoding must balance register/addressing-mode richness against program size and decode/pipeline simplicity. The three schemes are variable (80x86, VAX), fixed (RISC-V, ARM, MIPS, PowerPC, SPARC), and hybrid (RV32IC, IBM 360/370, microMIPS, Arm Thumb2); the trade-off is code density versus ease of decoding. Compressed RISC extensions use 16-bit formats for common instructions, while IBM CodePack compresses code in memory and decompresses in hardware.

- A.8 Cross-Cutting Issues: The Role of Compilers — An ISA is essentially a compiler target; modern compilers have multiple passes and face a phase-ordering problem because early decisions affect later register allocation and code generation. Register allocation via graph coloring works best with at least 16 general-purpose registers. Optimizations reduce executed instructions by roughly 25%–90%, and stack, global, and heap allocation with aliasing limits what can be kept in registers. The architect can help by providing regularity/orthogonality, primitives not solutions, simplified trade-offs, and compile-time constants, while SIMD multimedia instruction sets are criticized for ignoring these principles.

- A.9 Putting It All Together: The RISC-V Architecture — RISC-V is a free, open, load-store ISA with 32-bit and 64-bit bases plus optional extensions; the text uses RV64G (RV64IMAFD). RV64G has 32 64-bit GPRs (x0 hardwired to 0) and 32 FPRs, byte-addressable little-endian memory, 12-bit immediate/displacement fields, and fixed 32-bit instructions with R/I/S/U formats (plus SB/UJ variants). It supports load/store, register-register ALU with immediates, PC-relative branches and jumps, and IEEE 754 single/double floating point (Figures A.22–A.29).

- A.10 Fallacies and Pitfalls — Three pitfalls: designing high-level ISA features for language constructs (semantic clash, VAX CALLS overhead), innovating for code size without accounting for compilers (compiler choice changes code size by factors), and designing for one "typical" program. Fallacies: an architecture with flaws cannot succeed (80x86 succeeded through binary compatibility, Moore's Law, and hardware translation) and one can design a flawless architecture (VAX code-size focus, delayed branch, address-space limits).

- A.11 Concluding Remarks — The history of ISA thought moved from 1960s stack architectures, to 1970s high-level/VAX complexity, to 1980s load-store RISC simplicity. The 1990s brought 64-bit addresses, conditional moves, prefetch, multimedia support, and enhanced floating-point operations. Computer architecture now covers the full system rather than instruction-set definition alone.

- A.12 Historical Perspective and References — Points readers to online Section M.4 for the evolution of instruction sets and further reading.

- Exercises by Gregory D. Peterson — 24 exercises (A.1–A.24) cover effective CPI from instruction mixes, compiler transformations, code generation for RISC-V/x86/stack/memory-memory/load-store architectures, instruction encoding, struct layout and alignment, endianness, disassembly histograms of addressing modes and branch offsets, cross-architecture code-size and energy comparisons, and a discussion of ISA needs for desktop, server, cloud, and embedded markets.

# L2 detail

- `#L1-L23` — Appendix A table of contents, title page ("Instruction Set Principles"), and the EDSAC epigraph from Wilkes and Renwick (1949).
- `#L24-L84` — A.1 Introduction: ISA definition, four appendix topics, measurement caveats (dynamic, benchmark- and compiler-dependent), and the three application areas (desktop, server, personal mobile/embedded) with RISC-V versus 80x86 context.
- `#L85-L147` — A.2 Classifying Instruction Set Architectures: storage classes (stack, accumulator, register), register-memory versus load-store, memory-memory, why GPRs won, plus Figures A.1 (operand locations) and A.2 (C = A + B code sequences).
- `#L148-L212` — A.2 continued: GPR operand attributes (two- versus three-operand ALU, number of memory operands), Figures A.3–A.4, and the section summary expecting load-store GPRs.
- `#L213-L262` — A.3 Interpreting Memory Addresses: byte addressing, little- versus big-endian byte order, alignment condition and misaligned-access costs, alignment networks, and register-narrow ALU support.
- `#L263-L355` — A.3 Addressing Modes: effective address, Figure A.5 aligned/misaligned addresses, Figure A.6 addressing-mode table, C-like hardware notation (Mem, Regs), and Figure A.7 VAX addressing-mode usage (displacement and immediate dominate).
- `#L356-L441` — A.3 Displacement and immediate addressing: Figure A.8 displacement distribution, Figure A.9 immediate frequency, and Summary: Memory Addressing (support displacement, immediate, register indirect; 12–16-bit displacement, 8–16-bit immediate).
- `#L442-L540` — A.4 Type and Size of Operands: opcode-encoded types versus tags, integer/character/Unicode/IEEE 754 floating-point/packed decimal formats, Figure A.10 immediate-value distribution, and Figure A.11 data-access sizes.
- `#L541-L564` — A.5 Operations in the Instruction Set: operator categories in Figure A.12 and the point that simple operations dominate, illustrated by Figure A.13 top 10 80x86 instructions (96% of executed instructions).
- `#L565-L586` — A.6 Instructions for Control Flow introduction: the four control-flow types (conditional branch, jump, procedure call, procedure return) and Figure A.13 caption.
- `#L587-L643` — A.6 Addressing Modes for Control Flow Instructions: PC-relative targets and position independence, register-indirect jumps for switches/virtual functions/function pointers/shared libraries, and Figure A.14 control-flow frequencies.
- `#L644-L675` — A.6 Conditional Branch Options: condition-code, compare-and-branch, and compare-in-instruction approaches; forward-branch bias and displacement distribution in Figure A.15.
- `#L676-L713` — A.6 Procedure Invocation Options: caller versus callee register saving, ABI conventions, separate compilation and aliasing complications, and Figure A.16 branch-condition methods.
- `#L714-L757` — A.6 Summary: Instructions for Control Flow: Figure A.17 compare-type frequencies, PC-relative branch displacement recommendation, and cumulative ISA design expectations before encoding.
- `#L758-L909` — A.7 Encoding an Instruction Set: opcode versus address specifiers, variable/fixed/hybrid encoding (Figure A.18), 80x86 variable-length example, compressed RISC extensions (RV32IC, Thumb2, microMIPS), IBM CodePack, and Summary: Encoding.
- `#L910-L1025` — A.8 compiler introduction and structure: ISA as compiler target, compiler pass structure (Figure A.19), phase-ordering problem, and classification of high-level/local/global/register-allocation/processor-dependent optimizations.
- `#L1026-L1127` — A.8 Register Allocation and optimization impact: graph coloring, need for at least 16 GPRs, Figures A.20–A.21 optimization effects, stack/global/heap data placement, and aliasing.
- `#L1128-L1252` — A.8 How the Architect Can Help the Compiler Writer: regularity, primitives not solutions, simplifying trade-offs, binding compile-time constants; SIMD multimedia critique; RGB-to-YUV vector versus MMX example (20 vs 116 instructions); Summary: The Role of Compilers.
- `#L1253-L1322` — A.9 RISC-V introduction and organization: expectation checklist from preceding sections, three base instruction sets plus extensions (Figure A.22), RV64G naming, 32 GPRs/FPRs, x0 = 0, and special registers.
- `#L1323-L1398` — A.9 RISC-V data types, addressing modes, and instruction format: 8/16/32/64-bit data, byte-addressable little-endian memory, 12-bit immediate/displacement, 32-bit fixed instructions, Figures A.23–A.24.
- `#L1399-L1503` — A.9 RISC-V operations, control flow, floating point, and usage: extended C description notation, Figures A.25–A.28 load/store, ALU, branch/jump, FP instructions and full RV64G list; Figure A.29 usage reference.
- `#L1504-L1648` — A.10 Fallacies and Pitfalls: high-level ISA features and semantic clash (VAX CALLS), "typical program", compiler-aware code-size innovation, flawed-architecture success (80x86), and flawless-architecture fallacy; Figures A.29–A.31.
- `#L1649-L1703` — A.11 Concluding Remarks: stack/VAX/RISC historical arc and 1990s ISA changes (64-bit addresses, conditional moves, prefetch, multimedia, faster floating point); expanded scope of computer architecture.
- `#L1704-L1706` — A.12 Historical Perspective and References: pointer to online Section M.4 on instruction-set evolution.
- `#L1707-L2018` — Exercises by Gregory D. Peterson: A.1–A.24 covering CPI calculations, compiler optimizations, ISA code generation and memory traffic, encoding, struct alignment, endianness, disassembly analysis, cross-architecture code size/energy, and a market-focused discussion.
