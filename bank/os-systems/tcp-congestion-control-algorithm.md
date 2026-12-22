# Name a TCP congestion control algorithm
id: tcp-congestion-control-algorithm · domain: os-systems · status: approved
> Any named algorithm that adjusts TCP's congestion window, from RFCs, Linux tcp_* modules or research papers.

## Off-by-one
- Reno | TCP Reno | Reno TCP (auto)
- additive increase/multiplicative decrease | AIMD (auto)

## Null pointer exception
- BBR | TCP BBR | Bottleneck Bandwidth and Round-trip propagation time | BBRv1 | BBRv1 [ 44 ] (auto)
- TCP Tahoe | Tahoe (auto)
- NewReno | cc_newreno | TCP NewReno (auto)
- CUBIC | TCP CUBIC | cc_cubic | CUBIC TCP (auto)

## Race condition
- Generalized FAST TCP (auto)
- XCP | Explicit Control Protocol (auto)
- HSTCP-LP | HSTCP-LP [ 45 ] (auto)
- HyStart++ | RFC9406 (auto)
- C2TCP | C2TCP [ 12 ] [ 13 ] (auto)
- Slow Start | RFC2001 (auto)
- DECbit (auto)
- A-Reno (auto)
- D2TCP | Deadline-aware Datacenter TCP (auto)

## Heisenbug
- TCP-NV | New Vegas (auto)
- TCP-LP | Low Priority TCP (auto)
- Veno | TCP Veno (auto)
- YeAH | YeAH-TCP | tcp_yeah (auto)
- Illinois | TCP-Illinois (auto)
- CHD | cc_chd (auto)
- Compound TCP | CTCP (auto)
- TCP Westwood+ | Westwood+ (auto)
- BBRv2 | BBR2 (auto)
- BBRv3 | BBR3 (auto)
- Copa (auto)
- Sprout (auto)
- TIMELY (auto)
- TCP Nice (auto)
- DCTCP | tcp_dctcp | cc_dctcp | Data Center TCP (auto)
- TCP BIC | BIC | BIC-TCP | Binary Increase Congestion control (auto)
- HighSpeed TCP | tcp_highspeed | HSTCP | HighSpeed (auto)
- H-TCP | tcp_htcp | cc_htcp | Hamilton TCP (auto)
- Scalable TCP | tcp_scalable | STCP | Scalable Transmission Control Protocol (auto)
- TCP Westwood | Westwood | TCPW (auto)
- Hybla | TCP Hybla (auto)
- PCC | Performance-oriented Congestion Control | PCC Vivace (auto)
- Swift | Swift congestion control (auto)
- Zeta-TCP (auto)
- FAST TCP | FAST | TCP-Fusion (auto)
- TCP-Real (auto)
- Elastic-TCP (auto)
- Agile-TCP (auto)
- TCP Vegas | cc_vegas | Vegas | Vegas TCP | Vegas+ [ 37 ] (auto)
  note: The delay-based classic everyone names right after Reno, CUBIC, and BBR.
- binomial congestion control | Binomial Mechanisms (auto)
- GAIMD | Generalized Additive Increase Multiplicative Decrease (auto)
- TCP Jersey (auto)
- TCP Prague | Prague (auto)
- Agile-SD (auto)
- CDG | tcp_cdg | cc_cdg | CAIA Delay-Gradient (auto)
  note: CAIA Delay-Gradient — infers queue buildup from RTT gradients while coexisting with loss-based flows.
- VCP | Variable Structure Congestion Control Protocol (auto)
- MaxNet (auto)
- Limited Slow-Start | RFC3742 (auto)
- TCP ABE | RFC8511 (auto)
- TCP-FIT | TCP-FIT [ 49 ] (auto)
- D-TCP | D-TCP [ 52 ] (auto)
- Proportional Rate Reduction (PRR) | RFC6937 (auto)
- Congestion Window Validation (RFC 7661) | https:// www .rfc- editor .org /info /rfc7661 | CWV (auto)
- TCP Alternative Backoff (ABE) | https:// www .rfc- editor .org /info /rfc8511 (auto)
- A2DTCP (auto)
- BALIA (auto)
- L2DCT (auto)
- OLIA (auto)
- TCP Africa (auto)
- TCP LoLa (auto)
- TCP Santa Cruz (auto)
- TCP-Libra (auto)
- TCP Peach (auto)
- wVegas (auto)

## Bit Flip
- LEDBAT | Low Extra Delay Background Transport
  note: LEDBAT (RFC 6817) grew out of BitTorrent's uTP, built so that torrent traffic deliberately yields to everything else; it was later used for Apple software updates, and a variant (LEDBAT++) is used for Windows background transfers.

## Inbox
- Appropriate Byte Counting | RFC 3465 (suggested: heisenbug)
- RFC 3782 (NewReno) | RFC3782 (suggested: npe)
- Vegas-A [ 39 ] (suggested: heisenbug)
- Vegas-V [ 40 ] (suggested: heisenbug)
- tcp_roccet.c (suggested: heisenbug)
- MPTCP LIA (suggested: race)
