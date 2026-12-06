# Scope: Name a well-known IP address
id: well-known-ip-address · by: claude (draft: the owner may veto any line)

A specific IPv4 or IPv6 address, or a reserved range written as a block, that people recognise because of a fixed, published use. That means loopback, private and link-local space, IANA special-purpose blocks, the addresses public DNS resolvers publish, and the default addresses routers ship with. It does not cover arbitrary addresses that merely exist, hostnames, or port numbers.

## Sub-kinds
- loopback and unspecified: 127.0.0.1, 127.0.0.0/8, ::1, 0.0.0.0, ::
- private and shared ranges: 10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16, 100.64.0.0/10, fc00::/7
- link-local and autoconfiguration: 169.254.0.0/16, fe80::/10
- public DNS resolvers, primary and secondary: 8.8.8.8, 8.8.4.4, 1.1.1.1, 1.0.0.1, 9.9.9.9, 149.112.112.112, 208.67.222.222, 208.67.220.220, 2001:4860:4860::8888, 2606:4700:4700::1111
- router and gateway defaults: 192.168.1.1, 192.168.0.1, 192.168.2.1, 10.0.0.1, 10.0.1.1
- broadcast and multicast addresses: 255.255.255.255, 224.0.0.1, ff02::1
- documentation and other RFC-reserved blocks: 192.0.2.0/24, 198.51.100.0/24, 203.0.113.0/24, 2001:db8::/32, 64:ff9b::/96

## In
- 192.168.1.1 and the other common router defaults (192.168.0.1, 10.0.0.1, 10.0.1.1, 192.168.2.1). Players type 192.168.1.1 most often, and it is an address with a well-known use.
- Secondary addresses of published resolvers (8.8.4.4, 1.0.0.1, 149.112.112.112, 208.67.220.220), which count as their own answers.
- IPv4 and IPv6 literals, including 2001:4860:4860::8888 and well-known prefixes such as fe80::/10. Judges match after normalising case, zero compression and leading zeros (::1 = 0:0:0:0:0:0:0:1).
- IANA special-purpose blocks in CIDR form (127.0.0.0/8, 10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16, 169.254.0.0/16). A bare block address such as 10.0.0.0 or 192.168.0.0 is accepted as the same entry as its block.
- Reserved single addresses with a defined meaning: 0.0.0.0, 255.255.255.255, 224.0.0.1, ff02::1.

## Out
- Hostnames and aliases (localhost, google.com, "broadcast", "default gateway"). These are names, not addresses. localhost is accepted only if the owner decides to alias it to 127.0.0.1; until then it is rejected.
- Resolver or vendor names without an address ("Google DNS", "Cloudflare"). The address counts, the name does not.
- IP as intellectual property, IP versions and protocol names (IP, IPv4, IPv6, multicast, CIDR).
- Arbitrary addresses of specific websites or servers that are not published resolvers or IANA entries (a CDN edge, an example host's A record).
- Arbitrary hosts inside a private range with no default role (192.168.1.100, 10.1.2.3).
- Port numbers and socket pairs (80, 127.0.0.1:8080). Only the bare address counts.
- Subnet masks and prefix lengths on their own (255.255.255.0, /24), and MAC addresses.

## Examples
- off-by-one: 127.0.0.1, 192.168.1.1, 8.8.8.8, 1.1.1.1, ::1
- npe: 192.168.0.1, 10.0.0.1, 8.8.4.4, 0.0.0.0, 255.255.255.255
- leak: 9.9.9.9, 1.0.0.1, 10.0.0.0/8, 192.168.0.0/16, 169.254.0.0/16
- race: 208.67.222.222, 127.0.0.0/8, 172.16.0.0/12, fe80::/10, 2001:4860:4860::8888, 224.0.0.1
- heisenbug: 192.0.2.0/24, 198.51.100.0/24, 100.64.0.0/10, 2001:db8::/32, 64:ff9b::/96
