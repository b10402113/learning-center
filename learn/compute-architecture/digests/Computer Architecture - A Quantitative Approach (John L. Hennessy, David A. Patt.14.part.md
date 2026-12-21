---
source: sources/compute-architecture/20261221/course/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.14.part.txt
source_type: text
source_lines: 1156
part: 14
status: absorbed
absorbed_at: 2026-12-21
created: 2026-12-21
updated: 2026-12-21
---

# L1 overview

- Chapter 7 opener / TOC — Lists section 7.1 through 7.12 (plus case studies and references) and opens the chapter on domain-specific architectures with Moore's 2005 quote about limits to Moore's Law.
- 7.1 Introduction — Argues that Dennard scaling has ended, so general-purpose microarchitecture no longer yields large gains, and that energy per operation must fall by moving to domain-specific architectures (DSAs) with high operations per instruction. Figure 7.1 gives 90 nm energy costs (RISC instruction overhead 125 pJ, data-cache access 150 pJ, 32-bit add 7 pJ, 8-bit add 0.2–0.5 pJ, SP add 15–20 pJ). Notes NRE cost, FPGA alternatives, and software-porting challenges, then previews the five DSA guidelines, the DNN tutorial, and six DSA case studies.
- 7.2 Guidelines for DSAs — Five guidelines: dedicated software-controlled memories, spending saved resources on arithmetic units or memories, the easiest matching parallelism (SIMD/VLIW over out-of-order), narrow data types, and a domain-specific programming language. Figure 7.2 tabulates how the six DSAs (TPUv4 lite, TPUv4, A100, T4, IPU Bow, Samsung NPUv2) follow each guideline; Figure 7.3 gives a DSA glossary.
- 7.3 Example Domain: Deep Neural Networks — Covers artificial neurons (weighted sums plus nonlinearity such as ReLU), hidden layers, training versus inference, backpropagation and stochastic gradient descent, then four DNN families (MLP, CNN, RNN, Transformer) with weight/operation equations and worked examples, batching, and quantization. Figures 7.4–7.10 include model sizes/training times, Google workload shift, MLP and CNN diagrams, and Transformer attention.
- 7.4 Google's Tensor Processing Unit v4 and v4 lite, Data Center DNN Accelerators — History from 2006 to the 2013 voice-search projection and TPU v1 (80X perf/W over CPUs, 30X over GPUs). Describes TPU v4 lite: 1 vector unit with 16 MB VMEM, bf16, four 128×128 MXUs (16,384 MACs each, 138 TFLOPS), systolic execution, CMEM (28% of die), 7 nm, 1.05 GHz, compiler-compatible VLIW ISA with XLA controlling four kinds of parallelism. Contrasts TPU v4 (two TensorCores, 275 TFLOPS, 32 GiB HBM, six ICI links, 4096-chip pods over 1 ExaFLOPS) and summarizes adherence to the five guidelines.

# L2 detail

- `#L1-L25` — Chapter 7 table of contents (7.1–7.12, case studies, references), chapter title "Domain-Specific Architectures" and opening Gordon Moore quote.
- `#L26-L98` — 7.1 Introduction: end of Dennard scaling, history of general-purpose features, energy budget, why DSAs (hundreds of operations per instruction) are needed, heterogeneity.
- `#L99-L106` — Figure 7.1: energy costs in picojoules at 90 nm for RISC instruction fetch, D-cache access, and arithmetic operations.
- `#L107-L131` — 7.1 continued: NRE amortization and FPGAs, software-porting challenge, chapter roadmap and DNN domain choice.
- `#L132-L164` — 7.2 Guidelines for DSAs: intro and guideline 1 (dedicated software-controlled memories; 2-way cache uses 2.5× energy of scratchpad).
- `#L165-L287` — Figure 7.2: comparison table of the six DSAs against the five guidelines (domain, memories, MACs, parallelism, data types, languages).
- `#L288-L317` — Guidelines 2–5: more arithmetic units, easiest parallelism (SIMD/VLIW), narrower data types, domain-specific languages; other DSA domains.
- `#L318-L358` — 7.3 opening quote and intro: AI/ML comeback, DNN breakthroughs, Figure 7.3 DSA terms guide; Neurons subsection start.
- `#L359-L384` — The Neurons of DNNs: weighted sums, ReLU nonlinearity, activations, hidden layers, depth; Figure 7.4 reference.
- `#L385-L452` — Training vs. Inference intro, supervised learning, ImageNet/backpropagation/SGD, Figure 7.4 model size, dataset, and training-time table.
- `#L453-L502` — Rest of training/inference discussion (inference latency, reinforcement learning) and intro to the four popular DNN types; Figure 7.5 reference.
- `#L503-L524` — Multilayer Perceptron: form of each layer, fully connected layers, weight and operation counts, operational intensity definition.
- `#L525-L547` — Figure 7.5: popularity of production DNNs at Google from TPU v1 (2016) to TPU v4 (2022).
- `#L548-L588` — MLP worked example (4096→2048 layer, operational intensity 2) and MLP-to-CNN transition; Figure 7.6 MLP layer diagram.
- `#L589-L708` — Convolutional Neural Networks: 2×2 stencils, RGB channels, 3D feature-map stencils, weight/operation equations, worked example (392 ops/weight), Figures 7.7 and 7.8.
- `#L709-L721` — Recurrent Neural Networks: state and sequential modeling, LSTMs, weight reuse across time steps.
- `#L722-L756` — Transformer Neural Network: self-attention, parallel processing, key-value attention, BERT, GPT-2/GPT-3, LLMs; Figures 7.9 and 7.10.
- `#L757-L768` — Batches: weight reuse across inputs, effective operational intensity, minibatches and matrix formulation.
- `#L769-L787` — Quantization: reduced numerical precision, fixed-point inference, 1–16 bit widths, accuracy trade-offs.
- `#L788-L794` — Summary of DNNs: required matrix-oriented operations (VMX, MMX, stencils) and nonlinear functions (ReLU, Sigmoid, tanh).
- `#L795-L827` — 7.4 intro: history of TPU development (2006–2013), v1–v4 generations, XLA, single-core inference vs. dual-core training, unified codebase.
- `#L828-L842` — TPU v4 lite architecture: VPU, 16 MB VMEM, bfloat16, four MXUs, XLU, 138 TFLOPS; Figure 7.12 and 7.11 references.
- `#L843-L883` — Systolic execution: origin of the name, filtering flow, Figure 7.13 setup, read-once/write-once memory property.
- `#L884-L1038` — Figures: 7.11 TPU v4/v4 lite feature table, 7.12 TPU v4 lite block diagram (uncore, memories, data path), 7.13 systolic array timing sequence.
- `#L1039-L1062` — Rotated TPU systolic array, feed delay and software-visible latency; 7 nm, 1.05 GHz, <400 mm² die; Figure 7.14 floor plan with CMEM 28% and 128 MB added to reduce HBM traffic.
- `#L1063-L1109` — TPU v4 lite instruction set architecture: compiler compatibility reasons, ~400-bit VLIW bundles, XLA HLOs vs. LLOs, explicit control of instruction-, data-, memory-, and thread-level parallelism, 4D DMA.
- `#L1110-L1127` — Changes for TPU v4 vs. v4 lite: two TensorCores, shared CMEM, eight vs. four chips per host, six vs. two ICI links, 3D torus pods up to 4096 chips, 32 GiB HBM.
- `#L1128-L1156` — Summary: how TPU v4/v4 lite follow the five guidelines (20× SRAM energy efficiency, 160 MiB scratchpad, 131,072 ALUs, 2D SIMD + systolic pipeline, 16/32-bit floating point, JAX/PyTorch/TensorFlow).
