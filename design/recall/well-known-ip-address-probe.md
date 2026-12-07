# Head-recall probe: well-known-ip-address (Name a well-known IP address)

Head (33 probe answers with >= 1000 monthly Wikipedia views; probe written by claude-sonnet-5-5): 94% playable, bar 80%. All depths: 50 of 87 real probe answers are playable (57%); 34 only in the Inbox; 3 new ones added to the Inbox; 1 probe answers judged not members (out of scope or not real).

## Misses by sub-kind
- broadcast and multicast addresses: ff02::1, ff02::2, ff02::fb, ff02::1:2
- documentation and other RFC-reserved blocks: 192.0.2.0/24, 198.51.100.0/24, 203.0.113.0/24, 240.0.0.0/4, 198.18.0.0/15, 192.88.99.0/24, 192.0.0.0/24
- link-local and autoconfiguration: 169.254.0.0/16
- loopback and unspecified: 127.0.0.53, ::
- private and shared ranges: fd00::/8
- public DNS resolvers: 4.2.2.2, 4.2.2.1, 1.1.1.2, 1.1.1.3, 208.67.222.123, 64.6.64.6, 77.88.8.8, 94.140.14.14, 8.26.56.26, 185.228.168.9
- router and gateway defaults: 192.168.2.1, 10.0.1.1, 192.168.1.254, 192.168.178.1, 192.168.0.254, 192.168.8.1, 192.168.100.1, 192.168.31.1, 192.168.50.1, 192.168.88.1, 192.168.10.1, 192.168.3.1, 10.0.0.138, 192.168.123.254

## Inbox only (rejected in play until promoted)
- 127.0.0.53
- fd00::/8
- 169.254.0.0/16
- 4.2.2.2
- 4.2.2.1
- 1.1.1.2
- 1.1.1.3
- 208.67.222.123
- 64.6.64.6
- 77.88.8.8
- 94.140.14.14
- 8.26.56.26
- 185.228.168.9
- 192.168.2.1
- 10.0.1.1
- 192.168.1.254
- 192.168.178.1
- 192.168.0.254
- 192.168.8.1
- 192.168.100.1
- 192.168.31.1
- 192.168.50.1
- 192.168.88.1
- ff02::1
- ff02::2
- ff02::fb
- ff02::1:2
- 192.0.2.0/24
- 198.51.100.0/24
- 203.0.113.0/24
- 240.0.0.0/4
- 198.18.0.0/15
- 192.88.99.0/24
- 192.0.0.0/24

## Judged
- :: (×1): **in the Inbox only: still rejected in play until promoted**
- 192.168.10.1 (×1): **to the Inbox** as 192.168.10.1 (heisenbug): A documented default gateway for some routers, such as certain Tenda and Cisco small-business models, but far less common than 192.168.1.1.
- 192.168.3.1 (×1): **to the Inbox** as 192.168.3.1 (heisenbug): The default admin address on Huawei home routers, but known mainly to users of those models.
- 10.0.0.138 (×1): not an answer: I can't confidently cite a published default or reserved use, and an arbitrary host in 10.0.0.0/8 is out of scope.
- 192.168.123.254 (×1): **to the Inbox** as 192.168.123.254 (heisenbug): The default gateway on some older Sitecom and similar consumer routers, so a real router default, but very obscure.

## Covered
- 127.0.0.1
- ::1
- 0.0.0.0
- 127.0.0.0/8
- 0.0.0.0/8
- ::ffff:0:0/96
- ::/0
- 0.0.0.0/0
- 10.0.0.0/8
- 192.168.0.0/16
- 172.16.0.0/12
- 100.64.0.0/10
- fc00::/7
- fec0::/10
- fe80::/10
- 8.8.8.8
- 1.1.1.1
- 8.8.4.4
- 1.0.0.1
- 9.9.9.9
- 208.67.222.222
- 208.67.220.220
- 149.112.112.112
- 2001:4860:4860::8888
- 2606:4700:4700::1111
- 2001:4860:4860::8844
- 2606:4700:4700::1001
- 2620:fe::fe
- 2620:fe::9
- 9.9.9.10
- 192.168.1.1
- 192.168.0.1
- 10.0.0.1
- 255.255.255.255
- 224.0.0.1
- 224.0.0.251
- 239.255.255.250
- 224.0.0.2
- 224.0.0.5
- 224.0.0.9
- 224.0.0.18
- 224.0.0.252
- 224.0.0.0/4
- ff00::/8
- 2001:db8::/32
- 64:ff9b::/96
- 2002::/16
- 2001::/32
- 3fff::/20
- 100::/64
