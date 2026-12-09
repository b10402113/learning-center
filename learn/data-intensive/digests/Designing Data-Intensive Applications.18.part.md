---
source: sources/data-intensive/20261209/course/Designing Data-Intensive Applications.18.part.txt
source_type: text
source_lines: 1933
part: 18
status: absorbed
absorbed_at: 2026-12-09
created: 2026-12-09
updated: 2026-12-09
---

# L1 overview

- **Data as assets and power** — Behavioral data is the true core asset behind ad-funded services, not waste "data exhaust." Because it is valuable, companies, governments, bankrupt-firm buyers, and attackers all want it; critics call it a "toxic asset" or "hazardous material" that must be balanced against the risk of ending up in hostile hands.
- **Remembering the Industrial Revolution** — The information age invites comparison to industrialization: major gains but also pollution and exploitation that took decades to regulate. Schneier's framing: data is the information age's pollution problem, and privacy protection is its environmental challenge.
- **Legislation and self-regulation** — Data-protection law (e.g., the 1995 EU Directive) demands specified, explicit purposes and minimal data, which runs against Big Data's explore-and-combine ethos. The author argues for a culture shift toward respecting users, self-regulation, purging unneeded data, and cryptographic access control.
- **Summary** — Recaps the book's themes: no single tool fits all, so systems compose batch/stream processing; systems of record feed derived state through loosely coupled asynchronous transformations; integrity comes from idempotence and asynchronous constraint checks rather than distributed transactions; engineers bear an ethical responsibility.
- **References** — Bibliography of 114 cited works spanning data systems, distributed systems, streaming, consensus, and ethics/surveillance.
- **Glossary** — Alphabetical short definitions (async, atomic, backpressure, CAP, causality, consensus, derived data, ETL, linearizable, quorum, serializable, 2PC, etc.).
- **Index** — Alphabetical index covering letters A through E (aborts, ACID, Avro, B-trees, CAP, causality, consensus, change data capture, consensus, Datalog, document model, derived data, etc.).

# L2 detail

- `#L1-L49` — "Data as assets and power": behavioral data as the service's core asset vs. "data exhaust"; data brokers and startup valuations built on surveillance; governments, bankruptcy sales, and breaches; "toxic asset"/"hazardous material"; civic hygiene and future governments.
- `#L50-L88` — "Remembering the Industrial Revolution": technology brings growth but also pollution and worker exploitation; safeguards arrived slowly and cost business but benefited society; Schneier's quote that data is the information age's pollution and privacy its environmental challenge.
- `#L89-L132` — "Legislation and self-regulation": 1995 EU Data Protection Directive's purpose-limitation and data-minimization rules conflict with Big Data exploration; balancing medical-data benefits against privacy risk; call for tech-culture shift, respecting users, self-regulation, educating users, purging data, and cryptographic access control.
- `#L133-L195` — "Summary": chapter recap—compose specialized tools, use batch and event streams, designate systems of record and derive state asynchronously, recast as unbundled databases, ensure correctness with idempotent operations and async constraint checks, add audits, and weigh the ethical harms and responsibilities of data systems.
- `#L196-L496` — "References": numbered bibliography [1]–[114] covering integration, streaming, unbundling, transactions, consensus, replication, encoding, and data-ethics/surveillance literature, ending with the closing page markers.
- `#L497-L561` — Glossary intro and terms from *asynchronous*, *atomic*, *backpressure*, *batch process*, *bounded*, *Byzantine fault*, and *cache*.
- `#L562-L662` — Glossary: *CAP theorem*, *causality*, *consensus*, *data warehouse*, *declarative*, *denormalize*, *derived data*, *deterministic*, *distributed*, *durable*, *ETL*, and *failover*.
- `#L663-L798` — Glossary: *fault-tolerant*, *flow control*, *follower*, *full-text search*, *graph*, *hash*, *idempotent*, *index*, *isolation*, *join*, *leader*, *linearizable*, *locality*, *lock*, *log*, and *materialize*.
- `#L799-L876` — Glossary: *node*, *normalized*, *OLAP*, *OLTP*, *partitioning*, *percentile*, *primary key*, *quorum*, *rebalance*, and *replication*.
- `#L877-L952` — Glossary: *schema*, *split brain*, *secondary index*, *serializable*, *shared-nothing*, *skew* (load and timing), *stored procedure*, *stream process*, *synchronous*, and *system of record*.
- `#L953-L1010` — Glossary: *timeout*, *total order*, *transaction*, *two-phase commit (2PC)*, *two-phase locking (2PL)*, and *unbounded*, plus closing page markers.
- `#L1011-L1217` — Index entries under **A**: aborts, abstraction, ACID, acknowledgements, actor model, aggregation, agreement, Akka, algorithms, all-to-all topologies, Amazon/AWS, amplification, AMQP, analytics, anti-caching, many Apache projects, Avro, and AWS/Azure.
- `#L1218-L1314` — Index entries under **B**: B-trees, backpressure, backups, batch processing, Bayou, Beam, bias, Bigtable, binary encodings, Bitcask, Bitcoin, blockchains, Bloom, BookKeeper, bounded datasets, BSP model, and Byzantine faults.
- `#L1315-L1509` — Index entries under **C** (first half): caches, CAP theorem, Cascading, Cassandra, causal dependencies/causality, CEP, certificate transparency, chain replication, change data capture, changelogs, checkpointing, chronicle model, clocks, cloud computing, column-oriented storage, commits, compaction, compare-and-set, compatibility, compensating transactions, and concurrency.
- `#L1510-L1688` — Index entries under **C** (second half): conflicts and conflict resolution, congestion, consensus, consistency, constraints, consumers, convergence, coordination, coordinator failure, copy-on-write, correctness, data corruption, Couchbase, CouchDB, CPUs, CRDTs, cryptography, CSV, and Cypher.
- `#L1689-L1933` — Index entries under **D** and **E**: data cubes/format/integration/lakes/models/warehousing, dataflow, Datalog, Datomic, deadlocks, declarative languages, delays, denormalization, derived data, deterministic operations, distributed filesystems/systems/transactions, document model, dual writes, durability, dynamic partitioning, Dynamo-style databases, and E entries (edges, edit distance, effectively-once semantics).
