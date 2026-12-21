---
source: sources/onur-computer-architecture/20261221/course/onur-comparch-fall2025-lecture29b-gpu-afterlecture.1.part.txt
source_type: text
source_lines: 1064
part: 1
status: absorbed
absorbed_at: 2026-12-21
created: 2026-12-21
updated: 2026-12-21
---

# L1 overview

- Recaps the SIMD context before GPUs: Flynn's taxonomy, array vs vector processors, memory banking, vector execution, lanes, vectorization, and Amdahl's law.
- Covers SIMD ISA extensions and packed arithmetic (padd8, MMX/SSE/AVX/AMX), including the MMX chroma-key image overlay example.
- Surveys SIMD in ML accelerators: Cerebras WSE-1/WSE-2 wafer-scale chips, neural-network mapping across dies, and a MIMD machine built from 4-way SIMD FMAC tiles.

# L2 detail

- `#L1-L8` — Lecture title, instructor, institution, and date.
- `#L9-L71` — Execution-paradigm recap, readings, data-parallelism framing, and Flynn's taxonomy.
- `#L72-L163` — Array vs vector processors, memory banking, vector instruction execution, and vector unit structure.
- `#L164-L458` — Vector ILP, vector processor disadvantages, automatic vectorization, SIMD summary, and Amdahl's law recap.
- `#L459-L522` — SIMD ISA extensions, packed arithmetic, and Intel Pentium MMX operations.
- `#L523-L807` — MMX operations and image overlay (chroma keying) examples II/III, plus the MMX transition slide.
- `#L808-L859` — From MMX to SSE, AVX, and AMX in x86.
- `#L860-L1064` — SIMD in ML accelerators: Cerebras WSE-1/WSE-2, size/place/route, and MIMD-with-SIMD WSE tile architecture.
