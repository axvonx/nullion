# Scoring: well-known-ip-address (Name a well-known IP address)

66 answers (Bit Flip and Works on my machine left out); 11 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 7 (11%) | 5 | 0 |
| npe | 13 (20%) | 8 | 0 |
| leak | 1 (2%) | 1 | 0 |
| race | 1 (2%) | 15 | 0 |
| heisenbug | 44 (67%) | 37 | 0 |

Same tier as today: 45/66 (68%).

## Off-by-one (7)

127.0.0.1 6.0 [0c 0q 0f 0s 0p], 8.8.8.8 5.3 [0c 0q 0f 0s 0p], 192.168.1.1 5.3 [0c 0q 0f 0s 0p], 192.168.0.1 5.1 [0c 0q 0f 0s 0p], 192.168.0.0/16 5.0* [0c 0q 0f 0s 0p], 8.8.4.4 4.9 [0c 0q 0f 0s 0p], 1.1.1.1 4.5 [0c 0q 0f 0s 0p]

## Null pointer exception (13)

10.0.0.1 4.0* [0c 0q 0f 0s 0p], 10.0.0.0/8 4.0* [0c 0q 0f 0s 0p], 0.0.0.0/0 4.0* [0c 0q 0f 0s 0p], 1.0.0.1 3.3 [0c 0q 0f 0s 0p], ::1 3.1 [0c 0q 0f 0s 0p], 0.0.0.0 3.0 [0c 0q 0f 0s 0p], 127.0.0.0/8 3.0* [0c 0q 0f 0s 0p], 172.16.0.0/12 3.0* [0c 0q 0f 0s 0p], 255.255.255.255 2.7 [2015c 0q 0f 0s 0p], 208.67.222.222 2.7 [0c 0q 0f 0s 0p], 208.67.220.220 2.6 [0c 0q 0f 0s 0p], 9.9.9.9 2.5 [0c 0q 0f 0s 0p], 2001:4860:4860::8888 2.0* [0c 0q 0f 0s 0p]

## Memory leak (1)

fe80::/10 1.8 [5318c 0q 0f 0s 0p]

## Race condition (1)

ff00::/8 0.9 [3840c 0q 0f 0s 0p]

## Heisenbug (44)

2001:db8::/32 1.7 [0c 0q 0f 0s 0p], 2606:4700:4700::1111 1.6 [0c 0q 0f 0s 0p], 224.0.0.1 1.6 [0c 0q 0f 0s 0p], 149.112.112.112 1.5 [0c 0q 0f 0s 0p], 224.0.0.251 1.4 [0c 0q 0f 0s 0p], 224.0.0.4 1.2 [0c 0q 0f 0s 0p], 224.0.0.10 1.2 [0c 0q 0f 0s 0p], 239.255.255.250 1.1 [0c 0q 0f 0s 0p], ::/0 1.1 [0c 0q 0f 0s 0p], 224.0.0.0 1.1 [0c 0q 0f 0s 0p], 2002::/16 1.1 [0c 0q 0f 0s 0p], 224.0.0.13 1.0 [0c 0q 0f 0s 0p], 2001:4860:4860::8844 1.0* [0c 0q 0f 0s 0p], 2606:4700:4700::1001 1.0* [0c 0q 0f 0s 0p], 9.9.9.10 1.0* [0c 0q 0f 0s 0p], 224.0.0.2 1.0 [0c 0q 0f 0s 0p], 224.0.1.1 0.9 [0c 0q 0f 0s 0p], 239.255.255.253 0.9 [0c 0q 0f 0s 0p], 2620:fe::9 0.9 [0c 0q 0f 0s 0p], 224.0.0.253 0.8 [0c 0q 0f 0s 0p], 224.0.1.40 0.8 [0c 0q 0f 0s 0p], 224.0.0.107 0.8 [0c 0q 0f 0s 0p], 224.0.0.22 0.8 [0c 0q 0f 0s 0p], 100.64.0.0/10 0.8 [0c 0q 0f 0s 0p], 64:ff9b::/96 0.8 [0c 0q 0f 0s 0p], 2620:fe::fe 0.8 [0c 0q 0f 0s 0p], fc00::/7 0.7 [0c 0q 0f 0s 0p], 100::/64 0.7 [0c 0q 0f 0s 0p], 2001:20::/28 0.7 [0c 0q 0f 0s 0p], 224.0.1.22 0.7 [0c 0q 0f 0s 0p], ::ffff:0:0/96 0.7 [0c 0q 0f 0s 0p], 224.0.1.35 0.7 [0c 0q 0f 0s 0p], 224.0.0.9 0.6 [0c 0q 0f 0s 0p], 224.0.1.39 0.6 [0c 0q 0f 0s 0p], 64:ff9b:1::/48 0.6 [0c 0q 0f 0s 0p], 224.0.0.5 0.6 [0c 0q 0f 0s 0p], 3fff::/20 0.6 [0c 0q 0f 0s 0p], 224.0.0.18 0.5 [0c 0q 0f 0s 0p], 224.0.0.252 0.5 [0c 0q 0f 0s 0p], fec0::/10 0.5 [0c 0q 0f 0s 0p], 224.0.0.6 0.5 [0c 0q 0f 0s 0p], 224.0.0.102 0.4 [0c 0q 0f 0s 0p], 5f00::/16 0.4 [0c 0q 0f 0s 0p], 2001::/32 0.0* [899c 0q 0f 0s 0p]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
