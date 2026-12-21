---
source: sources/onur-computer-architecture/20261221/course/onur-comparch-fall2025-lecture28-systolicarrays-afterlecture.txt
source_type: text
source_lines: 1180
status: absorbed
absorbed_at: 2026-12-21
created: 2026-12-21
updated: 2026-12-21
---

# L1 overview

- Course and research-group logistics: bachelor's seminar, SAFARI research areas, alumni, and project opportunities.
- Frames systolic arrays as a special-purpose execution model with a regular array of processing elements, rhythmic data flow from memory, and balanced computation/I/O bandwidth.
- Motivates systolic computation with convolution and CNNs, showing how convolution maps to matrix multiplication and how neural networks grew from AlexNet to GoogLeNet and ResNet.
- Works through convolution and 2D systolic array matrix-multiply examples, orchestration of inputs/outputs, PE accumulators, and chained systolic systems.
- Discusses systolic array pros/cons, programmability extensions, pipelined/pipeline-parallel programs, and stages of pipelined execution.
- Presents the WARP computer and modern systolic accelerators, especially Google TPUs (TPU1-4) and the Edge TPU memory bottleneck.
- Covers wafer-scale ML accelerators from Cerebras (WSE-1/WSE-2), Microsoft Brainwave FPGA acceleration, and the demand for performance and efficiency.

# L2 detail

- `#L1-L8` — Lecture title, instructor, institution, and date.
- `#L9-L156` — Bachelor's seminar, research opportunities, SAFARI website/newsletter, and alumni list.
- `#L157-L169` — Approaches to instruction-level concurrency, positioning systolic arrays among them.
- `#L170-L209` — Required and recommended readings for this and next week.
- `#L210-L299` — General-purpose vs special-purpose systems, systolic arrays as specialized accelerators, motivation, and the blood-flow analogy.
- `#L300-L358` — Why systolic architectures, basic PE-array principle, differences from pipelining.
- `#L359-L538` — Convolution motivation, LeNet-5, 2D convolution example, and convolution as matrix multiplication.
- `#L539-L772` — Convolution applied courses, AlexNet/GoogLeNet/ResNet, neural network layers, and convolution formulation.
- `#L773-L808` — Systolic convolution examples I-III and separate adder/multiplier implementation.
- `#L809-L862` — Convolution orchestration, 2D systolic array matrix multiply, and chained systolic combinations.
- `#L863-L979` — Systolic pros/cons, more programmability, pipelined programs, stages, and a compression example.
- `#L980-L1007` — WARP computer example: architecture, cells, and use in vision and robotics.
- `#L1008-L1111` — TPU systolic array slides I-III, TPU2/3/4 generations, TPU readings, and Edge TPU analysis.
- `#L1112-L1180` — Cerebras WSE-1/WSE-2, Brainwave FPGA, demand for efficiency, and closing title.
