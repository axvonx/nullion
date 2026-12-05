# Name a TCP congestion control algorithm
id: tcp-congestion-control-algorithm · domain: os-systems · status: approved
> Any named algorithm that adjusts TCP's congestion window, from RFCs, Linux tcp_* modules or research papers.

## Off-by-one
- Reno | TCP Reno (auto)
- additive increase/multiplicative decrease | AIMD (auto)

## Null pointer exception
- BBR | TCP BBR | Bottleneck Bandwidth and Round-trip propagation time (auto)
- TCP Tahoe | Tahoe (auto)
- NewReno | cc_newreno | TCP NewReno (auto)
- CUBIC | TCP CUBIC | cc_cubic | CUBIC TCP (auto)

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
- HighSpeed TCP | tcp_highspeed | HSTCP (auto)
- H-TCP | tcp_htcp | cc_htcp | Hamilton TCP (auto)
- Scalable TCP | tcp_scalable | STCP (auto)
- TCP Westwood | Westwood (auto)
- Hybla | TCP Hybla (auto)
- PCC | Performance-oriented Congestion Control | PCC Vivace (auto)
- Swift | Swift congestion control (auto)
- Zeta-TCP (auto)
- FAST TCP | FAST (auto)
- TCP-Real (auto)
- Elastic-TCP (auto)
- Agile-TCP (auto)
- TCP Vegas | cc_vegas | Vegas (auto)
  note: The delay-based classic everyone names right after Reno, CUBIC, and BBR.
- binomial congestion control | Binomial Mechanisms (auto)
- GAIMD (auto)
- TCP Jersey (auto)
- TCP Prague | Prague (auto)
- Agile-SD (auto)
- CDG | tcp_cdg | cc_cdg | CAIA Delay-Gradient (auto)
  note: CAIA Delay-Gradient — infers queue buildup from RTT gradients while coexisting with loss-based flows.

## Bit Flip
- LEDBAT | Low Extra Delay Background Transport
  note: LEDBAT (RFC 6817) grew out of BitTorrent's uTP, built so that torrent traffic deliberately yields to everything else; it was later used for Apple software updates, and a variant (LEDBAT++) is used for Windows background transfers.

## Inbox
- Generalized FAST TCP (suggested: race)
- TFRC (suggested: leak)
- XCP (suggested: race)
- VCP (suggested: heisenbug)
- MaxNet (suggested: heisenbug)
