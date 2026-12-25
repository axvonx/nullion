# Rejected from the tcp-congestion-control-algorithm Inbox

Lines inbox-triage.py judged not answers (Sonnet). Move one back to the bank's Inbox to rescue it.

## 2026-11-30

- L4S (suggested: race) — L4S is an architecture/service, not a window-adjustment algorithm.
- Fast Retransmit/Fast Recovery (suggested: npe) — Loss recovery mechanism, out of scope; not a named congestion algorithm.

## 2026-12-07

- Eifel Response Algorithm | RFC4015 (suggested: heisenbug) — Eifel Response Algorithm handles spurious retransmission recovery, not window growth; out of scope.
- RFC 5681 (suggested: leak) — RFC 5681 is an RFC number, not an algorithm name; it defines Reno-style mechanisms.

## 2026-12-07

- CJ89 (suggested: heisenbug) — Citation key, not an algorithm name.
- FF96 (suggested: heisenbug) — Citation key, not an algorithm name.
- HTH98 (suggested: heisenbug) — Citation key, not an algorithm name.
- MM96b (suggested: heisenbug) — Citation key, not an algorithm name.
- RFC 3168 (suggested: leak) — RFC 3168 is ECN itself, explicitly out of scope.
- RFC 3390 (suggested: race) — RFC number for initial window; not a named algorithm.
- RFC 3517 (suggested: race) — SACK-based loss recovery, out of scope.
- RFC 2414 (suggested: race) — RFC number about initial window; not an algorithm name.
- SCWA99 (suggested: heisenbug) — Citation key, not an algorithm name.
- https:// arxiv .org /abs /2305 .10581 (suggested: heisenbug) — URL fragment, not an answer.
- https:// doi .org /10 .1016/j .comnet .2006 .11 .005 (suggested: heisenbug) — DOI URL, not an answer.
- https:// doi .org /10 .1016/j .comnet .2008 .10 .012 (suggested: heisenbug) — DOI URL, not an answer.
- https:// doi .org /10 .1016/j .comnet .2011 .01 .014 (suggested: heisenbug) — DOI URL, not an answer.
- https:// doi .org /10 .1109 /cloudnet .2013 .6710576 (suggested: heisenbug) — DOI URL, not an answer.
- RFC 6675 SACK-based loss recovery | https:// www .rfc- editor .org /info /rfc6675 (suggested: race) — Loss recovery mechanism, out of scope.
- TCP Congestion Control (RFC 5681) | https://doi.org/10.17487/RFC5681 (suggested: npe) — RFC title describing baseline algorithms, not a single named algorithm.
- tcp_plb.c (suggested: race) — PLB is load balancing, not a window-adjusting algorithm; also a filename.

## 2026-12-18

- TFRC (suggested: leak) — Rate-based control for UDP/DCCP; does not adjust TCP's congestion window.
- Limited Transmit | RFC3042 (suggested: race) — Loss-recovery send trigger; explicitly leaves cwnd unchanged.

## 2026-12-23

- Freeze-TCP (suggested: race) — Receiver zero-window flow-control trick; scope excludes the receive window.
- Quick-Start (suggested: race) — Router-approved initial-rate signalling mechanism, like ECN, not a window algorithm.

## 2026-12-25

- Appropriate Byte Counting | RFC 3465 (suggested: heisenbug) — the precision check: ABC (RFC 3465) is a window-increase modification counting bytes acked, not a distinctly named congestion control algorithm in the scope; it's a mechanism/RFC tweak applied to Reno. Evidence line is 'None'. Rejected as not a standalone algorithm.
- Vegas-A [ 39 ] (suggested: heisenbug) — the precision check: Table citation fragment; 'Vegas-A' is a Vegas variant from the survey table, but the entry as listed includes the reference marker [ 39 ], so it is a prose fragment and not a clean name.
- Vegas-V [ 40 ] (suggested: heisenbug) — the precision check: Source line is a table cell with a citation marker; 'Vegas-V' looks like a variant of TCP Vegas and is not a clearly established named algorithm, and the name as listed includes the reference number fragment.
- BBR Tsunami (suggested: heisenbug) — the precision check: Memory-only; I can't confirm a real algorithm named this (tcp_tsunami is not a known Linux module). Likely invented.
