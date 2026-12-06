# Scope: Name a well-known port number
id: well-known-port · by: claude (draft: the owner may veto any line)

A TCP or UDP port number that identifies a standard network service: any number in the system range (0-1023) that IANA assigns to a named service, plus a small set of widely known registered ports above 1023 that experts name by number in docs, configs and papers (3306, 5432, 3389, 6379, 8080). An answer is the number itself, with its service as an alias (22 or SSH, 443 or HTTPS). Vendor-specific registrations that few people recognise do not count.

## Sub-kinds
- web and transport security: 80 (HTTP), 443 (HTTPS), 8080 (HTTP alternate/proxy), 853 (DNS over TLS)
- remote access and shell: 22 (SSH), 23 (Telnet), 513 (rlogin), 514 (rsh), 3389 (RDP)
- file transfer and sharing: 20 and 21 (FTP), 69 (TFTP), 139 and 445 (SMB), 2049 (NFS), 873 (rsync)
- mail: 25 (SMTP), 110 (POP3), 143 (IMAP), 465 and 587 (SMTP submission), 993 (IMAPS), 995 (POP3S)
- naming, addressing and time: 53 (DNS), 67 and 68 (DHCP/BOOTP), 123 (NTP), 389 (LDAP), 636 (LDAPS)
- network management and logging: 161 and 162 (SNMP), 514 (syslog), 179 (BGP), 520 (RIP)
- databases and data stores: 3306 (MySQL), 5432 (PostgreSQL), 6379 (Redis)
- legacy and informational services: 7 (Echo), 9 (Discard), 13 (Daytime), 19 (Chargen), 37 (Time), 79 (Finger), 119 (NNTP)

## In
- Any port number 0-1023 with an IANA-assigned service, current or historical (Echo, Finger, Chargen included).
- The five named registered ports above 1023 (3306, 5432, 3389, 6379, 8080) and other registered ports as widely known as these, such as 5060 (SIP) or 27017 (MongoDB).
- A port given by its service name (SSH, HTTPS, DNS) when that is how people say it; it is judged as the number it stands for.
- A port that serves different services over TCP and UDP counts once, by its number.

## Out
- Ephemeral or dynamic ports (49152-65535) and arbitrary high ports chosen by an application.
- Vendor registrations in the registered range that few people recognise.
- Services with no standard port, and protocols named without a number (TCP, IP, ICMP: ICMP has no ports).
- IP protocol numbers (6 for TCP, 17 for UDP) and other non-port numbers such as ethertypes, HTTP status codes or signal numbers.
- Port ranges and socket addresses (1024-65535, 127.0.0.1:80), the numbers for a single port only.
- Daemons, programs and protocols themselves (sshd, nginx, HTTP): the answer is the port they use.
- Tools that scan, filter or forward ports (nmap, iptables, port knocking) and firewall rules.

## Examples
- off-by-one: 80, 443, 22, 53, 25
- npe: 21, 23, 110, 143, 3306
- leak: 123, 161, 389, 445, 5432
- race: 67, 69, 587, 993, 3389
- heisenbug: 19, 79, 520, 873, 6379
