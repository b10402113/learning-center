---
source: sources/onur-computer-architecture/20261221/course/2025-05-16-Digital Design and Comp. Arch. L21_Memory Organization, Technology, Hierarchy & Caches (Spring 2025).txt
source_type: text
source_lines: 615
status: absorbed
absorbed_at: 2026-12-21
created: 2026-12-21
updated: 2026-12-21
---

# L1 overview

- Recaps DRAM subsystem hierarchy (channel → DIMM/rank → chips → banks → rows/columns) and explains cost-driven choices: shared buses, one-rank-at-a-time access, 8 chips × 8 bits = 64-bit word, banked arrays, row buffer of sense amplifiers.
- Details DRAM operation at the circuit level: cross-coupled sense amplifier, 1T1C capacitor cell, charge sharing, destructive read, sense amplification, charge restoration, precharge to VDD/2, and subarray partitioning for short bit lines/low latency.
- Explains row-buffer hits vs conflicts, precharge/activate/column phases, access latencies (~25 ns hit vs ~75 ns conflict, hundreds of CPU cycles), and how 64-byte blocks are mapped and fetched as eight 8-byte transfers across a rank.
- Compares memory technologies: DRAM (1T1C, dense, cheap, leakage/refresh, destructive reads, special fab), SRAM (6T cross-coupled inverter, fast, no refresh, logic-compatible, costly/low density), PCM/Optane (nonvolatile, scalable, endurance issues), plus charge-based vs resistive memories (MRAM, memristor) and flash/SSD history.
- Motivates memory hierarchy: ideal memory requirements conflict (bigger is slower, faster is costlier), real 2023 latency/cost/energy trade-off tables, and locality principles (temporal and spatial) that make multi-level hierarchies work.
- Explains temporal caching (Wilkes' fast-core-memory slave), spatial caching via 64-byte blocks (IBM 360/85), and the bookshelf analogy for capacity/replacement and data mapping.
- Covers cache integration in pipelines (L1 single-cycle size limits), hardware-managed vs programmer-managed/scratchpad caches (GPUs, ML accelerators), early core/drum/flash memory history, tag + data stores.
- Derives the recursive hierarchical perceived-access-time equation and evaluates Pentium 4 (16 KB L1, 1 MB L2, 3.6 GHz) under different L1/L2 miss-rate combinations (e.g., 90%/90% vs 99%/1% giving 4.2 vs 5-cycle perceived L1 latency).

# L2 detail

- `#L1-L29` — Opening/logistics, extra credit, recommended readings; recap that memory is critical and overview of the hierarchical DRAM subsystem structure.
- `#L30-L55` — DRAM organization recap: channels and DIMMs, ranks sharing address/command/data buses with rank select, 8 chips × 8 bits per rank, cost-driven pin limits, bank partitioning and bank-level pipelining, bank as 2D array with row buffer and column mux.
- `#L56-L108` — Row-buffer access model: row and column addresses, row decoder/word line, sense-amplifier row buffer, column multiplexing; row-buffer hit vs conflict (precharge, activate, column read) and resulting latencies (25 ns vs 75 ns, >350 CPU cycles), sequential access benefits and random-access penalties; caching analogy.
- `#L109-L205` — Subarray partitioning to shorten bit lines; detailed DRAM cell/sense-amplifier operation: cross-coupled sense amp enabled signal, VDD/2 precharge, 1T1C charge sharing, amplification, charge restoration, destructive read; building subarrays (512 cells/bit line), bank IO, row/column address distribution, precharge circuitry.
- `#L206-L239` — Accessing a 64-byte block: mapping to one rank, eight chips contributing 8 bits each, 8 sequential IO cycles/columns of 8 bytes (64 bits each) from the row buffer to assemble 64 bytes; variants (LPDDR, HBM) share core principles.
- `#L240-L269` — DRAM details: capacitor leakage, periodic refresh every ~32–64 ms and at high temperature, volatile nature; SRAM 6T cell with cross-coupled inverters and access transistors, comparison of bank abstraction and read sequence (row decode, word line, bit lines, sense, column decode, precharge) for DRAM and SRAM.
- `#L270-L325` — SRAM usage for all on-chip caches, latency dominated by word/bit-line interconnects and precharge; no refresh due to feedback; DRAM vs SRAM trade-offs (speed vs density/cost, refresh, logic-compatible vs special fab); phase-change memory (chalcogenide amorphous/crystalline, optical/electrical read, Intel 3D XPoint/Optane), PCM vs DRAM table (speed, density, refresh, nonvolatile, endurance, energy).
- `#L326-L357` — Break; charge-based vs resistive memory taxonomy, STT-MRAM (magnetic polarity/resistance), memristor atomic structure; emerging technologies and flash memory's long path to SSDs; processing-in-memory motivation.
- `#L358-L424` — Memory hierarchy motivation: most of a system is memory (caches, DRAM, storage); ideal memory requirements conflict; bigger/slower and faster/costlier trade-offs across SRAM→DRAM→PCM→SSD→disk→tape; 2023 latency and $/MB tables, energy per access; rationale for multiple progressively larger/slower levels and locality of reference.
- `#L425-L459` — Hierarchy example CPU/registers/L1/L2/main memory/disk with latency, cost, size, bandwidth trends; three-level cache hierarchy; locality principle defined with human analogies; temporal locality (reused variables, loops) and spatial locality (arrays, sequential PCs, stride) in programs.
- `#L460-L500` — Temporal locality caching: hardware-managed automatic fast memory, Wilkes' 1960s small fast core memory as slave to large slow memory; spatial locality: cache blocks and fetching 64 bytes per load, IBM 360/85 64 KB cache with 64-byte blocks; bookshelf/hand/desk analogy for hierarchy, capacity, replacement and data mapping.
- `#L501-L551` — Cache-pipeline integration: single-cycle L1 access forces small size, motivating L2 and OoO latency tolerance; hardware automatic vs programmer-managed caches/scratchpads (GPU L1/scratchpad configurable, ML accelerator 42 KB scratchpads, 18 GB total); core/drum memory history, Intel 1103 DRAM replacing core memory; tag store + data store definition; modern hierarchy management layers (compiler-managed registers, hardware caches, system-managed virtual memory/swap).
- `#L552-L615` — Hierarchical latency analysis: intrinsic access time t_i vs perceived access time T_i, hit/miss rates (h+m=1), recursive equation T_i = t_i + m_i × T_{i+1}; design levers (capacity, replacement, prefetch, next-level latency, intermediate levels); Pentium 4 worked example (16 KB L1 4 cycles, 1 MB L2 18 cycles, 50 ns memory) computing perceived latency for 90%/90%, 99%/1%, 95%/1%, and 99%/50% miss-rate combinations (~4.2–7.6 cycles L1) showing different designs can yield similar perceived latency.
