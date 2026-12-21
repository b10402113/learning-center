---
source: sources/compute-architecture/20261221/supplement/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.18.part.txt
source_type: text
source_lines: 2915
part: 18
status: skipped
skip_reason: "Appendix C Pipelining 屬於 ILP 附錄，不在所選主幹"
created: 2026-12-21
updated: 2026-12-21
---

# L1 overview

- Appendix C: Pipelining — Basic and Intermediate Concepts — The appendix TOC, title page, and epigraph introduce the appendix that underpins Chapter 3. It reviews the five-stage RISC pipeline, defines hazards, shows how hazards are detected and resolved, extends the pipeline to floating-point operations, presents the MIPS R4000 as a case study, and introduces scoreboarding as a bridge to dynamically scheduled processors.
- C.1 Introduction — Pipelining overlaps instruction execution like an assembly line; throughput rises even though single-instruction latency does not. Ideal speedup equals the number of pipe stages when stages are balanced. A simple unpipelined RISC implementation takes at most five cycles (IF, ID, EX, MEM, WB) with average CPI 4.66. The classic pipeline adds pipeline registers, separate instruction/data memories, split register-file read/write, and accounts for imbalance, register setup, and clock skew; a worked example yields 3.7× speedup with 0.1 ns overhead.
- C.2 Pipeline Hazards — Three hazard classes are defined: structural, data (RAW, WAR, WAW), and control. Performance with stalls follows `Speedup = Pipeline depth / (1 + pipeline stall cycles per instruction)`. Forwarding/bypassing handles back-to-back ALU dependences, but load-use hazards require a one-cycle interlock bubble. Branch schemes include flush, predict-not-taken, predict-taken, and delayed branch; static profile-based prediction and dynamic branch-prediction buffers are analyzed, including 1-bit vs. 2-bit saturating predictors and SPEC89 misprediction data.
- C.3 How Is Pipelining Implemented? — A concrete RISC V integer data path is built first unpipelined (temporary registers IR, NPC, A, B, Imm, ALUOutput, LMD) and then pipelined with IF/ID, ID/EX, EX/MEM, and MEM/WB registers. The section explains control of the stage multiplexers, instruction issue, load-interlock detection in ID, forwarding comparisons to ALU inputs, and branch handling that computes the target in ID while evaluating the condition in EX, resulting in a two-cycle branch penalty.
- C.4 What Makes Pipelining Hard to Implement? — Exceptions are classified along five axes: synchronous vs. asynchronous, user-requested vs. coerced, maskable vs. nonmaskable, within vs. between instructions, and resume vs. terminate. Precise exceptions require safely stopping the pipeline, inserting a trap, suppressing state writes, and saving the faulting PC. RISC V handles multiple and out-of-order exceptions with an exception status vector carried down the pipeline. Instruction-set complications include condition codes, autoincrement addressing, string operations, and multicycle x86 instructions handled through microoperations.
- C.5 Multicycle RISC V Floating-Point Pipeline — Four functional units (integer, multiply, adder, divider) are introduced with latency and initiation-interval definitions. The pipeline allows multiple outstanding FP operations, creating structural hazards on the divide unit and write port, more frequent RAW stalls, WAW hazards, and out-of-order completion. Precise exceptions become harder; four approaches are described, including imprecise exceptions, result buffering/history and future files, trap-handler reconstruction, and a hybrid scheme. Performance data show FP stalls tracking unit latency, totaling 0.65–1.21 stalls per instruction.
- C.6 The MIPS R4000 Pipeline — A deeply pipelined MIPS64 implementation decomposes the classic pipeline into eight stages (IF, IS, RF, EX, DF, DS, TC, WB), producing a one-cycle load delay, a three-cycle basic branch delay, and more forwarding levels. The R4000 FP unit has eight shared stages and different initiation rates for divide, multiply, and add. SPEC92 results attribute most integer losses to branch stalls and most FP losses to FP result stalls, with pipeline CPI ranging from 1.2 to 2.8.
- C.7 Cross-Cutting Issues — RISC instruction sets simplify scheduling and motivation for translating complex instructions into RISC-like operations. Dynamic scheduling splits issue into issue and read-operands stages, allowing out-of-order execution and completion. The CDC 6600 scoreboard centralizes hazard detection across four steps (issue, read operands, execute, write result), handling RAW, WAR, and WAW hazards while controlling structural conflicts over register buses.
- C.8–C.10 Fallacies, Pitfalls, Concluding Remarks, Historical Perspective — Pitfalls cover unexpected WAW hazards, the cost-performance tradeoff of deep pipelining (VAX 8600 vs. 8700), and evaluating scheduling on unoptimized code. The conclusion traces pipelining from supercomputers to embedded processors. Historical references point to Section M.5.
- Updated Exercises by Diana Franklin — Eleven multi-part exercises cover data dependences and timing charts, branch penalties, pipeline clock/CPI tradeoffs, register-memory pipelines, forwarding and hazards, deeper pipelines, WAW tables, the DAXPY loop under static reordering and scoreboarding, scoreboard RAW/WAR disambiguation, and multicycle functional-unit snippets.

# L2 detail

- `#L1-L16` — Appendix C table of contents and title page (Pipelining: Basic and Intermediate Concepts), including the Sherlock Holmes epigraph.
- `#L17-L95` — C.1 Introduction and "What Is Pipelining?": assembly-line analogy, throughput vs. latency, ideal time-per-instruction and speedup, and the appendix roadmap.
- `#L96-L181` — RISC V load-store instruction set properties and the simple unpipelined five-cycle implementation (IF, ID, EX, MEM, WB), with average CPI 4.66 and cycle counts per instruction type.
- `#L182-L273` — The classic five-stage pipeline (Figures C.1–C.3): instruction overlap, separate instruction/data memories, two register-file accesses, PC update, pipeline registers and naming.
- `#L274-L347` — Basic performance issues in pipelining: throughput vs. per-instruction time, stage imbalance, register setup and clock skew, and the worked 4 GHz example showing 3.7× speedup.
- `#L348-L410` — C.2 introduction to hazards (structural, data, control), stall behavior, and performance equations relating speedup to pipeline depth and stall cycles per instruction.
- `#L411-L505` — Data hazards: RAW, WAR, and WAW definitions; the add/sub/and/or/xor example (Figure C.4); forwarding/bypassing paths and timing (Figures C.5–C.6).
- `#L506-L547` — Data hazards requiring stalls: load-use hazard, pipeline interlock, bubble insertion, and the before/after timing (Figures C.7–C.8).
- `#L548-L625` — Branch hazards and four compile-time schemes: pipeline flush, predicted-not-taken, predicted-taken, and delayed branch (Figures C.9–C.11).
- `#L626-L668` — Performance of branch schemes: speedup formula, deeper-pipeline example, and CPI penalties for three prediction schemes (Figures C.12–C.13).
- `#L669-L692` — Reducing branch cost through prediction and static branch prediction using profile information (Figure C.14, SPEC misprediction rates).
- `#L693-L928` — Dynamic branch prediction: branch-prediction buffer/history table, 1-bit and 2-bit (n-bit saturating counter) schemes, accuracy results and buffer-size effects (Figures C.15–C.17).
- `#L929-L1090` — C.3 and "A Simple Implementation of RISC V": five-cycle unpipelined RISC V data path with IR, NPC, A, B, Imm, ALUOutput, Cond, and LMD (Figure C.18).
- `#L1091-L1202` — A basic RISC V pipeline: pipeline register organization, stage-by-stage actions, control multiplexers, and the events-per-stage table (Figures C.19–C.20).
- `#L1203-L1283` — Implementing pipeline control: instruction issue, load-interlock detection in ID, hazard comparison tables, and forwarding logic to ALU inputs (Figures C.21–C.24).
- `#L1284-L1364` — Dealing with branches in the RISC V pipeline: ID adder for branch target, EX condition test, branch penalty growth with pipeline depth (Figure C.25).
- `#L1365-L1448` — C.4 dealing with exceptions: exception types, five classification axes, and the five-category table (Figure C.26).
- `#L1449-L1510` — Stopping and restarting execution: steps to save pipeline state safely, precise exceptions definition, and precise vs. fast exception modes.
- `#L1511-L1558` — Exceptions in RISC V: pipeline-stage exception map (Figure C.27), simultaneous exceptions, and the exception status vector mechanism.
- `#L1559-L1647` — Instruction set complications: committed instructions, condition codes, autoincrement addressing, string operations, and x86 microoperation pipelining.
- `#L1648-L1757` — C.5 multicycle operations: four functional units, latency and initiation interval definitions, pipeline structure with pipelined FP units and unpipelined divide (Figures C.28–C.31).
- `#L1758-L1894` — Hazards and forwarding in longer-latency pipelines: divide structural hazards, register write-port conflicts, WAW hazards, three issue checks, and forwarding sources (Figures C.32–C.33).
- `#L1895-L2018` — Maintaining precise exceptions with out-of-order completion: four approaches including imprecise exceptions, result buffering, history/future files, software reconstruction, and hybrid issue restriction.
- `#L2019-L2033` — Performance of a simple RISC V FP pipeline: stalls per FP operation and SPECfp stall breakdown (Figures C.34–C.35).
- `#L2034-L2232` — C.6 MIPS R4000 integer pipeline: eight-stage superpipelined structure, stage functions, load/branch delays and forwarding (Figures C.36–C.40).
- `#L2233-L2258` — The R4000 floating-point pipeline: three units, eight shared stages, operation latencies and initiation rates, and two-instruction issue-conflict tables (Figures C.41–C.46).
- `#L2259-L2393` — Performance of the R4000 pipeline: four stall sources, SPEC92 CPI breakdown, and implications for branch prediction and FP latency (Figures C.47–C.48).
- `#L2394-L2457` — C.7 cross-cutting issues: RISC scheduling efficiency and introduction to dynamically scheduled pipelines, splitting ID into issue and read-operands stages.
- `#L2458-L2596` — Dynamic scheduling with a scoreboard: CDC 6600 structure, WAR/WAW concerns, four execution steps, bus structural limits, and the RISC V scoreboard diagram (Figure C.49).
- `#L2597-L2626` — C.8 Fallacies and Pitfalls: unexpected WAW traps, deep-pipeline cost-performance (VAX 8600/8700), and evaluating scheduling on unoptimized code.
- `#L2627-L2638` — C.9 Concluding Remarks: historical arc of pipelining from mainframes to inexpensive embedded processors.
- `#L2639-L2643` — C.10 Historical Perspective and References: pointer to online Section M.5.
- `#L2644-L2915` — Updated Exercises by Diana Franklin: exercises C.1–C.11 covering data dependences, timing charts, branch penalties, register-memory pipelines, forwarding, pipeline depth, WAW tables, DAXPY scheduling/scoreboarding, and multicycle hazards.
