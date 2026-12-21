---
source: sources/onur-computer-architecture/20261221/course/onur-comparch-fall2025-lecture4-memory-centric-computing-afterlecture.2.part.txt
source_type: text
source_lines: 2006
part: 2
status: absorbed
absorbed_at: 2026-12-21
created: 2026-12-21
updated: 2026-12-21
---

# L1 overview

- MIMDRAM's problem and goal: DRAM's large, rigid access granularity causes SIMD underutilization, limited computation support, and a challenging programming model.
- MIMDRAM's key ideas use fine-grained DRAM with a segmented global wordline to access individual mats, enable concurrent PUD operations (a MIMD model), provide low-cost reduction interconnects, and ease programmability.
- Compiler support consists of three LLVM-based passes (loop auto-vectorization, DDG-based scheduling/data mapping, code generation) plus system support for allocation, coherence, and translation.
- MIMDRAM evaluation reports large performance and energy gains over CPU, GPU, and prior PUD/PND systems with small area cost.
- Off-the-shelf DRAM chips are already capable: multi-row copy, NOT, and {2,4,8,16}-input AND/NAND/OR/NOR via simultaneous multi-row activation (SiMRA).
- Further applications include in-DRAM true random number generation (D-RaNGe via reduced tRCD, QUAC-TRNG via quadruple row activation), PUFs, and lookup-table execution (pLUTo).
- Flash-Cosmos begins processing-using-NAND-flash with multi-wordline sensing for bitwise operations.

# L2 detail

- `#L1-L224` — MIMDRAM limitations of PUD: challenging programming model, PUD assembly-like code, and problem/goal.
- `#L225-L412` — MIMDRAM key ideas: fine-grained DRAM and segmented global wordline, improved SIMD utilization, MIMD execution, low-cost interconnects, and eased programmability.
- `#L413-L812` — MIMDRAM compiler support (three LLVM passes, scheduling, data mapping, code generation) and system support list.
- `#L813-L910` — MIMDRAM evaluation methodology, performance/energy results, and summary.
- `#L911-L967` — Other works on PIM programmability and adoption (TOM, DaPPA, SimplePIM, PIM-enabled instructions).
- `#L968-L1140` — Capabilities of off-the-shelf DRAM: PiDRAM recap, COTS capability claims, multi-row copy, NOT, and SiMRA.
- `#L1141-L1375` — Key ideas for NOT/NAND/NOR/AND/OR, DRAM Bender infrastructure, chips tested, robustness results, and data-pattern impact.
- `#L1376-L1472` — Further papers on functional-complete DRAM logic, multi-row copy, and PuDHammer, plus lecture checkpoint slide.
- `#L1473-L1630` — End-of-lecture marker, further-study slides, and D-RaNGe DRAM true random number generation (motivation, characterization, key idea, evaluation).
- `#L1631-L1760` — D-RaNGe key idea and evaluation, then QUAC-TRNG introduction and row-activation mechanism.
- `#L1761-L1966` — QUAC-TRNG methodology, DRAM Bender, key results, more TRNG work, DRAM PUF, and pLUTo lookup-table execution.
- `#L1967-L2006` — Other memory technologies: Flash-Cosmos introduction and multi-wordline sensing bitwise AND setup.
