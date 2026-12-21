---
source: sources/onur-computer-architecture/20261221/course/2025-05-17-Digital Design and Comp. Arch. - L22_ Caches (Spring 2025).txt
source_type: text
source_lines: 307
status: absorbed
absorbed_at: 2026-12-21
created: 2026-12-21
updated: 2026-12-21
---

# L1 overview

- Recaps memory hierarchy, temporal and spatial locality, and defines a cache broadly as any structure that remembers used or produced data, covering hardware-managed, software-managed, compiler-managed, and web caches.
- Introduces cache block/line structure (data plus tag/valid metadata) and the three placement policies: fully associative, direct-mapped, and set-associative (with direct-mapped and fully associative as extremes of set associativity).
- Works through a toy 8-bit-address, 8-byte-block direct-mapped cache example, deriving offset/index/tag bit fields, hit checks, and conflict misses; then extends to 2-way, 4-way, and fully associative caches with CAM-style tag search and diminishing returns from associativity.
- Covers replacement: random, FIFO, LRU, NMRU, LFU, cost-aware, hybrid, and Belady's optimal; explains LRU bit storage (1 bit for 2-way, 24 orderings/5 bits for 4-way, n! in general), approximate LRU schemes, cyclic-access thrashing, and LRU vs random behavior.
- Explains write handling: write-through vs write-back with a dirty bit, allocate vs no-allocate on write miss, and subblock/sector caches with per-sector valid bits for partial-block writes; also unified vs split instruction/data caches.
- Covers multi-level cache design: L1 small/fast/low-associativity with parallel tag-data access, L2/L3 larger/highly associative with serial tag-data access for energy, parallel vs serial next-level access and filtering effects, plus inclusive/exclusive/non-inclusive hierarchies.
- Grounds the discussion in real designs (Apple M1, AMD 3D-stacked L3, IBM Power10, GPU L1/shared scratchpad, A100/H100 copy paths) and repeatedly emphasizes tradeoffs, variable miss cost, and memory-level parallelism.

# L2 detail

- `#L1-L37` — Recap of memory hierarchy and locality; cache as a general structure across hardware/software/web/scratchpad; block and tag metadata; placement policies fully associative, direct-mapped, and set-associative, including the equivalence of extremes.
- `#L38-L59` — Cache design decisions (placement, replacement, granularity, writes, instruction/data); tag store vs data store; hit rate and average memory access time; caveat that lowering AMAT is not always the best end-to-end performance goal.
- `#L60-L97` — Direct-mapped toy cache walkthrough: 8-bit addresses, 8-byte blocks, 8 block entries, bit partitioning (3 offset, 3 index, 2 tag), valid-bit and tag comparison, byte multiplexing; conflict misses vs capacity misses and the 0% hit-rate alternating-block example.
- `#L98-L123` — Set-associative caches: 2-way (two columns) and 4-way examples, tag comparison across ways, CAM-style search within a set, address re-partitioning, fully associative extreme with 0 index bits, and parallel vs serial tag-comparison latency tradeoffs.
- `#L124-L159` — Associativity returns and diminishing returns; priority concepts of insertion, promotion, and eviction; replacement options random, FIFO, LRU, NMRU, LFU, refetch-cost-aware, hybrid, and optimal; why optimal is ill-defined; pause before break.
- `#L160-L197` — LRU implementation cost: 1 bit for 2-way, 24 possible orders requiring 5 bits for 4-way, counting n! orderings vs n log n encodings; decoding-logic complexity; approximate LRU (NMRU, hierarchical, victim); cyclic 5-block access causing 0% hit rate with 4-way LRU (set thrashing); LRU vs random, set sampling, hybrid, and ML policies.
- `#L198-L208` — Belady's optimal replacement (evict block referenced furthest in the future), its causality problem, trace-based simulation to estimate improvement headroom, and why OPT minimizes miss rate but not execution time when miss latency/cost varies and MLP exists.
- `#L209-L240` — Tag entry contents (valid, tag, replacement bits, dirty); write-through vs write-back with dirty bit; bandwidth/energy and coherence tradeoffs; allocate vs no-allocate on write miss and implications for block transfer and locality.
- `#L241-L253` — Partial-block writes and subblock/sector caches with separate valid bits per subblock; updating only the touched subblock on a write; transferring only some subblocks on reads and the risk of losing spatial locality.
- `#L254-L260` — Unified vs separate instruction and data caches: dynamic space sharing and utilization vs mutual eviction/trashing; pipeline timing of instruction fetch vs data access; separate L1 caches with unified L2/L3.
- `#L261-L271` — Level-specific cache design: L1 speed/cycle-time focus, small size, low associativity, parallel tag/data access; L2/L3 larger, highly associative, serial tag/data to save energy; emerging memory technologies for capacity and energy.
- `#L272-L278` — Serial vs parallel accesses to the next cache level: speculative parallel latency hiding vs filtered serial traffic; how upper levels filter accesses and change observed locality and management policies at lower levels.
- `#L279-L307` — Industry examples (Apple M1 private/shared caches, AMD 3D-stacked L3, IBM Power10, GPU L1 vs software-managed shared memory, A100/H100 bypass/direct-copy features, L2 adoption history) and inclusive, exclusive, and non-inclusive hierarchy policies; lecture wrap-up.
