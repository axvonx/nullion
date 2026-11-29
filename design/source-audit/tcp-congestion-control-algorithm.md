# Source audit: tcp-congestion-control-algorithm (Name a TCP congestion control algorithm)

Status approved, 31 tiered answers, scope spec: NO (sub-kinds below are Haiku proposals).
Missing members are only those no bank name or alias matches; sources are checked (exists, size, names new to the bank).

## Datacenter ECN and delay · ~3 in bank · 3 verified missing

Missing: HPCC, PowerTCP, HULL

- ✗ local `src/linux/net/ipv4`: no such path under ~/nullion-corpora
- ✓ local `refs/wikipedia-lists/TCP_congestion_control.json`: a file (53789 bytes) naming 0 of the missing: needs an extract regex to harvest

## Delay-based (Vegas family) · ~4 in bank · 2 verified missing

Missing: FAST TCP, TCP Santa Cruz

- ✗ local `src/linux/net/ipv4`: no such path under ~/nullion-corpora
- ✓ local `refs/rfc-index.xml`: a file (13769422 bytes) naming 0 of the missing: needs an extract regex to harvest

## Model-based and rate-based (BBR and PCC) · ~4 in bank · 2 verified missing

Missing: Remy, Aurora

- ✗ local `src/linux/net/ipv4`: no such path under ~/nullion-corpora
- ✓ github `freebsd/freebsd-src sys/netinet/cc`: 13 entries, 9 already in the bank, 4 new. New: cc, cc, hd, module

## Hybrid loss-and-delay · ~5 in bank · 1 verified missing

Missing: TCP Africa

- ✗ local `src/linux/net/ipv4`: no such path under ~/nullion-corpora
- ✓ github `freebsd/freebsd-src sys/netinet/cc`: 13 entries, 9 already in the bank, 4 new. New: cc, cc, hd, module

## Scavenger and low-priority · ~3 in bank · 1 verified missing

Missing: LEDBAT++

- ✗ local `src/linux/net/ipv4`: no such path under ~/nullion-corpora
- ✓ local `refs/wikipedia-lists/TCP_congestion_control.json`: a file (53789 bytes) naming 1 of the missing (LEDBAT++): needs an extract regex to harvest

## Cellular and forecast-based · ~1 in bank · 1 verified missing

Missing: Verus

- ✓ local `refs/wikipedia-lists/TCP_congestion_control.json`: a file (53789 bytes) naming 0 of the missing: needs an extract regex to harvest
- ✗ wiki `Category:TCP congestion control algorithms`: no such category in the local index

## Reno-family loss-based AIMD · ~3 in bank · 0 verified missing

- ✗ local `src/linux/net/ipv4`: no such path under ~/nullion-corpora
- ✗ wiki `Category:TCP congestion control algorithms`: no such category in the local index

## Cubic-growth and high-BDP loss-based · ~5 in bank · 0 verified missing

- ✓ local `refs/wikipedia-lists/TCP_congestion_control.json`: a file (53789 bytes) naming 0 of the missing: needs an extract regex to harvest
- ✓ github `torvalds/linux net/ipv4`: 109 entries, 18 already in the bank, 91 new. New: Kconfig, af inet, ah4, arp, bpf tcp ca, bpf tcp ops, cipso ipv4, datagram, devinet, esp4

## Bandwidth-estimation (Westwood and Hybla) · ~3 in bank · 0 verified missing

- ✗ local `src/linux/net/ipv4`: no such path under ~/nullion-corpora
- ✓ github `freebsd/freebsd-src sys/netinet/cc`: 13 entries, 9 already in the bank, 4 new. New: cc, cc, hd, module
