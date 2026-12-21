---
source: sources/onur-computer-architecture/20261221/course/2025-03-21-Digital Design and Computer Architecture - L9c_ Assembly Programming (Spring 2025).txt
source_type: text
source_lines: 1
status: absorbed
absorbed_at: 2026-12-21
created: 2026-12-21
updated: 2026-12-21
---

# L1 overview

- LC-3 and MIPS assembly programming using the three structured constructs (sequential, conditional, iterative) built from conditional branches and unconditional jumps; first program sums 12 integers at addresses x3100–x310B with a load-effective-address, loop counter, conditional exit branch (BRz), branch target placement, and unconditional branch back.
- Character-counting example using LC-3 trap instructions (TRAP x20 GETC, x21 OUT, x23 IN, x25 HALT) as the OS interface, sentinel EOT handling, and the program's decomposition into initialization/conditional/iterative/output phases.
- Debugging methodology: tracing instructions, breakpoints, step/run commands, examining registers and memory; worked buggy LC-3 multiply program (multiplying 10×3 yields 40) caused by a wrong branch condition code (BRzp vs BRp), plus the corner case where the multiplier starts at zero.
- MIPS conditional and loop idioms: BEQ/BNE for if/if-else (conditional branch + unconditional jump), while-loop and for-loop translation, SLT/SLTU (set-less-than into a register) for comparisons, shift-left-logical as fast multiply-by-two, and the absence of native multiply emphasis.
- MIPS array access: building a 32-bit base address via LUI + ORI (since an I-type immediate is only 16 bits), element address = base + index×4 (word addressing in a byte-addressable machine), loading/storing words.
- Function-call conventions: JAL (MIPS, return address in $ra/$31) and JSR/JSRR (LC-3, R7), arguments in $a0–$a3, return value in $v0, JR $ra to return, and the call/return conventions that keep caller and callee independent.
- Stack and register-saving: why nested calls overwrite $ra, stack pointer ($sp) growing down, push/pop (spill/fill) of $s0/$t0/$t1 across calls, call-clobbered vs callee-saved registers, and the convention that $t registers need not be preserved.

# L2 detail

- `#L1-L1` — Single-line transcript covering LC-3/MIPS assembly programming: a 12-integer sum loop with conditional branches and its algorithm/register assignment walkthrough; a character-counting program using trap instructions and sentinel EOT; interactive debugging (trace, breakpoints, single-step, register/memory inspection) with the buggy multiply example and boundary-condition lesson; MIPS if/if-else/while/for implementations, BEQ/BNE, SLT, shift-left multiply; MIPS array addressing with LUI/ORI and index×4 offsets; and function-call conventions (JAL/JR in MIPS, JSR/RET in LC-3, argument/return registers, $ra saving, stack push/pop spilling, callee-saved vs temporary registers).
