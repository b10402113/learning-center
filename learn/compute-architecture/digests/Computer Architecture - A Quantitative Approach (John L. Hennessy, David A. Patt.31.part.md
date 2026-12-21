---
source: sources/compute-architecture/20261221/supplement/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.31.part.txt
source_type: text
source_lines: 2402
part: 31
status: skipped
skip_reason: "Appendix M Historical Perspectives 不在所選 PPA-first 主幹"
created: 2026-12-21
updated: 2026-12-21
---

# L1 overview

- Appendix M: Historical Perspectives and References (M.1–M.6, plus appendix TOC) — A historical companion to the textbook that traces the lineage of the ideas in Chapters 1–4 through landmark machines, projects, and publications, with a bibliography at the end of each section. M.2 covers ENIAC, EDSAC, EDVAC/von Neumann, Whirlwind, early special-purpose machines, the commercial rise of UNIVAC and IBM, and the evolution of performance metrics from operation time to MIPS, MFLOPS, and SPEC. M.3 recounts virtual memory and protection (Atlas, IBM 360/370, GE 645, capabilities) and the history of caches (Wilkes 1965, IBM 360/85, three C's, nonblocking and multilevel caches). M.4 follows instruction sets from accumulators and stacks (Burroughs B5000/B6500, JVM) through IBM 360 architecture definition, high-level-language architectures, and the RISC movement (IBM 801, Berkeley RISC, Stanford MIPS) with a quantitative VAX-vs-MIPS comparison (Figure M.1). M.5 tracks pipelining and ILP: Stretch and CDC 6600 scoreboarding, IBM 360/91/Tomasulo, branch prediction, multiple-issue/VLIW/superscalar processors (ACS, Multiflow, Cydrome, EPIC/IA-64), compiler scheduling, ILP limit studies, value prediction, and multithreading/SMT. M.6 surveys SIMD supercomputers (Illiac IV, Connection Machine), vector processors (Cray-1 onward through X1/X2 and NEC SX series), multimedia SIMD extensions (Intel i860/MMX), and GPUs from fixed-function pipelines through shader programmability, GPGPU, CUDA/OpenCL, and CPU-GPU integration.

# L2 detail

- `#L1-L5` — Appendix L title and online-only stub (Advanced Concepts on Address Translation by Abhishek Bhattacharjee; text available online only).
- `#L6-L29` — Appendix M table of contents (M.1–M.10) and appendix title page with John F. Kennedy and George Santayana epigraphs.
- `#L30-L44` — M.1 Introduction: purpose, structure, and mapping of M.2–M.9 to textbook chapters and appendices.
- `#L45-L129` — M.2 The Early Development of Computers: General-Purpose Electronic Computers (ENIAC, EDVAC/von Neumann, EDSAC, IAS, Harvard Mark series, Whirlwind core memory).
- `#L130-L176` — Important Special-Purpose Machines (Bletchley Park BOMB and COLOSSUS, ERA, Konrad Zuse, Atanasoff-Berry Computer and patent controversy).
- `#L177-L207` — Commercial Developments (Eckert-Mauchly, BINAC, UNIVAC I, IBM 701/650/704/705, early computing histories).
- `#L208-L280` — Development of Quantitative Performance Measures: Successes and Failures (instruction time, instruction mixes/Gibson mix, MIPS, relative MIPS and VAX-11/780, MFLOPS, SPEC).
- `#L281-L361` — M.2 References.
- `#L362-L490` — M.3 The Development of Memory Hierarchy and Protection: virtual memory (Atlas, IBM 360/370, GE 645, capabilities and Wilkes quote), PDP-11 address-space mistake, IBM 360 address bits, virtual machines (CP-67/VM/370), cache origins (Wilkes 1965), IBM 360/85, miss-rate studies, three C's, victim/nonblocking/multilevel caches, speculative prefetching.
- `#L491-L698` — M.3 References.
- `#L699-L709` — M.4 The Evolution of Instruction Sets: introduction (accumulator machines, Pegasus general-purpose registers).
- `#L710-L748` — Stack Architectures (Burroughs B5000/B6500, arguments against stacks, Java Virtual Machine and JIT compilers).
- `#L749-L775` — Computer Architecture Defined (IBM 360 architecture, binary compatibility, 8-bit bytes and general-purpose registers, CDC 6600 load-store/pipelining).
- `#L776-L820` — High-Level Language Computer Architecture (software crisis, Tanenbaum, VAX orthogonality and code density, HLLCA and semantic gap).
- `#L821-L935` — Reduced Instruction Set Computers: Ditzel/Patterson, research projects (IBM 801, Berkeley RISC-I/II, Stanford MIPS), RISC design principles, commercialization (MIPS R2000, HP PA, SPARC, PowerPC, RS/6000), VAX-vs-MIPS comparison setup.
- `#L936-L1005` — Figure M.1: ratio of MIPS M2000 to VAX 8700 in instructions executed, CPI, and clock-cycle performance on SPEC89.
- `#L1006-L1012` — RISC—CISC debate conclusion: IA-64/Itanium mixed success, AMD's 64-bit x86 extension, survival of the 80x86.
- `#L1013-L1198` — M.4 References.
- `#L1199-L1237` — M.5 The Development of Pipelining and Instruction-Level Parallelism: introduction and Early Pipelined CPUs (IBM Stretch/7030, pipeline terminology and reservation tables, RISC pipelining, VAX/MIPS analysis, MIPS R4000, Alpha 21064).
- `#L1238-L1250` — The Introduction of Dynamic Scheduling (CDC 6600 scoreboarding, multiple functional units, out-of-order execution, Fortran scheduler).
- `#L1251-L1260` — The IBM 360 Model 91: A Landmark Computer (tagging, register renaming, Tomasulo's algorithm, branch prediction, late/commercially unsuccessful).
- `#L1261-L1276` — Branch-Prediction Schemes (2-bit dynamic predictor, branch-target buffer/branch folding, correlating and multilevel predictors, tournament predictor, return-address prediction).
- `#L1277-L1393` — The Development of Multiple-Issue Processors (IBM ACS, LIW/VLIW AP-120B and i860, push-and-catch vs. self-draining pipelines, Yale VLIW/trace scheduling, superscalar term and Power1, decoupled processors, speculation, reorder buffer, HPSm, Multiflow, Cydrome, polycyclic scheduling).
- `#L1394-L1441` — Compiler Technology and Hardware Support for Scheduling (Kuck dependence analysis, software pipelining, modulo scheduling, speculative scheduling, sentinel scheduling, IMPACT, static branch prediction).
- `#L1442-L1453` — EPIC and the IA-64 Development (HP/Intel partnership, VLIW-style 64-bit architecture, Itanium and Itanium 2).
- `#L1454-L1484` — Studies of ILP and Ideas to Increase ILP (early pessimistic studies, trace scheduling, Wall's studies, speculative superscalar limits, multiple-direction speculation).
- `#L1485-L1501` — Going Beyond the Data Flow Limit (value prediction, selective value prediction, value reuse, memory-dependence prediction).
- `#L1502-L1524` — Recent Advanced Microprocessors (wide superscalar generation 1994–2000, deeper pipelining, multithreading and multicore trends 2000–2005).
- `#L1525-L1585` — Multithreading and Simultaneous Multithreading (TX-2, CDC 6600 I/O processors, HEP, TERA, Niagara, coarse-grained SPARCLE/Pulsar, combining ILP and TLP, Yamamoto et al., Tullsen/Eggers/Levy SMT, IBM Power4/Power5).
- `#L1586-L1975` — M.5 References.
- `#L1976-L1986` — M.6 introduction: SIMD (Illiac IV), vector (Cray-1), multimedia SIMD, and GPU history.
- `#L1987-L2039` — SIMD Supercomputers (Illiac IV origins/Solomon, cost escalation and performance shortfall, David Kuck quote, Connection Machine, trade-offs and reasons SIMD faded).
- `#L2040-L2166` — Vector Computers (Seymour Cray quote, CDC STAR-100 and TI ASC, Cray-1, CYBER 205, Cray X-MP/Cray-2, Japanese Fujitsu/Hitachi/NEC processors, Cray Y-MP/C90/T3D/T90/J90, SGI-era SV1/Cray Inc., NEC SX-5/SX-6/Earth Simulator/SX-8/SX-9, Cray X1/X1E/X2, vectorizing compiler foundations).
- `#L2167-L2203` — Multimedia SIMD Instruction Extensions (TX-2 partitioned ALUs, graphics/audio data widths, Intel i860 partitioned ALU, subword parallelism, MMX and the "Bunny People" SIMD campaign).
- `#L2204-L2231` — Graphical Processor Units: introduction and Vincent Natoli quote; three major 3D graphics transitions (price, performance, capability).
- `#L2232-L2250` — Scalable GPUs (workstation board scaling, VGA limitation, 3dfx Voodoo2 SLI, NVIDIA Riva TNT Ultra/Vanta, GeForce 2, NVIDIA SLI 2004, transparent architectural scaling).
- `#L2251-L2271` — Graphics Pipelines (GeForce 3 vertex programmability, DirectX 8/9, OpenGL extensions, Radeon 9700, GeForce FX 32-bit pixel processors, GeForce 6800/7800, XBox 360 unified shader processor).
- `#L2272-L2290` — GPGPU: An Intermediate Step (DirectX 9 constraints, casting computation as graphics operations, framebuffer/texture round-trips, origins of "GPGPU").
- `#L2291-L2319` — GPU Computing (Tesla/GeForce 8800, CUDA programming model, thread blocks, barriers, atomics, CUDA C/C++ tools, OpenCL, AMD-ATI and AMD Fusion, NVIDIA Project Denver).
- `#L2320-L2335` — M.6 References: SIMD Supercomputers.
- `#L2336-L2378` — M.6 References: Vector Architecture.
- `#L2379-L2383` — M.6 References: Multimedia SIMD.
- `#L2384-L2402` — M.6 References: GPU (including Akeley/Jermoluk, Lee et al., Lindholm et al., Moore 1965, Williams et al. Roofline).
