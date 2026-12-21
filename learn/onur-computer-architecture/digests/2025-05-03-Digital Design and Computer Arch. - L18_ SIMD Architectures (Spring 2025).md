---
source: sources/onur-computer-architecture/20261221/course/2025-05-03-Digital Design and Computer Arch. - L18_ SIMD Architectures (Spring 2025).txt
source_type: text
source_lines: 453
status: absorbed
absorbed_at: 2026-12-21
created: 2026-12-21
updated: 2026-12-21
---

# L1 overview

- Wraps up systolic arrays: Warp and Google TPU generations, accuracy vs energy where >90% of ML system energy goes to off-chip interconnect/DRAM, Cerebras wafer-scale engine, Microsoft BrainWave FPGA, and the need for memory-centric computing.
- Introduces Flynn's taxonomy (SISD, SIMD, MISD closest to systolic arrays, MIMD) and notes modern SoCs combine all of them.
- Defines SIMD as data-parallel/regular parallelism and explains time-space duality: array processors use many full-featured PEs in space, vector processors pipeline elements through one functional unit over time.
- Compares SIMD with VLIW (single instruction amortizes fetch/decode across data, vs disparate operations) and covers vector registers, vector length/stride/mask control registers.
- Details vector memory requirements: striding, row-major vs column-major matrices, memory banking/interleaving to sustain one element per cycle, bank conflicts, and the rule banks ≥ bank latency (stride coprime to banks).
- Works a quantitative example on a 50-element loop: 304 scalar dynamic instructions (~2004 cycles), pipelined scalar with 2 ports (~1504), vectorized 7 instructions (~285), vector chaining (~82), and multi-port loads/stores (~79, ~19x speedup).
- Covers vector stripmine for lengths exceeding VLEN, gather/scatter for irregular/sparse access, and vector masks for predicated conditional execution.
- Stresses Amdahl's law (serial fraction bounds speedup), Seymour Cray's scalar+vector dual design, and memory-bandwidth bottlenecks.

# L2 detail

- `#L1-L14` — Lecture introduction and course roadmap: SIMD as the foundation of GPUs, mention of the optional decoupled access-execute lecture, vector/array processors as SIMD examples.
- `#L15-L48` — Review and wrap-up of systolic arrays: advantages (efficiency, data reuse, regular design) and disadvantages (irregular parallelism, specialization); Warp linear array, Google TPU v1-v5/Trillium evolution and supporting controllers.
- `#L49-L64` — SAFARI/Google study showing >90% of ML system energy in off-chip interconnect and DRAM; motivation for balanced, memory-centric/data-centric computing across sensors, storage, memory, caches and processors.
- `#L65-L78` — Alternative ML accelerators: Cerebras wafer-scale engine (using all dies on a wafer, power and faulty-die bypass challenges) and Microsoft BrainWave FPGA soft accelerators.
- `#L79-L104` — Switching to SIMD; Flynn's taxonomy with instructions vs data axes: SISD, SIMD (array and vector processors), MISD (systolic/streaming processors), MIMD; modern SoCs combine categories; shared instruction fetch/decode across operands.
- `#L105-L165` — Data parallelism versus dataflow and thread/control parallelism; SIMD as ILP variant; time-space duality between array processors (multiple PEs in space) and vector processors (pipelining over time); vector data registers, concrete load/add/mul/store example, and SIMD vs VLIW trade-offs.
- `#L166-L218` — Vector processor fundamentals: vector definition and average-of-pairs loop; requirements (vector registers, vector length register, stride support); row-major storage and column access stride; vector instruction properties (pipelined FUs, no intra-vector dependencies/control flow, address calculation); advantages/disadvantages, Fisher quote on programmability, and Amdahl's law.
- `#L219-L240` — Class break and external hackathon announcement.
- `#L241-L250` — Continuing disadvantages: irregular parallelism (linked-list search) and memory bandwidth becoming the bottleneck for vector loads unless compute/memory balance and bank mapping are handled.
- `#L251-L268` — Vector control registers in detail: vector length (maximum/default, runtime changes), vector stride, and vmask initialization; masks as predicated execution replacing branches for if/else and selective element operations.
- `#L269-L300` — Vector functional units and heavy pipelining; Cray-1/Cray XMP scalar+vector dual mode and 16 memory banks; Seymour Cray's "two oxen or 1,000 chickens" analogy for few strong cores vs many simple cores.
- `#L301-L336` — Memory banking/interleaving: shared address and data buses/pins, independent banks, one bank access per cycle, bank conflicts; Q&A on banks being hardware, GPU HBM banking, and dynamic reconfiguration of banks.
- `#L337-L386` — Performance example: scalar assembly loop (304 dynamic instructions, ~2004 cycles), two-port/pipelined scalar (~1504 cycles), loop vectorizability, vectorized 7-instruction code, per-instruction latency formulas (latency + VLEN - 1), 16-bank word-interleaved memory, total ~285 cycles.
- `#L387-L410` — Bank count as power of two and why banks ≥ latency; stride >1 requires stride and bank count coprime; vector chaining explained (forwarding between FUs, 82 cycles) and why single-ported memory prevents overlapping loads/store (~79 cycles with separate load/store ports, ~19x).
- `#L411-L453` — Handling VLEN > register length via stripmine (e.g. 527 elements with 64-wide register) and pipeline stalls on VLEN change; gather/scatter for indirect and sparse vector access; conditional mask examples and two mask implementations (execute-all-then-suppress vs scan/compact) with when each is preferable.
