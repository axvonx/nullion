# Gaps from align's full run (2026-12-14-ports)

`scripts/bank/align-gaps.py` (owner, 2026-12-08: "(1) yes"). Sonnet judged each gap against the scope spec and the category's answers: new answer, alias of one answer, or no. New lines were tiered by score.py.

20 alias added, 12 dropped, 30 new line.

## network-protocol: Name a network protocol

- **new line**: Display Support Protocol (Heisenbug) — Sonnet: IANA-registered historic protocol on port 33 — matcher: accepted:Display Support Protocol
- **alias added**: SMTP submission → SMTP — Sonnet: RFC 6409 mail submission is SMTP profile — matcher: accepted:SMTP
- dropped: holds another entry's name (Host Name Server): NIC Host Name Server → ARPA Host Name Server Protocol — Sonnet: RFC 953 hostname protocol, same as listed
- dropped: zeroconf — Sonnet: umbrella for mDNS, DNS-SD and others
- dropped: opentelemetry — Sonnet: a framework; the protocol is OTLP
- dropped: MSN Messenger — Sonnet: a client product, not the protocol
- dropped: npp — Sonnet: ambiguous token, cannot confirm a single protocol
- dropped: already a key of the entry: wsman → WS-Management — Sonnet: port name for WS-Management
- **alias added**: corba-iiop → GIOP — Sonnet: IIOP is GIOP over TCP/IP — matcher: accepted:GIOP
- **new line**: Radio Control Protocol (Heisenbug) — Sonnet: IANA-registered protocol on port 469 — matcher: accepted:Radio Control Protocol
- **alias added**: re-mail-ck → RMCP — Sonnet: Remote Mail Checking Protocol, RFC 1339 — matcher: accepted:RMCP
- **new line**: xdmcp → XDMCP (Race condition) — Sonnet: X Display Manager Control Protocol, distinct protocol — matcher: accepted:XDMCP
- **new line**: xns-time → XNS Time Protocol (Heisenbug) — Sonnet: distinct XNS-family protocol — matcher: accepted:XNS Time Protocol
- **new line**: xns-ch → XNS Clearinghouse (Heisenbug) — Sonnet: distinct XNS-family protocol — matcher: accepted:XNS Clearinghouse
- **new line**: xns-auth → XNS Authentication Protocol (Heisenbug) — Sonnet: distinct XNS-family protocol — matcher: accepted:XNS Authentication Protocol
- **new line**: xns-mail → XNS Mail (Heisenbug) — Sonnet: distinct XNS-family protocol — matcher: accepted:XNS Mail
- dropped: holds another entry's name (Host Name Server): NetBIOS Name Service → NetBIOS — Sonnet: NetBIOS service only
- **new line**: supdup → SUPDUP (Heisenbug) — Sonnet: RFC 734 terminal protocol — matcher: accepted:SUPDUP
- **new line**: Route Access Protocol (Heisenbug) — Sonnet: IANA-registered protocol on port 38 — matcher: accepted:Route Access Protocol
- **alias added**: cmip-man → CMIP — Sonnet: CMIP manager port — matcher: accepted:CMIP
- **new line**: cacp → Gateway Access Control Protocol (Heisenbug) — Sonnet: GACP, port 190 registration — matcher: accepted:Gateway Access Control Protocol
- **new line**: at-rtmp → AppleTalk Routing Table Maintenance Protocol (Heisenbug) — Sonnet: distinct AppleTalk protocol — matcher: accepted:AppleTalk Routing Table Maintenance Protocol
- **alias added**: at-nbp → NBP — Sonnet: AppleTalk Name Binding Protocol — matcher: accepted:NBP
- **alias added**: at-echo → AEP — Sonnet: AppleTalk Echo Protocol — matcher: accepted:AEP
- **alias added**: at-zis → ZIP — Sonnet: AppleTalk Zone Information Protocol — matcher: accepted:ZIP
- **new line**: aurp → AppleTalk Update-Based Routing Protocol (Heisenbug) — Sonnet: distinct AppleTalk routing protocol — matcher: accepted:AppleTalk Update-Based Routing Protocol
- **alias added**: 9pfs → 9P — Sonnet: port name for 9P — matcher: accepted:9P
- **new line**: dhcp-failover → DHCP Failover Protocol (Heisenbug) — Sonnet: distinct protocol between DHCP servers — matcher: accepted:DHCP Failover Protocol
- **alias added**: iso-tp0 → ISO Transport Protocol — Sonnet: ISO transport class 0 — matcher: accepted:ISO Transport Protocol
- **new line**: gist → General Internet Signalling Transport (Heisenbug) — Sonnet: RFC 5971 GIST — matcher: accepted:General Internet Signalling Transport
- **new line**: imsp → Internet Message Support Protocol (Heisenbug) — Sonnet: IMSP, predecessor of ACAP — matcher: accepted:Internet Message Support Protocol
- **new line**: hyper-g → Hyper-G (Heisenbug) — Sonnet: real hypertext system with its own protocol — matcher: accepted:Hyper-G
- **alias added**: lmp → Link Management Protocol — Sonnet: LMP abbreviation — matcher: accepted:Link Management Protocol
- **new line**: iris-beep → Internet Registry Information Service (Heisenbug) — Sonnet: IRIS over BEEP, RFC 3983 — matcher: accepted:Internet Registry Information Service
- **new line**: pop2 → POP2 (Heisenbug) — Sonnet: distinct earlier version, RFC 937 — matcher: accepted:POP2
- dropped: holds another entry's name (SSH): NETCONF over SSH → NETCONF — Sonnet: NETCONF transport binding
- **new line**: prospero → Prospero Directory Service (Heisenbug) — Sonnet: real directory protocol — matcher: accepted:Prospero Directory Service
- **new line**: pwdgen → Password Generator Protocol (Heisenbug) — Sonnet: RFC 972 — matcher: accepted:Password Generator Protocol
- **new line**: qmqp → Quick Mail Queuing Protocol (Heisenbug) — Sonnet: real qmail protocol — matcher: accepted:Quick Mail Queuing Protocol
- dropped: an Inbox line's key: syslog over TLS → syslog — Sonnet: RFC 5425 transport of syslog
- **new line**: ManageSieve (Heisenbug) — Sonnet: RFC 5804 protocol — matcher: accepted:ManageSieve
- **new line**: rpki-rtr → RPKI to Router Protocol (Heisenbug) — Sonnet: RFC 6810 — matcher: accepted:RPKI to Router Protocol
- **new line**: twamp-control → Two-Way Active Measurement Protocol (Heisenbug) — Sonnet: TWAMP, RFC 5357 — matcher: accepted:Two-Way Active Measurement Protocol
- **alias added**: xmpp-server → XMPP — Sonnet: XMPP server-to-server port — matcher: accepted:XMPP
- **new line**: xns-courier → XNS Courier (Heisenbug) — Sonnet: Courier RPC protocol of XNS — matcher: accepted:XNS Courier
- **new line**: cisco-tdp → Tag Distribution Protocol (Heisenbug) — Sonnet: Cisco TDP, precursor of LDP — matcher: accepted:Tag Distribution Protocol
- **alias added**: matip-type-a → Mapping of Airline Traffic over Internet Protocol — Sonnet: MATIP Type A — matcher: accepted:Mapping of Airline Traffic over Internet Protocol
- **alias added**: Modbus secure → Modbus — Sonnet: Modbus/TCP security variant — matcher: accepted:Modbus
- **new line**: pdap → Prospero Data Access Protocol (Heisenbug) — Sonnet: real protocol — matcher: accepted:Prospero Data Access Protocol
- dropped: holds another entry's name (SNMP): SNMP Unix Multiplexer → SNMP MUX — Sonnet: SMUX, RFC 1227
- **alias added**: sgcp → Simple Gateway Control Protocol (SGCP) — Sonnet: abbreviation — matcher: accepted:Simple Gateway Control Protocol (SGCP)
- **new line**: Simple Asynchronous File Transfer (Heisenbug) — Sonnet: SAFT protocol — matcher: accepted:Simple Asynchronous File Transfer
- **new line**: Registry Registrar Protocol (Heisenbug) — Sonnet: RFC 2832 — matcher: accepted:Registry Registrar Protocol
- **alias added**: NetBIOS Datagram Service → NetBIOS — Sonnet: NetBIOS service only — matcher: accepted:NetBIOS
- **alias added**: NetBIOS Session Service → NetBIOS — Sonnet: NetBIOS service only — matcher: accepted:NetBIOS
- **alias added**: Kerberos change password → Kerberos — Sonnet: kpasswd, part of Kerberos only — matcher: accepted:Kerberos
- **alias added**: DHCPv6 client → DHCPv6 — Sonnet: client role of DHCPv6 — matcher: accepted:DHCPv6
- **alias added**: http-rpc-epmap → Microsoft RPC — Sonnet: RPC over HTTP endpoint mapper — matcher: accepted:Microsoft RPC
- **alias added**: IPsec NAT-T → IPsec — Sonnet: NAT traversal of IPsec — matcher: accepted:IPsec
- **new line**: ntalk (Heisenbug) — Sonnet: real talk protocol, distinct from program — matcher: accepted:ntalk
- dropped: holds another entry's name (TLS): IRC over TLS → IRC — Sonnet: IRC over TLS only
- dropped: git — Sonnet: names the software; git protocol is not distinct name
