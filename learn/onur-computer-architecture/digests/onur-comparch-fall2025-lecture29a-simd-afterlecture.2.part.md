---
source: sources/onur-computer-architecture/20261221/course/onur-comparch-fall2025-lecture29a-simd-afterlecture.2.part.txt
source_type: text
source_lines: 1484
part: 2
status: absorbed
absorbed_at: 2026-12-21
created: 2026-12-21
updated: 2026-12-21
---

# L1 overview

- Continues gather/scatter operations and covers masked/predicated vector execution, including simple and density-time implementations.
- Addresses bank conflicts in matrix multiplication, stride/bank-count coprime conditions, matrix storage formats, and randomized address-to-bank mapping.
- Revisits array vs vector processors, vector unit lane structure, vector instruction-level parallelism, automatic code vectorization, and Amdahl's law.
- Surveys SIMD ISA extensions in modern CPUs: packed arithmetic, MMX, SSE, AVX, AMX, and the MMX chroma-key image overlay example.
- Shows SIMD inside ML accelerators: Cerebras WSE as a MIMD machine with SIMD tiles, and Brainwave soft vector processing on FPGAs.
- Covers fine-grained multithreading: context switching every cycle, pipeline utilization, advantages/disadvantages, and the Sun Niagara example.

# L2 detail

- `#L1-L10` — Continuation of gather/scatter indexed load/store code snippet and slide number.
- `#L11-L46` — Gather/scatter operations, index vectors, and scatter example.
- `#L47-L118` — Conditional operations in loops, VMASK, predicated execution, and masking examples.
- `#L119-L198` — Masked vector instruction implementations: simple vs density-time.
- `#L199-L221` — Stride/bank-count conditions and row-major vs column-major matrix storage.
- `#L222-L327` — Bank conflicts in matrix multiplication and how different strides cause them.
- `#L328-L358` — Minimizing bank conflicts: more banks/ports, data layout, randomized mapping, and Rau reading.
- `#L359-L496` — Array vs vector processors revisited and vector instruction execution in time/space.
- `#L497-L552` — Vector unit structure with partitioned registers and lanes, plus vector instruction-level parallelism.
- `#L553-L630` — Automatic code vectorization, vector/SIMD processing summary, and Amdahl's law recap.
- `#L631-L680` — End of core lecture, "covered until this point," and transition to future-lecture slides.
- `#L681-L744` — SIMD ISA extensions, packed arithmetic, and Intel Pentium MMX operations.
- `#L745-L765` — Intel Pentium MMX operations detail.
- `#L766-L916` — MMX image overlay (chroma keying) examples I and II.
- `#L917-L966` — Progression from MMX to SSE, AVX, and AMX in x86.
- `#L967-L1033` — SIMD operations in ML accelerators and Cerebras WSE-1/WSE-2 specs.
- `#L1034-L1192` — Cerebras size/place/route, MIMD machine with SIMD processors, tile detail.
- `#L1193-L1209` — SIMD operations in FPGA accelerators (Brainwave) and soft vector units.
- `#L1210-L1484` — Fine-grained multithreading concept, pipeline example, Niagara, advantages/disadvantages, and lecture links.
