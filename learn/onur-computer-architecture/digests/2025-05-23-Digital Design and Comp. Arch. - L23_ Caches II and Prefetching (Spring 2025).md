---
source: sources/onur-computer-architecture/20261221/course/2025-05-23-Digital Design and Comp. Arch. - L23_ Caches II and Prefetching (Spring 2025).txt
source_type: text
source_lines: 291
status: absorbed
absorbed_at: 2026-12-21
created: 2026-12-21
updated: 2026-12-21
---

# L1 overview

- Continues cache design: working-set size and cache size, workload-dependent miss behavior, block size and spatial locality, associativity including non-power-of-two designs (Intel Lion Cove 12-way), and the three Cs (compulsory, capacity, conflict) plus the fourth C (coherence).
- Explains cache-aware software optimizations: loop interchange for row-/column-major layouts, blocking/tiling, and compacting linked-list nodes into hot and cold data structures.
- Shows that miss count alone does not determine performance: miss latency depends on the servicing level, DRAM/queuing/remote-memory effects, and whether the miss stalls the processor; introduces memory-level parallelism (MLP) and an MLP-aware replacement policy that beats Belady's optimal on stalls (6 misses/2 stalls vs 4 stalls).
- Introduces prefetching after the break (with a note about the optional 24B multi-core coherence lecture): fetching data before demand, the food-delivery analogy, predictive address patterns, and why prefetching cannot hurt correctness.
- Covers prefetching tradeoffs: accuracy/coverage/timeliness, resource waste (bandwidth, cache pollution, energy), what patterns to predict (stream, stride, second-order deltas, repeating address sequences), when to prefetch, where to place prefetched data, and where the prefetcher sits (full L1 stream vs filtered L2/L3 stream).
- Surveys how prefetchers work: software prefetch instructions (x86 prefetch hints T0/T1/T2/NTA), hardware stream prefetching (IBM Power4 fetch-front ladder), stride prefetching per load PC with confidence, and delta-history/Markov-style prediction with cascaded-confidence lookahead.
- Notes that prefetching also applies beyond processor caches (DRAM/phase-change memory, rack-scale remote memory) and that machine-learning/RL-based prefetchers are coming next.

# L2 detail

- `#L1-L17` — Lecture opening and cache recap: memory hierarchy tradeoffs, hit/miss terminology, design parameters, and how cache size relates to hit rate and working-set size.
- `#L18-L38` — Working-set size definition and workload variation; associativity's effect on misses; non-power-of-two associativity using Intel Lion Cove's 12-way caches as an example.
- `#L39-L59` — Block-size tradeoffs (spatial locality vs transfer/energy/bandwidth cost); definitions of compulsory, capacity, and conflict misses (plus coherence miss), their causes, and high-level remedies including prefetching.
- `#L60-L89` — Three optimization goals (miss rate, miss latency/cost, hit latency); cache-aware programming examples: column-major vs row-major loop interchange, blocking/tiling for images, and splitting linked-list nodes into compact traversal and cold data.
- `#L90-L106` — Miss latency components: which level services the miss, DRAM access type, queuing, remote memory; whether a miss stalls the processor; the isolated miss A vs overlapping misses B and C example introducing MLP.
- `#L107-L130` — MLP-aware cache replacement vs Belady's optimal on parallel (P1-P4) and serial (S1-S3) access streams: OPT yields 4 stalls while MLP-aware replacement yields 6 misses but only 2 stalls.
- `#L131-L152` — Speculative early DRAM access as latency hiding; prefetching announcement and break; 24B optional lecture note; prefetching definition, food-delivery analogy, timeliness, and the fact that caches cannot hide compulsory misses.
- `#L153-L191` — Prefetching properties: prediction difficulty (regular vs pointer-like patterns), no correctness impact and no state rollback, cache-line granularity, reducing both miss rate and miss latency, software/compiler/programmer/hardware/browser prefetching; resource waste and accuracy metric; address patterns: stream, stride, second-degree deltas, and repeating sequences.
- `#L192-L224` — When to prefetch and timeliness; aggressive prefetching (fetch several ahead or jump ahead), code motion for software prefetch; where to prefetch into (cache level, prefetch-block priority/pollution, prefetcher placement relative to L1/L2/L3 and filtered streams); broader prefetch uses across memory technologies and racks.
- `#L225-L263` — How prefetching is implemented: software prefetch instructions and x86 hints (T0/T1/T2/NTA), hardware transparent prefetching, execution-based/pathfinder threads; IBM Power4 stream prefetcher fetch-front ladder; VAX-era latency-gap projection; metrics accuracy, coverage, timeliness, bandwidth, and cache pollution.
- `#L264-L291` — Stride prefetcher implementation hashed by load PC with confidence; commercial CPU stride prefetching; delta-history pattern prefetcher with cascaded confidence lookahead; closing remarks and preview of ML/RL prefetching.
