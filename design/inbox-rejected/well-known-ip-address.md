# Rejected from the well-known-ip-address Inbox

Lines inbox-triage.py judged not answers (Sonnet, then Opus on what Sonnet was unsure of). Move one back to the bank's Inbox to rescue it.

## 2026-12-25

- 114DNS | 114.114.114.114 (suggested: race) — the precision check: A resolver service name, not an address, and the scope excludes vendor names; the entry should be 114.114.114.114 itself.
- DNSPod Public DNS | 119.29.29.29 (suggested: heisenbug) — the precision check: Listed as a resolver name, which the scope rules out. 119.29.29.29 (model-memory evidence) is real and should be re-entered under the address.
- Docker embedded DNS | 127.0.0.11 (suggested: race) — the precision check: A service name, not an address. 127.0.0.11 is real (from memory) and should be the entry name.
- Neustar UltraDNS | 156.154.70.1 (suggested: heisenbug) — the precision check: A resolver/vendor name, not an address. The scope rules that names are out and only the address (156.154.70.1) counts.
- KT DNS | 168.126.63.1 (suggested: heisenbug) — the precision check: A vendor resolver name, which the scope rules out. 168.126.63.1 is real (from memory) and should be the entry name.
- Azure wire server | 168.63.129.16 (suggested: race) — the precision check: A service name, not an address. 168.63.129.16 is real (from memory) and should be the entry name.
- HiNet DNS | 168.95.1.1 (suggested: heisenbug) — the precision check: A vendor resolver name, which the scope rules out. 168.95.1.1 is real (from memory) and should be the entry name.
- Amazon Time Sync Service | 169.254.169.123 (suggested: race) — the precision check: A service name, not an address. 169.254.169.123 is real (from memory) and should be the entry name.
- J-root | 192.58.128.30 (suggested: race) — the precision check: A server name, not an address; the scope rejects names. The Root name server article supports the server, so re-key the entry as 192.58.128.30.
- 6to4 relay anycast address | 192.88.99.1 (suggested: leak) — the precision check: A description rather than an address. The 6to4 article covers the real reserved address, so re-key the entry as 192.88.99.1.
- K-root | 193.0.14.129 (suggested: race) — the precision check: A root server name, not an address. The scope rules that names are out and only 193.0.14.129 counts. The Root name server article shows only that the server exists.
- A-root | 198.41.0.4 (suggested: leak) — the precision check: A server name, not an address, which the scope excludes. The harvested lines and Root name server article support it existing; re-key the entry as 198.41.0.4.
- L-root | 199.7.83.42 (suggested: race) — the precision check: A server name, not an address. The Root name server article supports the server, so re-key the entry as 199.7.83.42.
- D-root | 199.7.91.13 (suggested: race) — the precision check: A server name, not an address. The Root name server article supports the server, so re-key the entry as 199.7.91.13.
- M-root | 202.12.27.33 (suggested: race) — the precision check: A server name, not an address. The Root name server article supports the server, so re-key the entry as 202.12.27.33.
- AliDNS | 223.5.5.5 (suggested: race) — the precision check: A resolver service name, not an address. The scope rules that names are out and only 223.5.5.5 counts.
- EC2 instance metadata (IMDS) IPv6 endpoint | fd00:ec2::254 (suggested: race) — the precision check: A description, not an address. The source-gap evidence supports the endpoint; re-key the entry as fd00:ec2::254.
