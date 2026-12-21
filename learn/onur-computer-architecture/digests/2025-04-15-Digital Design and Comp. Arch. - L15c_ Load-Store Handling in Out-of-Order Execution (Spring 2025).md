---
source: sources/onur-computer-architecture/20261221/course/2025-04-15-Digital Design and Comp. Arch. - L15c_ Load-Store Handling in Out-of-Order Execution (Spring 2025).txt
source_type: text
source_lines: 159
status: absorbed
absorbed_at: 2026-12-21
created: 2026-12-21
updated: 2026-12-21
---

# L1 overview

- Explains why memory handling is the hardest and least scalable part of an out-of-order engine: memory addresses are unknown until execution, the address space is large, and memory is shared across threads.
- Defines the memory disambiguation or unknown-address problem: a younger load may have its address ready while an older store's address is still unknown, and loads and stores may partially overlap across multiple entries.
- Compares three scheduling approaches for loads against prior stores: conservative wait-until-all-store-addresses-known, aggressive assume-independence with recovery, and a learned predictor of load-store dependence.
- Describes the store queue and load queue structures, store-to-load forwarding, and the content-addressable, range-based, size-aware, age-prioritized search needed to forward the latest bytes from pending stores.
- Notes that the store queue/forwarding logic caps the effective instruction window and makes store-heavy code particularly costly.

# L2 detail

- `#L1-L15` — Introduction to load/store handling as the most hairy part of OoO execution: differences between registers and memory in address knowledge, address width/state size, and sharing across threads; why memory dependencies must still be obeyed.
- `#L16-L56` — The unknown-address/memory disambiguation problem: store and load address generation examples, younger load executing before an older store's address is known, partial execution, and overlapping loads/stores spanning multiple stores.
- `#L57-L104` — Approaches to scheduling a load: conservative stall until all previous stores' addresses are known, aggressive assumption of independence with later checking/flush/re-execution, and intelligent dependence prediction; store buffer/store queue idea; Alpha 21264 learning example and performance comparison of the three approaches.
- `#L105-L159` — Load queue and store queue organization, store-to-load forwarding logic, content-addressable/range/age-based matching across addresses and sizes, accessing memory for bytes not covered by stores, the queue serving both scheduling and forwarding, and the scalability limit imposed by the small store buffer.
