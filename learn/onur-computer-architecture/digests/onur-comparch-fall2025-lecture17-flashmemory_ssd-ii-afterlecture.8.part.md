---
source: sources/onur-computer-architecture/20261221/course/onur-comparch-fall2025-lecture17-flashmemory_ssd-ii-afterlecture.8.part.txt
source_type: text
source_lines: 152
part: 8
status: absorbed
absorbed_at: 2026-12-21
created: 2026-12-21
updated: 2026-12-21
---

# L1 overview

- Closing result of the lifetime analysis: SecureSSD creates no additional copy, so there is no lifetime overhead relative to an unmodified SSD.
- Selective data sanitization keeps overhead low: at most 6% slowdown even with 60% security-sensitive data across server and mobile workloads.
- Other analyses in the paper cover an empirical study of invalid data in SSDs, reliability issues in physical data destruction, pLock/bLock design-space exploration, and bLock command effectiveness.
- Evanesco's conclusion restates the two challenges (erase-before-write, overhead of physical destruction), the three mechanisms (pLock spare-cell flags, bLock SSL programming, SecureSSD selective sanitization), and the results (same reliability as unmodified SSD, validated on 160 real 3D NAND chips, 94.5% of unmodified performance, longer lifetime).
- The part closes by repeating the Evanesco paper title slide (ASPLOS 2020).

# L2 detail

- `#L1-L6` — Continuation of lifetime results: no additional copy in SecureSSD means no lifetime overhead.
- `#L8-L53` — Results: effect of selective data sanitization on normalized IOPS across security-sensitive data fractions.
- `#L55-L73` — Other analyses in the paper.
- `#L75-L95` — Outline repeated.
- `#L97-L139` — Conclusion: sanitization challenges, Evanesco mechanisms (pLock, bLock, SecureSSD), and reliability/performance/lifetime results.
- `#L141-L152` — Repeated Evanesco title slide.
