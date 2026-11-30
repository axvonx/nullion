# Scope: Name a TCP congestion control algorithm
id: tcp-congestion-control-algorithm · by: claude (draft: the owner may veto any line)

A named sender-side algorithm that grows or shrinks TCP's congestion window in response to packet loss, measured delay, rate or explicit congestion marks. The name may come from its designers, its implementers or its paper, and it may be the Linux module, the RFC or the research-paper title. Players name the algorithm, not a stack, queue discipline or tuning knob.

## Sub-kinds
- loss-based: Reno, NewReno, CUBIC, BIC, HighSpeed TCP, Scalable TCP, Hybla, Westwood+
- delay-based: TCP Vegas, FAST TCP, CDG (CAIA Delay-Gradient)
- model- or rate-based: BBR, BBRv2
- ECN-based: DCTCP, TCP Prague, D2TCP
- hybrid: TCP Illinois, TCP Veno, YeAH-TCP, Compound TCP
- low-priority or background: TCP-LP

## Main sources
- torvalds/linux/net/ipv4: Linux IPv4 TCP congestion modules (91 names new to the bank)
- TCP congestion control: Wikipedia list of TCP congestion control algorithms (90 names new to the bank)
- freebsd/freebsd-src/sys/netinet/cc: FreeBSD congestion control modules (4 names new to the bank)

## In
- Any algorithm named in an RFC, a Linux `tcp_*` congestion module, or a research paper that defines a window-adjustment rule.
- Algorithms usable on any TCP stack, including those whose main deployment was in another OS or in a research testbed.
- Variants with their own name (Westwood+, BBRv2), counted as their own entries.

## Out
- Active queue management and queue disciplines: RED, CoDel, PIE, fq, fq_codel. These act on queues, not the sender's window.
- Loss detection and recovery mechanisms: SACK, RACK, TLP, F-RTO. These decide what was lost, not how the window responds.
- Explicit-signal mechanisms: ECN itself (RFC 3168) and AccECN. Only the algorithms that consume the marks count (DCTCP, Prague).
- Other transports and their own control loops: QUIC, SCTP, DCCP, and the rate control inside a QUIC implementation. Algorithms named here still count when they run over TCP.
- Config symbols and sysctls: `net.ipv4.tcp_congestion_control`, `tcp_available_congestion_control`, the `TCP_CONGESTION` socket option.
- Tools that measure, set or test: `ss`, `iperf`, `tc`, `ethtool`, and the kernel framework API (`struct tcp_congestion_ops`).
- Flow control and the receive window.
- Per-connection instances and flow names.

## Examples
- off-by-one: Reno, CUBIC
- npe: TCP Vegas, BBR
- leak: Westwood+, TCP Illinois
- race: FAST TCP, CDG
- heisenbug: TCP-LP, Compound TCP
