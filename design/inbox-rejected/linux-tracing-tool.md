# Rejected from the linux-tracing-tool Inbox

Lines inbox-triage.py judged not answers (Sonnet). Move one back to the bank's Inbox to rescue it.

## 2026-12-07

- Event Histograms (suggested: heisenbug) — Doc page title about histogram triggers, not a named tool.
- MIPI SyS-T over STP (suggested: heisenbug) — Doc page title for a protocol, not a tracing tool name.
- MSR Trace Events (suggested: heisenbug) — Doc page title for specific trace events, not a tool.
- NMI Trace Events (suggested: heisenbug) — Doc page title for specific events, not a tool.
- register_kprobe (suggested: race) — Kernel API function, the mechanism is kprobes.
- DynamoRIO (suggested: race) — Dynamic binary instrumentation framework, not a tracing tool per documented purpose
- Intel Pin | Pin (suggested: leak) — Binary instrumentation framework, not a tracing tool; runs on Linux but not trace-focused
- Tracing Remotes (suggested: heisenbug) — Not a known Linux tracing tool; looks like a fragment or made up

## 2026-12-07

- Suchakra (suggested: heisenbug) — A person's name (Suchakra Sharma), not a tool

## 2026-12-07

- In-kernel trace event API | 7. In-kernel trace event API (suggested: leak) — Documentation section title for an API, not a tool.
- Colony Graphs (suggested: heisenbug) — Gregg visualization, not a tracing tool.
- Deterministic Automata Instrumentation (suggested: heisenbug) — Documentation title for RV instrumentation, not a tool.
- Deterministic Automata Monitor Synthesis (suggested: heisenbug) — Documentation title for RV monitor synthesis, not a tool.
- DtkshDemos (suggested: heisenbug) — Solaris DTrace demo scripts, not a Linux tracing tool.
- ETMv4 sysfs driver | ETMv4 sysfs linux driver programming reference (suggested: heisenbug) — Driver programming reference doc title, not a tool.
- Frequency Trails (suggested: heisenbug) — Gregg visualization, not a tracing tool.
- nmi_handler | NMI Trace Events nmi_handler (suggested: race) — A single trace event, not a tool.
- Tracefs ring-buffer memory mapping (suggested: heisenbug) — Documentation page title describing a feature, not a named tool.
- flame graph (suggested: leak) — Flame graph is a visualization technique, not a tracing tool.
- timerlat and osnoise (suggested: heisenbug) — Combined title of two tracers; each is its own answer.

## 2026-12-07

- ftrace_ops | The ftrace_ops structure (suggested: heisenbug) — Internal kernel struct, not a tool

## 2026-12-18

- Generic Ring Buffer | The Generic Ring Buffer (suggested: race) — Ring buffer documentation page title, not a named tool.
- Coresight CPU Debug Module (suggested: heisenbug) — Debug module that dumps the PC on lockup, not a tracer.
- Flame Graphs (suggested: npe) — Flame graphs visualize sampled profiles; out per scope.
- FlameScope (suggested: race) — FlameScope visualizes sampled profiles; out per scope.
- HiSilicon PCIe Tune and Trace device (suggested: heisenbug) — Traces PCIe bus TLP traffic, not execution; like packet capture.
- perf_event_open | You call the perf_event_open system call (suggested: heisenbug) — A syscall underlying perf, not a tracing tool itself; alias text is a sentence.

## 2026-12-22

- stm_console (suggested: heisenbug) — STM driver that routes console log output; logging, not an execution tracer
- Hotspot (suggested: race) — Hotspot is a sampled-profile viewer, explicitly Out in scope.

## 2026-12-23

- HiSilicon PCIe Tune and Trace (suggested: heisenbug) — Traces PCIe bus transactions, not program execution
- Pixie (suggested: heisenbug) — Observability platform for request telemetry, not an execution tracer
- RenderDoc (suggested: race) — Graphics frame debugger, not an execution tracer.
- Tetragon (suggested: heisenbug) — Security observability and enforcement; auditing kind is out
- Alaz (suggested: heisenbug) — Kubernetes network service-map agent, not execution tracing
- Apache SkyWalking (suggested: leak) — APM platform, not a Linux execution tracing tool per se
- Grafana Beyla | Beyla (suggested: race) — Distributed request telemetry, not execution traces
- Bumblebee (suggested: heisenbug) — Tool for packaging/distributing eBPF programs, not tracing
- DeepFlow (suggested: race) — APM and distributed request tracing platform
- Falco (suggested: leak) — Runtime security detection, not execution trace recorder
- Gthulhu (suggested: heisenbug) — eBPF scheduler, not a tracing tool
- KubeSkoop (suggested: heisenbug) — Kubernetes network diagnosis tool
- OpenTelemetry eBPF Profiler (suggested: race) — Sampling profiler, excluded by scope
- Parca (suggested: race) — Continuous sampling profiler, excluded
- Pyroscope (suggested: race) — Continuous sampling profiler, excluded
- Sysinternals Sysmon for Linux (suggested: race) — Security event logging; auditing is out
- Trayce (suggested: heisenbug) — Container network traffic sniffer, packet capture
- bpfconf (suggested: heisenbug) — eBPF config tool, not tracing
- bpftop (suggested: race) — Top-like viewer of BPF program stats, not traces
- Coroot (suggested: race) — Observability platform, not an execution tracing tool
- eCHO (suggested: heisenbug) — eBPF learning tool, not tracing
- eCapture (suggested: leak) — Captures TLS plaintext, packet-capture style tool
- eunomia-bpf (suggested: race) — eBPF toolchain/runtime, not tracing tool
- kflow (suggested: heisenbug) — Network flow tool, not execution tracing
- Kyanos (suggested: heisenbug) — Network request analyser, packet-analysis kind
- qtap (suggested: heisenbug) — Traffic/API visibility agent, not execution tracing
- vc5 (suggested: heisenbug) — vc5 is an XDP-based layer 4 load balancer, not a tracing tool

## 2026-12-25

- RV wip monitor | Monitor wip (suggested: heisenbug) — the precision check: Kernel runtime-verification monitor (wip = wakeup in preemptive) checks a model; not a tracing tool itself, a specific monitor instance.
- CoreSight TPDA (suggested: heisenbug) — the precision check: A single CoreSight component (trace performance monitoring and diagnostics aggregator) driver, not a named tool; kept from memory only.
- S390 Debug Feature (suggested: heisenbug) — the precision check: s390 kernel debug logging facility (s390dbf); not clearly an execution tracer, and no source evidence.
- Hardware Trace Macro | HTM (Hardware Trace Macro) (suggested: heisenbug) — the precision check: IBM POWER hardware trace unit; a hardware block and not a Linux tracing tool, with no evidence.
- CoreSight Embedded Cross Trigger (suggested: heisenbug) — the precision check: A CoreSight cross-trigger hardware mechanism for debug halting, not a tracing tool; listed in kernel docs but only a component of CoreSight.
- SystemTap lwtools (suggested: heisenbug) — the precision check: systemtap-lwtools is a package of lightweight SystemTap helper scripts, a variant of SystemTap rather than its own tool; too obscure and an alias of SystemTap.
- Last Branch Record (suggested: heisenbug) — the precision check: LBR is a CPU hardware register feature that holds recent branches, not a named tracing tool; perf uses it for sampling. A hardware feature, not a Linux tracing tool.
- GFXReconstruct (suggested: heisenbug) — the precision check: GFXReconstruct captures and replays Vulkan API calls for graphics debugging. It records API traces rather than kernel or user-space execution traces, so it is a neighbouring domain and out of scope.
- VOGL (suggested: heisenbug) — the precision check: VOGL is Valve's OpenGL debugger and tracer, and the Wikipedia article confirms it exists. It captures OpenGL API call traces and works as a graphics debugger, so it is out of scope for execution tracing.
- fentry (suggested: leak) — the precision check: fentry is a BPF program attach type (BPF trampoline) rather than a standalone tracing tool. The scope names probe mechanisms such as kprobes and fprobe, but fentry is a BPF hook mechanism. It is better treated as an alias or part of eBPF and counts as an API-level attach point.
