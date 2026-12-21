---
source: sources/onur-computer-architecture/20261221/course/2025-05-24-Digital Design and Comp. Arch. - L24_ Virtual Memory (Spring 2025).txt
source_type: text
source_lines: 433
status: absorbed
absorbed_at: 2026-12-21
created: 2026-12-21
updated: 2026-12-21
---

# L1 overview

- Motivates virtual memory from the ideal-memory goals (zero latency, infinite capacity, zero cost, infinite bandwidth) and explains the virtual-to-physical address abstraction, why the system hides physical memory details, and the portability vs system-complexity tradeoff.
- Lists benefits (per-process virtual spaces, relocation, isolation/protection, code and data sharing) and the problems of direct physical addressing (limited physical memory, multi-program coordination, relocation, protection, 64-bit ISA vs small physical memory).
- Explains page-based translation: pages vs frames, demand paging, the page table as a dictionary/fully associative cache of pages, VPN-to-PFN translation with unchanged page offset, page table entries (valid, permissions, replacement, dirty), and walks through concrete translation examples including a not-present/disk case.
- Shows why flat page tables are enormous (64-bit VA/40-bit PA example: 2^54 bytes per process) and introduces multi-level hierarchical page tables (9-bit chunks, 4 levels, CR3, tree/pointer chasing) at the cost of four memory accesses per walk.
- Covers page faults: minor vs major faults, OS handling, I/O controller and DMA for disk-to-memory transfer, page replacement via LRU approximation and the clock algorithm, and the physical-memory-as-cache-for-disk analogy.
- Explains memory protection and isolation: per-page permissions, shared read-only library pages, privilege levels, multi-granular protection in 32-bit page tables; then row hammer bit flips, victim rows, and the Project Zero page-table-spraying privilege-escalation attack.
- Speeds up translation with the MMU, TLBs (instruction/data split, L2 unified, three page sizes 4KB/2MB/1GB, parallel lookup), hardware vs software TLB miss handling, hardware page-table walkers (FSM and miss registers), and page-walk caches.
- Discusses real TLB designs (Apple A14 vs Intel/AMD/ARM) and virtual-memory overheads: allocation overheads in serverless/LLM workloads (~32% of execution) and address-translation overheads in irregular workloads (~26%), plus future directions (unified CPU/GPU memory, disaggregation, virtualization) and the speaker's VM research.

# L2 detail

- `#L1-L28` — Course announcements, speaker introduction, virtual memory motivation: ideal memory properties, virtual address abstraction, programmer transparency, portability, and the programmer/system complexity tradeoff.
- `#L29-L52` — Benefits of virtual memory (relocation, isolation, sharing, per-process mapping) and downsides of direct physical addressing (limited size, multi-program coordination, protection, relocation, synchronization, 64-bit address space vs physical memory).
- `#L53-L94` — Indirection and address translation (virtual/linear to physical/real), page tables example with two applications, the four core questions (when to map, page size, where mappings live, eviction on full memory), demand paging, page table as dictionary, and page-cache analogy table.
- `#L95-L132` — Address translation sizing example (31-bit VA, 27-bit PA, 4KB pages): 19-bit VPN, 15-bit PFN, 12-bit offset; page table entry fields; step-by-step translation examples for addresses 0x00002, 0x5F20, and an invalid entry on disk.
- `#L133-L169` — Page table size explosion (64-bit VA, 40-bit PA, 2^54-byte flat table), multi-level hierarchical page tables with 9-bit chunks and four levels, CR3 base register, tree traversal, four sequential memory accesses per walk, and the 2x memory-access overhead of translation.
- `#L170-L219` — Hardware/OS cooperation on page tables and PTEs; minor vs major faults; page fault exception flow; IO controller, DMA engine, and why DMA is used instead of routing through caches; page replacement intro; break Q&A.
- `#L220-L269` — Break Q&A on why virtual memory is about automatic management; page replacement, LRU approximation and the clock algorithm with reference bits; missing-history limitation; physical memory as a cache for disk (latency, capacity, replacement slack); transition to protection.
- `#L270-L325` — Memory protection: per-process isolation, read-only shared library pages, permission checks during translation, x86 privilege levels, multi-granular protection (4KB/2MB); row hammer disturbance errors, victim rows, cache flushing, and Project Zero's page-table-spraying exploit.
- `#L326-L359` — Three major VM issues; multi-level page table access, base register, out-of-bounds/segmentation faults; speeding translation with the MMU and TLBs; TLB index/tag/data/status lookup, TLB miss path, and the high fraction of accesses filtered by TLBs.
- `#L360-L396` — Hardware- vs software-managed TLB miss handling (MIPS exception-based example) and tradeoffs; Intel Skylake-style L1/L2 TLBs and three page sizes; L2 TLB ambiguity; hardware page-table walker FSM and miss registers, its benefits; timeline comparison of software vs hardware handling overlapping misses.
- `#L397-L433` — Page-walk caches; evolution of translation hardware and comparison of Apple A14 vs Intel/AMD/ARM TLB/page sizes; virtual memory overheads from memory allocation (serverless/LLM) and address translation (irregular workloads); future systems (unified GPU/CPU memory, memory disaggregation, hypervisors); summary and research pointers.
