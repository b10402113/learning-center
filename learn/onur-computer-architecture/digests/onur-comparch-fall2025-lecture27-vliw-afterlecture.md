---
source: sources/onur-computer-architecture/20261221/course/onur-comparch-fall2025-lecture27-vliw-afterlecture.txt
source_type: text
source_lines: 1770
status: absorbed
absorbed_at: 2026-12-21
created: 2026-12-21
updated: 2026-12-21
---

# L1 overview

- Recaps earlier microarchitecture and ILP topics, then introduces VLIW: the compiler packs independent instructions into bundles, and simple hardware fetches and executes them in lockstep without dependency checking.
- Presents Fisher's ELI-512 origin, VLIW characteristics, a 2-wide bundle IPC example, lockstep execution issues, and the VLIW philosophy compared with RISC and CISC.
- Surveys commercial VLIW/EPIC machines (Multiflow, Cydrome, Transmeta Crusoe, TI C6000, Intel IA-64) and VLIW tradeoffs such as NOP padding, recompilation, and static schedule fragility.
- Details compiler techniques for VLIW: trace scheduling, basic block reordering, superblock formation with tail duplication, common subexpression elimination, IMPACT, hyperblocks, and the Bulldog compiler.
- Explains ISA translation and the semantic gap, including x86-to-VLIW Transmeta Crusoe, Rosetta 2 binary translation, and NVIDIA Denver.
- Backup slides cover wide/fast fetch: Alpha 21264 line/way prediction, fetch alignment, split-line fetch, and the branch/fetch-break problem.
- Covers fetch-break reduction via code reordering, superblocks, trace caches (Rotenberg), and the Intel Pentium 4 trace cache.
- Explains delayed branching with delay slots, squashing, delay-slot filling, and its ISA-to-hardware coupling drawbacks.

# L2 detail

- `#L1-L7` — Lecture title, instructor, institution, and date.
- `#L8-L64` — Recap of microarchitecture fundamentals, out-of-order/superscalar topics, and the list of approaches to instruction-level concurrency.
- `#L65-L129` — VLIW concept, Fisher's ELI-512, bundles of independent instructions, and traditional VLIW characteristics.
- `#L130-L246` — VLIW 2-wide performance example showing 6 instructions in 3 cycles and ideal/actual IPC.
- `#L247-L384` — Lockstep execution, VLIW philosophy vs RISC, commercial VLIW/EPIC machines, tradeoffs, and summary.
- `#L385-L477` — Trace scheduling, basic block reordering, and the superblock idea.
- `#L478-L721` — Superblock formation and optimization example, IMPACT, hyperblock, Bulldog compiler, and static scheduling lecture links.
- `#L722-L916` — ISA translation and semantic gap, x86-to-VLIW Transmeta, Rosetta 2, NVIDIA Denver, and ISA lecture links.
- `#L917-L1001` — Repeated title and backup slides on fast/wide fetch engines and Alpha 21264 line/way prediction.
- `#L1002-L1176` — Wide fetch problems, instruction alignment, split-line fetch, branch fetch breaks, and basic block reordering.
- `#L1177-L1376` — Superblock definition and formation (backup), code optimization example, and fetch-break techniques.
- `#L1377-L1492` — Trace cache basic idea, operation, example, advantages/disadvantages, and Intel Pentium 4 trace cache.
- `#L1493-L1688` — Delayed branching semantics, squashing, advantages, disadvantages, and delay-slot filling.
- `#L1689-L1770` — Worked examples for filling delay slots and correctness questions.
