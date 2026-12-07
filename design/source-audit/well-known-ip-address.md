# Source audit: well-known-ip-address (Name a well-known IP address)

Status draft, 67 tiered answers, scope spec: yes.
Missing members are only those no bank name or alias matches; sources are checked (exists, size, names new to the bank).

## router and gateway defaults · ~3 in bank · 14 verified missing

Missing: 192.168.2.1, 10.0.1.1, 192.168.1.254, 192.168.178.1, 192.168.0.254, 192.168.8.1, 192.168.100.1, 192.168.10.1, 192.168.3.1, 192.168.31.1, 192.168.50.1, 192.168.88.1, 10.0.0.138, 192.168.123.254


## public DNS resolvers · ~15 in bank · 10 verified missing

Missing: 4.2.2.2, 4.2.2.1, 1.1.1.2, 1.1.1.3, 208.67.222.123, 64.6.64.6, 77.88.8.8, 94.140.14.14, 8.26.56.26, 185.228.168.9

- ✓ url `https://en.wikipedia.org/wiki/Public_recursive_name_server`: HTTP 200, 247918 bytes, naming 6 of the missing (1.1.1.2, 1.1.1.3, 208.67.222.123, 64.6.64.6, 77.88.8.8, 94.140.14.14): needs fetching (fetch-references.py) and an extract
- ✓ url `https://developers.google.com/speed/public-dns/docs/using`: HTTP 200, 104940 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract
- ✓ url `https://developers.cloudflare.com/1.1.1.1/ip-addresses/`: HTTP 200, 105707 bytes, naming 2 of the missing (1.1.1.2, 1.1.1.3): needs fetching (fetch-references.py) and an extract

## documentation and other RFC-reserved blocks · ~6 in bank · 7 verified missing

Missing: 192.0.2.0/24, 198.51.100.0/24, 203.0.113.0/24, 240.0.0.0/4, 198.18.0.0/15, 192.88.99.0/24, 192.0.0.0/24

- ✓ url `https://www.iana.org/assignments/iana-ipv4-special-registry/iana-ipv4-special-registry.xhtml`: HTTP 200, 39091 bytes, naming 7 of the missing (192.0.2.0/24, 198.51.100.0/24, 203.0.113.0/24, 240.0.0.0/4, 198.18.0.0/15, 192.88.99.0/24): needs fetching (fetch-references.py) and an extract
- ✓ url `https://www.iana.org/assignments/iana-ipv6-special-registry/iana-ipv6-special-registry.xhtml`: HTTP 200, 39144 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract
- ✓ url `https://www.rfc-editor.org/rfc/rfc5737`: HTTP 200, 149328 bytes, naming 3 of the missing (192.0.2.0/24, 198.51.100.0/24, 203.0.113.0/24): needs fetching (fetch-references.py) and an extract

## broadcast and multicast addresses · ~11 in bank · 4 verified missing

Missing: ff02::1, ff02::2, ff02::fb, ff02::1:2

- ✓ url `https://www.iana.org/assignments/multicast-addresses/multicast-addresses.xhtml`: HTTP 200, 196510 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract
- ✓ url `https://www.iana.org/assignments/ipv6-multicast-addresses/ipv6-multicast-addresses.xhtml`: HTTP 200, 113717 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract
- ✓ url `https://en.wikipedia.org/wiki/Multicast_address`: HTTP 200, 302918 bytes, naming 3 of the missing (ff02::1, ff02::2, ff02::1:2): needs fetching (fetch-references.py) and an extract

## loopback and unspecified · ~8 in bank · 2 verified missing

Missing: ::, 127.0.0.53

- ✓ url `https://www.iana.org/assignments/iana-ipv4-special-registry/iana-ipv4-special-registry.xhtml`: HTTP 200, 39091 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract
- ✓ url `https://www.iana.org/assignments/iana-ipv6-special-registry/iana-ipv6-special-registry.xhtml`: HTTP 200, 39144 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract
- ✓ url `https://en.wikipedia.org/wiki/Reserved_IP_addresses`: HTTP 200, 165551 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract

## private and shared ranges · ~6 in bank · 1 verified missing

Missing: fd00::/8

- ✓ url `https://www.rfc-editor.org/rfc/rfc1918`: HTTP 200, 183814 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract
- ✓ url `https://www.rfc-editor.org/rfc/rfc6598`: HTTP 200, 214153 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract
- ✓ url `https://www.rfc-editor.org/rfc/rfc4193`: HTTP 200, 259451 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract

## link-local and autoconfiguration · ~1 in bank · 1 verified missing

Missing: 169.254.0.0/16

- ✓ url `https://www.rfc-editor.org/rfc/rfc3927`: HTTP 200, 412567 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract
- ✓ url `https://www.rfc-editor.org/rfc/rfc4291`: HTTP 200, 339098 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract
