---
source: sources/data-intensive/20261209/course/Designing Data-Intensive Applications.16.part.txt
source_type: text
source_lines: 363
part: 16
status: absorbed
absorbed_at: 2026-12-09
created: 2026-12-09
updated: 2026-12-09
---

# L1 overview

- **Data Integration** — The book's final chapter argues there is no single right tool; complex applications must cobble together several specialized systems, so the real challenge is mapping tools to circumstances and integrating the many representations of data across an organization.
- **Deriving data and reasoning about dataflows** — Keep one system of record and derive other views (search index, caches, analytics) from it, ideally by funneling all writes through a single total order so derived systems can be updated deterministically and idempotently.
- **Derived data versus distributed transactions** — Both achieve consistency by different means: transactions use locks and atomic commit for linearizability, while log-based derived data uses ordering plus deterministic retry/idempotence and is usually asynchronous, lacking read-your-writes by default.
- **Limits of total ordering and causality** — A single totally ordered log breaks down under partitioning, multi-datacenter deployment, microservices, and offline clients; total order broadcast equals consensus, which still does not scale past one node, so subtle causal dependencies (the unfriend example) can be lost.
- **Batch and stream processing** — Both derive datasets; the core difference is bounded versus unbounded inputs, and the line is blurring (Spark microbatches over batch, Flink batch over streaming). Functional, deterministic pipelines make derived state easier to reason about and tolerate faults.
- **Maintaining derived state and evolution** — Asynchronous derived state contains failures locally where distributed transactions amplify them, and reprocessing existing data enables large-scale restructuring for schema evolution, illustrated by the 19th-century railway gauge migration.

# L2 detail

- `#L1-L22` — Closing bibliography entries [93]–[100] for Chapter 11: asynchronous snapshots, fast data, exactly-once semantics, KIP-98, idempotence, deterministic replay, rollback-recovery, Kafka Streams.
- `#L23-L38` — Chapter 11 "Summary" marker and page 487; start of Chapter 12 "The Future of Data Systems" with the Aquinas epigraph on a captain's last end being navigation, not preserving the ship.
- `#L39-L58` — Chapter 12 introduction: shifts to opinion and first person, speculating on how systems should be; recaps the book's goal of reliable, scalable, maintainable applications and previews designing better, evolvable systems.
- `#L59-L86` — "Data Integration": for any problem there are several solutions with different trade-offs; software must pick one approach, tool choice depends on circumstances, and complex apps must combine multiple specialized pieces.
- `#L87-L118` — "Combining Specialized Tools by Deriving Data": OLTP plus full-text search index example, search indexes unsuitable as system of record; growing representations (analytics, caches, ML, notifications) make integration harder, and "99% need X" claims mislead.
- `#L119-L153` — "Reasoning about dataflows": be clear on write order and derivation; change data capture makes an index entirely derived from the system of record; direct writes to two systems risk conflicting order (Figure 11-4); funnel writes through one total order via state machine replication.
- `#L154-L190` — "Derived data versus distributed transactions": locks and atomic commit versus log ordering and idempotent retry; transactions give linearizability/read-your-writes while derived systems are asynchronous; XA has poor fault tolerance; log-based derived data is the most promising integration path.
- `#L191-L224` — "The limits of total ordering": partitions make cross-partition order ambiguous, multi-datacenter needs a leader per datacenter, microservices have no cross-service order, offline clients see different orders; total order broadcast equals consensus, still an open research problem to scale beyond one node.
- `#L225-L268` — "Ordering events to capture causality": concurrent events need no order; the unfriend-before-message example shows lost causal dependencies; remedies include logical timestamps, event identifiers recorded at decision time, and conflict resolution (which does not help external side effects).
- `#L269-L293` — "Batch and Stream Processing": data integration's goal is getting data into the right form in the right places; outputs are derived datasets; batch inputs are bounded while stream inputs are unbounded; Spark emulates streaming via microbatches, Flink does batch over streaming, with varying performance.
- `#L294-L326` — "Maintaining derived state": batch has a functional flavor of deterministic pure functions and append-only outputs; streaming adds managed fault-tolerant state; asynchrony contains faults locally while distributed transactions amplify them; cross-partition secondary indexes are most scalable maintained asynchronously.
- `#L327-L340` — "Reprocessing data for application evolution": stream processing reflects input changes with low delay while batch reprocesses historical data; reprocessing enables full restructuring for new requirements, whereas without it schema evolution is limited to simple add-field/add-type changes.
- `#L341-L363` — "Schema Migrations on Railways": 19th-century England had competing railway gauges; after the 1846 standard, lines were converted to dual/mixed gauge with a third rail and later reverted, letting old and new coexist through a gradual, expensive migration (nonstandard gauges like BART persist).
