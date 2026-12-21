---
source: sources/onur-computer-architecture/20261221/course/2025-04-03-Digital Design and Computer Arch. - L13_ Precise Exceptions (Spring 2025).txt
source_type: text
source_lines: 1
status: absorbed
absorbed_at: 2026-12-21
created: 2026-12-21
updated: 2026-12-21
---

# L1 overview

- Defines precise exceptions and interrupts in a von Neumann machine: when an exception is handled, all older instructions must have retired and no younger instruction may have updated architectural state.
- Distinguishes internal exceptions (divide by zero, overflow, undefined opcode, protection fault, page fault) from external interrupts (I/O, timer, power failure, machine check) and explains why precise state enables debugging, recovery, restart, and software-implemented instructions.
- Shows how single-cycle and multi-cycle machines handle exceptions, including the multicycle MIPS EPC and Cause registers, special FSM states for overflow and undefined instructions, the exception handler, and MFC0.
- Explains the problem of out-of-order completion with multi-cycle functional units and surveys solutions (worst-case equalized latency, history buffer, future register file, checkpointing) before focusing on the reorder buffer.
- Describes the reorder buffer as a circular microarchitectural queue with valid, destination, value, PC, store address/data, and exception fields, where instructions complete out of order but only the oldest retires in program order.
- Walks through accessing in-flight values via content-addressable search on the reorder buffer, then improves this with indirection through tags in the register file (later generalized to register renaming and the basis of out-of-order execution).

# L2 detail

- `#L1-L1` — The full lecture introduces precise exceptions in pipelined and multi-cycle processors, using the divide-by-zero and tram analogies to separate exceptions from interrupts and to argue for sequential retirement semantics. It covers exception handling in the multicycle MIPS datapath (EPC/Cause registers, FSM states, exception handler, MFC0) and then tackles out-of-order completion from multi-cycle functional units, presenting the reorder buffer as a hardware circular queue that decouples completion from in-order architectural commit. The lecture also simulates ROB allocation, content-addressable lookup by destination register, and the tag-indirection scheme that reduces lookups and enables register renaming, ending with the trade-offs of the ROB and a brief mention of history buffers, future register files, and checkpointing.
