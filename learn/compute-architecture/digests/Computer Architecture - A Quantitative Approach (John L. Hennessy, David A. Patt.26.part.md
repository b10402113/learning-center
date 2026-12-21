---
source: sources/compute-architecture/20261221/supplement/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.26.part.txt
source_type: text
source_lines: 1593
part: 26
status: skipped
skip_reason: "Appendix H VLIW/EPIC 屬於靜態 ILP，不在所選主幹"
created: 2026-12-21
updated: 2026-12-21
---

# L1 overview

- Appendix H — Hardware and Software for VLIW and EPIC — This appendix is the statically scheduled counterpart to Chapter 3: the compiler finds parallel loops, reduces dependences, and schedules code at compile time instead of the hardware doing it at runtime. It covers loop-level dependence analysis (affine indices, GCD test, recurrences, renaming, points-to analysis), scheduling techniques (software pipelining, trace scheduling, superblocks), and hardware assists (predicated instructions, speculation exception handling, memory reference speculation). It closes with the IA-64/Itanium architecture and processor as the realization of EPIC and an assessment of its real-world performance and fate.
- H.1 Introduction: Exploiting Instruction-Level Parallelism Statically — Sets up the appendix's scope and the fundamental trade-off. Compile-time techniques avoid runtime inefficiency and can reason over wider program regions (e.g., an entire loop), but they rely only on static information and therefore must be conservative without runtime knowledge. The core concepts — finding parallelism, reducing control and data dependences, and speculation — mirror those of dynamic ILP, but are applied by the compiler.
- H.2 Detecting and Enhancing Loop-Level Parallelism — Defines loop-carried dependences, shows when a loop is parallel (acyclic dependences), and walks through transformations that expose parallelism. Explains dependence distance and unrolling for recurrences, affine array indices and the GCD dependence test, true/output/antidependence classification and renaming, and why dependence analysis is limited by pointers and procedure boundaries (motivating points-to and interprocedural analysis). Also covers eliminating dependent computations via copy propagation, tree height reduction, and algebraic reassociation of recurrences.
- H.3 Scheduling and Structuring Code for Parallelism — Introduces software pipelining (symbolic loop unrolling) with a worked MIPS loop example, its start-up/clean-up code, register management, and comparison against plain unrolling (code size vs. per-iteration overhead). Then addresses global code scheduling across internal control flow: the constraints and trade-offs of code motion across branches, trace scheduling (trace selection and trace compaction, with a four-times-unrolled loop example), and superblocks (single entry, multiple exits, tail duplication, residual loop) as a lower-complexity alternative.
- H.4 Hardware Support for Exposing Parallelism: Predicated Instructions — Explains conditional/predicated instructions and conditional move as a way to eliminate branches and turn control dependences into data dependences (if conversion). Covers full predication, the superscalar predicated-load (LWC) example, exception-preservation requirements, when annulment happens in the pipeline, and the practical limits of predication (annulled instructions still consume issue/execution resources, predicate must be available early, multiple-branch conditions, possible speed penalty). Notes which real architectures support conditional move vs. full predication.
- H.5 Hardware Support for Compiler Speculation — States the three capabilities ambitious speculation requires (safe speculative code motion with renaming, deferred exceptions, speculative load/store reordering) and details four hardware approaches to preserving exception behavior: cooperative ignore with undefined results (plus a worked speculation example), speculative load plus SPECCK, poison bits, and a reorder-buffer mechanism with speculative markers/sentinels. Then covers hardware support for memory reference speculation using an address-conflict check instruction placed at the load's original location and two backout strategies (redo load vs. fix-up routine).
- H.6 The Intel IA-64 Architecture and Itanium Processor — Describes EPIC as an extension of VLIW with flexible explicit parallelism and richer speculation support. Covers the IA-64 register model (128 65-bit GPRs, 128 82-bit FPRs, 64 predicate registers, 8 branch registers; register stack, CFM, alloc, register rotation), the instruction-group/stop/bundle format (128-bit bundles, 5-bit template, three 41-bit instruction slots, five execution-unit types, 24 template encodings), and bundle-scheduling examples for x[i] += s. Explains full predication, NaT/NaTVal deferred exceptions, chk.s, advanced loads (ld.a), the ALAT, and ld.c/chk.a checks. Then summarizes the Itanium 2: 11 functional units, pipeline latencies (Fig. H.10), eight-stage pipeline, scoreboarding/renaming, and 3-level on-chip caches, plus SPEC performance versus Pentium 4, Athlon 64, and Power5.
- H.7 Concluding Remarks — Reflects on the IA-64 bet: the goal was hardware-simple, compiler-driven ILP with higher clock rates, but the shipped Itanium implementations were as complex as dynamically scheduled processors, offered no consistent performance advantage, were power-inefficient, and lost relevance to an extended 64-bit x86. Notes Intel's later IPF naming.
- Reference — The single citation for the appendix: Wilson and Lam (1995) on context-sensitive pointer analysis for C programs.

# L2 detail

- `#L1-L21` — Appendix H table of contents (H.1–H.7, Reference H-44), chapter opener "H Hardware and Software for VLIW and EPIC", and the Hopkins epigraph invoking the EPIC/IA-64 gamble on massive resources over power constraints.
- `#L22-L56` — H.1 Introduction: Exploiting Instruction-Level Parallelism Statically.
- `#L57-L145` — H.2 opening: loop-level parallelism, loop-carried dependences, two worked loops (A[i+1]=A[i]+C[i] and A[i]=A[i]+B[i]) and the transformation that removes the cycle.
- `#L146-L186` — Inexact dependence information, recurrences, dependence distance, and why larger distances expose more ILP when unrolling.
- `#L187-L243` — Finding Dependences: affine array indices, the GCD test with example, NP-completeness, and exact dependence tests.
- `#L244-L277` — Dependence classification example: true, output, and antidependences; eliminating false dependences by renaming.
- `#L278-L327` — Applicability limits of dependence analysis (pointers, indirect indexing, runtime values) and points-to analysis and its sources of information.
- `#L328-L356` — Two limits on large-program analysis (algorithm restrictions vs. interprocedural analysis) and the effect of strong typing and procedures.
- `#L357-L415` — Eliminating Dependent Computations: copy propagation, tree height reduction, associativity caveats, and optimizing recurrences under unrolling.
- `#L416-L527` — H.3 opening and Software Pipelining: Symbolic Loop Unrolling: worked loop example, Figure H.1 (interleaved iterations), start-up/clean-up, register management, and pipelining vs. unrolling.
- `#L528-L602` — Global Code Scheduling: goals, critical path, Figure H.2 (execution pattern of pipelined vs. unrolled loops), and Figure H.3 (inner-loop conditional code fragment).
- `#L603-L701` — Legal and speculative code motion across branches: worked code sequence, dependence/exception constraints, compensation copies, and the list of trade-offs a compiler must weigh.
- `#L702-L769` — Trace Scheduling: Focusing on the Critical Path: trace selection, trace compaction, Figure H.4 (four-times-unrolled trace), bookkeeping code, and suitability limits.
- `#L770-L843` — Superblocks: single-entry/multiple-exit extended basic blocks, tail duplication, residual loop, Figure H.5, and comparison with trace scheduling; closes H.3.
- `#L844-L918` — H.4 opening: conditional instructions and conditional move, if conversion, branch pressure at high issue rates, full predication, and speculative predicated motion.
- `#L919-L957` — Worked superscalar example converting a load into predicated LWC, plus the exception-behavior requirement for false predicates.
- `#L958-L1015` — Predication implementation: early vs. late annulment, forwarding interaction, limitations list, and which architectures support conditional move or full predication.
- `#L1016-L1034` — H.5 opening: compiler and hardware capabilities required for ambitious speculation.
- `#L1035-L1121` — Hardware Support for Preserving Exception Behavior: resumable vs. terminating exceptions, four support methods, method 1 (cooperative ignore with undefined result), worked speculation example, and renaming constraints.
- `#L1122-L1140` — Method 2: speculative load (sLD) plus speculation check (SPECCK) preserving exact exception behavior, with example.
- `#L1141-L1171` — Method 3: poison bits on registers, exception deferral to first nonspeculative use, worked example, and OS save/restore issue.
- `#L1172-L1196` — Method 4: reorder-buffer-like hardware with compiler-marked speculative instructions, branch-distance/action bits or sentinels, deferred commit, and compiler-side renaming.
- `#L1197-L1220` — Hardware Support for Memory Reference Speculation: guardian/check instruction for address conflicts, address tracking, and two failure recovery options.
- `#L1221-L1248` — H.6 opening and The Intel IA-64 Instruction Set Architecture: EPIC vs. VLIW extensions (flexible parallelism encoding, stronger speculation support) and extra features like register windows and rotating FPR stack.
- `#L1249-L1294` — The IA-64 Register Model: GPR/FPR/predicate/branch register counts and widths, register stack, CFM, local/output areas, alloc, and register rotation for software pipelining.
- `#L1295-L1332` — Instruction Format and Support for Explicit Parallelism: instruction groups, stop bits, 128-bit bundles with 5-bit template and three 41-bit instructions, and execution-unit slot types.
- `#L1333-L1365` — Bundle scheduling worked example (x[i] += s unrolled seven times) and Figures H.6, H.7, H.8: execution unit slots, 24 template formats/stops, and two scheduled bundle sequences.
- `#L1366-L1378` — Instruction Set Basics: 41-bit instruction layout, 4-bit opcode plus slot-designator, low 6 bits as guarding predicate, and reference to Figure H.9.
- `#L1379-L1415` — Predication and Speculation Support: full predication, compare/test setting predicate pairs, control speculation, NaT/NaTVal, and Figure H.9 instruction format summary.
- `#L1416-L1446` — Resolving NaT exceptions via immediate fault or chk.s, OS save/restore instructions, advanced loads (ld.a), the ALAT, and ld.c/chk.a checks.
- `#L1447-L1466` — The Itanium 2 Processor: Itanium 1 vs. Itanium 2 clocks and performance gain, two bundles/six instructions per clock, and three-level on-chip cache hierarchy.
- `#L1467-L1531` — Functional Units and Instruction Issue: 11 functional units, Figure H.10 latencies, bundle splitting, eight-stage pipeline in four sections, scoreboarding/renaming, and rationale for dynamic features in a compiler-driven processor.
- `#L1532-L1544` — Itanium 2 Performance: SPECfp/SPECint comparisons against Pentium 4, Athlon 64, and Power5, plus die-size and power caveats.
- `#L1545-L1589` — H.7 Concluding Remarks with embedded Figure H.11 benchmark data: IA-64's unmet goals, complexity/power/performance reality, x86-64 competition, and the IPF rename.
- `#L1590-L1593` — Reference: Wilson and Lam (1995), efficient context-sensitive pointer analysis for C programs.
