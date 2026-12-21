---
source: sources/onur-computer-architecture/20261221/course/2025-03-14-Digital Design and Comp. Arch. - L7_ Von Neumann Model & Instruction Set Architectures (Spring 2025).txt
source_type: text
source_lines: 1
status: absorbed
absorbed_at: 2026-12-21
created: 2026-12-21
updated: 2026-12-21
---

# L1 overview

- Transitions from digital design (transistors/gates/FSM/Verilog) up to the software–hardware interface: introduces the Von Neumann model and instruction set architectures (ISAs), using LC-3 (educational, 16-bit, word-addressable) and MIPS (real-world, 32-bit, byte-addressable) as contrasting examples.
- Von Neumann's five components (memory, processing unit/ALU, input, output, control unit) plus the two defining properties: stored program (instructions and data share one memory, distinguished only by which phase of the instruction cycle accesses them) and sequential instruction processing (PC/IR drive one instruction at a time).
- Memory model: address space, addressability, word vs byte addressable, an 8-location × 8-bit worked example, bit-addressable trade-off, and endianness (big-endian vs little-endian via the Gulliver's Travels egg metaphor; reordering needed only when systems interoperate, e.g. network byte order).
- Processing unit: ALU plus fast temporary storage = registers/register file, program-visible architectural state; LC-3 has 8 registers (3-bit IDs) and MIPS has 32 (5-bit IDs); compilers perform register allocation and locality analysis, assembly programmers do it by hand.
- Control unit: instruction register holds the current instruction word; program counter holds address of current/next instruction; branches modify the PC to implement control flow, function calls jump by loading the PC.
- Instruction encoding and types: opcode + operands; LC-3 16-bit ADD/AND encoding (4-bit opcode, 3-bit fields) vs MIPS R-type (6-bit opcode=0 + 6-bit funct, rs/rt/rd/shift). Covers operate instructions (ADD/AND), load word with base+offset addressing (LC-3 LDR vs MIPS LW, byte-addressability requires ×4 offset), and unconditional jumps (LC-3 JMP register mode; MIPS J-type pseudo-direct address = top 4 bits of PC+4 concatenated with shifted 26-bit target).
- Instruction processing cycle: fetch (PC→MAR, increment PC, memory→MDR→IR, via tri-state gates on the processor bus), decode (4-to-16 opcode decoder drives the FSM), evaluate address, fetch operands, execute, store result — noting that phases are not tied one-to-one to clock cycles (ADD execute+store collapse into one cycle; fetch takes at least three).
- LC-3B microarchitecture walkthrough: data/control paths, MAR/MDR, register file, ALU, tri-state buffers, processor bus, FSM states; example control-signal sequences for fetch, ADD, LDR, and JMP; LC-3B is byte-addressable and increments PC by 2; x86 contrasts by allowing ALU operations directly on memory operands.

# L2 detail

- `#L1-L1` — The full lecture is one transcript line covering: the transition from digital design to the Von Neumann model; its five components and the stored-program / sequential-execution hallmarks; memory concepts (address space, addressability, bit vs byte vs word addressing, endianness with the egg metaphor); the processing unit (ALU + register file, LC-3's 8 vs MIPS's 32 registers, register allocation); input/output and the control unit (IR, PC, branch control flow); instruction format/encoding for LC-3 and MIPS ADD, LDR/LW, and JMP/J (including operating-instruction fields and base+offset addressing); the six-phase instruction processing cycle (fetch, decode, evaluate address, fetch operands, execute, store result) mapped onto the LC-3B finite-state-machine microarchitecture with MAR/MDR, tri-state buffers on the processor bus, and worked control signals for fetch, ADD, LDR, and JMP; plus a contrast with x86 memory-operand ALU instructions and a preview of the next lecture's trade-offs.
