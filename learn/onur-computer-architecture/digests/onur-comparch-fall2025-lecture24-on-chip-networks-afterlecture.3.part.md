---
source: sources/onur-computer-architecture/20261221/course/onur-comparch-fall2025-lecture24-on-chip-networks-afterlecture.3.part.txt
source_type: text
source_lines: 1501
part: 3
status: absorbed
absorbed_at: 2026-12-21
created: 2026-12-21
updated: 2026-12-21
---

# L1 overview

- Finishes MinBD's performance-power spectrum, die area and critical-path comparisons, and conclusions: best energy efficiency of evaluated routers, 36% area reduction and 31% power reduction vs buffered, ~8.1% high-load speedup over bufferless.
- Surveys related on-chip network work: HAT (heterogeneous adaptive throttling), bufferless hierarchical rings, real-system implementations, a review of bufferless interconnects, and studies of on-chip vs off-chip congestion control showing application-aware congestion control improves throughput.
- Introduces application-aware packet scheduling: routers arbitrate among VCs, inputs, and applications; existing round-robin/age policies are local and application-oblivious, causing contradictory decisions across routers and unfair treatment of heterogeneous applications.
- Shows the STC (stall-time criticality) scheduling example where globally coordinated application-aware priority reduces stall cycles compared with round robin and age.
- Explains slack-based packet scheduling (Aergia): a packet's slack is how many cycles it can be delayed without hurting application performance, created by memory-level parallelism and overlapped latency; prioritize low-slack packets.
- Shows packets have very different slack distributions across applications and within a single application, motivating local-slack estimation and priority schemes.
- Describes Aergia's slack priority estimation: Slack(P) = max latency of predecessors minus latency of P, approximated with predecessor L2-miss bits, own L2-miss bit, and hop-distance estimate, plus L2 miss predictors and outstanding-miss lists.
- Reports Aergia system performance and fairness improvements: ~10.3% throughput from Aergia, ~16.1% with SJF, and ~30.8% fairness improvement, with an outline of future directions.

# L2 detail

- `#L1-L28` — End of MinBD performance-power spectrum: MinBD is the most energy-efficient (performance per watt) among the evaluated router designs.
- `#L29-L129` — MinBD die area and critical path comparison (3% area over CHIPPER, 36% less area than buffered, 7–8% critical-path increase) and MinBD conclusions with NOCS citation.
- `#L130-L252` — HAT title and abstract, bufferless hierarchical rings and their real-system incarnations, a review of bufferless interconnects, and summaries of eight years of deflection-routing research.
- `#L253-L325` — On-chip vs off-chip congestion control references, SIGCOMM 2012 study summary: congestion limits scalability, self-throttling prevents collapse, application-aware congestion control improves throughput 27% and scales to 4096 cores.
- `#L326-L435` — Heterogeneous multi-NoC design reference and introduction to packet scheduling: which packet to choose for an output port, common round-robin/age/VC-priority strategies, and the need for application-aware policies in multi-core systems.
- `#L436-L669` — Application-aware prioritization motivation: router/VC scheduling conceptual view shared by multiple applications, problems of local and application-oblivious policies (contradictory decisions, heterogeneous applications), and the proposed global scheduler.
- `#L670-L1030` — STC scheduling worked example comparing round robin, age, and STC ordering across batches, showing STC's lower average stall cycles, followed by the application-aware prioritization paper reference.
- `#L1031-L1070` — Aergia slack-based packet scheduling paper citation and introduction to the concept of packet slack.
- `#L1071-L1217` — Slack definition (cycles a packet can be delayed without hurting performance), source of slack from MLP/latency overlap, worked slack example, and slack distribution plots showing many non-critical packets and some zero-slack critical ones.
- `#L1218-L1400` — Diversity of slack across applications and within a single application, motivating per-packet slack estimation; start of priority estimation formula and latency predictors.
- `#L1401-L1501` — Slack priority estimation details (predecessor list, L2 miss prediction, hop estimate using ΔX+ΔY), system-performance results (SJF, Aergia, Aergia+SJF speedups), and the start of network-unfairness results.
