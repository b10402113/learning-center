---
source: sources/data-intensive/20261209/course/Designing Data-Intensive Applications.5.part.txt
source_type: text
source_lines: 512
part: 5
status: absorbed
absorbed_at: 2026-12-09
created: 2026-12-09
updated: 2026-12-09
---

# L1 overview

- Avro avoids optional/required markers and uses union types with `null`; field name changes via reader aliases are backward but not forward compatible.
- How the reader obtains the writer's schema: embedded once in large files (object container files), stored per-record with a version number in databases, or negotiated at connection setup in RPC.
- Avro has no tag numbers, making it friendlier to dynamically generated schemas (e.g., dumping a relational database), whereas Thrift/Protobuf need manually assigned field tags.
- Code generation suits statically typed languages; Avro's self-describing container files work well in dynamically typed languages like JavaScript, Python, and Apache Pig.
- Schema-based binary encodings are more compact, self-documenting, allow compatibility checks, and enable compile-time type checking; they descend from ideas like ASN.1.
- Modes of dataflow: through databases, through service calls (REST/RPC), and through asynchronous message passing.
- Dataflow through databases: backward and forward compatibility required, unknown fields must be preserved, and "data outlives code" — old values persist in old encodings and migrations are expensive (schema evolution hides this).
- Archival storage encodes a consistent snapshot with the latest schema, suiting Avro container files or column-oriented Parquet.
- Dataflow through services: clients/servers, web services, SOA/microservices, and the goal of independently deployable, evolvable services.
- REST (design philosophy over HTTP, simple formats, OpenAPI) versus SOAP (XML protocol, WSDL, WS-* standards, heavy tooling, poor interoperability).
- Why RPC is fundamentally flawed: network requests are unpredictable, can time out without a result, may need idempotence on retry, have variable latency, need byte encoding, and cross language types.
- Current RPC directions: futures/promises, gRPC streams, service discovery; REST dominates public APIs while RPC targets intra-organization requests.
- RPC compatibility assumes servers upgrade first, so requests need backward compat and responses forward compat; compatibility is inherited from the encoding, and long-lived multi-version APIs are common.
- Message-Passing Dataflow is introduced as the third mode (text cuts off at the chapter section heading).

# L2 detail

- `#L1-L2` — Chapter 4 title heading and blank line.
- `#L3-L18` — Avro's null handling via union types (e.g., `union { null, long, string }`), why explicitness prevents bugs, Avro lacking optional/required markers, changing a field's datatype, and field renaming with reader aliases being backward but not forward compatible; adding a union branch likewise.
- `#L19-L41` — The writer's-schema question: why the schema cannot ship with every record (space savings), and three contexts: large files embed it once via object container files; databases use a per-record version number plus a schema-version list (e.g., Espresso); network connections negotiate the schema at setup (Avro RPC); plus footnote iv on default value being the union's first branch.
- `#L42-L61` — Page metadata, then continuation: fetching a record's version to look up the writer's schema in the database; the value of a schema-version database as documentation and compatibility check; using an incrementing integer or a schema hash as the version.
- `#L62-L94` — Dynamically generated schemas: Avro's lack of tag numbers makes it friendlier than Protobuf/Thrift for generating schemas from a relational schema when dumping a database; per-table record schemas and column-to-field mapping; handling schema changes by regenerating (no manual tag work), versus Protobuf/Thrift needing hand-assigned tags and careful generators.
- `#L95-L117` — Code generation and dynamically typed languages: Thrift/Protobuf code generation benefits statically typed languages (in-memory structures, type checking, autocompletion) but is pointless in JS/Ruby/Python; Avro's optional code generation and self-describing object container files; usefulness with Apache Pig for schema-free analysis.
- `#L118-L162` — The merits of schemas: simpler than XML/JSON Schema, wide language support, lineage from ASN.1 (1984, DER encoding for X.509 certs, tag-number evolution, but complex and badly documented); proprietary database network protocols; the four properties of schema-based binary encodings (compact, documentation, compatibility checking, code generation) and the summary comparing schema evolution to schema-on-read JSON.
- `#L163-L186` — Modes of Dataflow introduction: encoding data sent between processes, forward/backward compatibility for evolvability as a relationship between encoder and decoder, and the three flows to be explored: databases, service calls, and message passing.
- `#L187-L225` — Dataflow Through Databases: writer encodes and reader decodes; single process as message to your future self; backward compatibility necessity; multiple concurrent processes with mixed old/new code (rolling upgrades) requiring forward compatibility; the snag of old code overwriting and losing unknown fields (application-level care, Figure 4-7).
- `#L226-L255` — Different values written at different times: values aged milliseconds to years, deployments replace code quickly but data persists ("data outlives code"); migration is expensive so databases avoid it; simple schema changes like adding a nullable column without rewriting (except MySQL); Espresso using Avro; schema evolution making the database appear single-schema despite historical versions.
- `#L256-L268` — Archival storage: snapshots for backup or data warehousing encoded with the latest schema even if the source mixed eras; immutable one-shot dumps suit Avro object container files or column-oriented Parquet; forward reference to Chapter 10.
- `#L269-L316` — Dataflow Through Services (REST and RPC): clients and servers, service APIs, the web's GET/POST usage, non-browser clients (native apps, Ajax), JSON responses, servers as clients, SOA/microservices decomposition, services vs databases (application-specific APIs and encapsulation), and the goal of independently deployable, evolvable, team-owned services with cross-version compatible encodings.
- `#L317-L337` — Web services: HTTP-based services, the three usage contexts (user-device clients over the internet, intra-organization service-to-service middleware, cross-organization backend exchange including public APIs like credit card processing and OAuth), plus page metadata.
- `#L338-L375` — REST vs SOAP: opposed philosophies; REST as a design philosophy over HTTP (URLs, cache control, auth, content negotiation, popularity for cross-org integration, RESTful); SOAP as an XML protocol independent of HTTP with the WS-* standards, WSDL description, code generation, heavy tooling reliance, vendor interoperability problems and enterprise-vs-small-company adoption; OpenAPI/Swagger for describing RESTful APIs; footnotes vi (HATEOAS) and vii (SOAP vs SOA).
- `#L376-L434` — Problems with RPC: prior technologies (EJB/RMI, DCOM, CORBA) and their limits; the RPC model and location transparency; why it is fundamentally flawed — unpredictable network requests (retries), timeout with unknown outcome, retries causing duplicate actions without idempotence, variable and slower latency, byte encoding of parameters vs pointers, and cross-language datatype translation (JS large-number example); conclusion that a remote service should not be made to look like a local object, and REST's honest network nature.
- `#L435-L474` — Current RPC directions and REST tradeoffs: RPC frameworks over this chapter's encodings (Thrift, Avro, gRPC/Protobuf, Finagle, Rest.li); explicitness about remote vs local (futures/promises, gRPC streams, service discovery); binary RPC performance vs REST's experimentation, broad language support, and tooling ecosystem; REST as the predominant public-API style while RPC targets intra-organization requests.
- `#L475-L504` — Data encoding and evolution for RPC: independent deployability, the simplifying assumption that servers upgrade before clients (backward compatibility on requests, forward on responses); compatibility inherited from each encoding (Thrift/gRPC/Avro rules, SOAP XML schema pitfalls, JSON/REST compatible additions); cross-organizational boundaries forcing long-lived compatibility and multi-version APIs; lack of agreement on API versioning and common approaches (URL, HTTP Accept header, stored per-client version).
- `#L505-L512` — Message-Passing Dataflow heading and introduction: recapping flows so far (REST/RPC request-response), then page metadata at end of file.
