# Scoring: cdn (Name a CDN (content delivery network) provider or service)

134 answers (Bit Flip and Works on my machine left out); 5 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (1%) | 4 | 0 |
| npe | 17 (13%) | 6 | 0 |
| leak | 3 (2%) | 12 | 0 |
| race | 5 (4%) | 24 | 0 |
| heisenbug | 107 (80%) | 88 | 0 |

Same tier as today: 95/134 (71%).

## Off-by-one (2)

Cloudflare 5.5 [42734c 3927q 0f 0s 0p], Amazon CloudFront 4.9 [1108c 5415q 0f 0s 0p]

## Null pointer exception (17)

Akamai 4.1 [13565c 318q 2f 0s 0p], cdnjs 4.0* [221c 0q 0f 0s 0p], Fastly 2.9 [2852c 80q 3f 167s 0p], Google Cloud CDN 2.8 [12159c 173q 0f 0s 0p], Azure CDN 2.8 [0c 449q 0f 0s 0p], jsDelivr 2.6 [0c 27q 0f 0s 0p], BootstrapCDN 2.6 [31768c 0q 0f 0s 0p], unpkg 2.3 [0c 46q 1f 0s 0p], Netflix Open Connect 2.3 [407c 629q 36f 0s 0p], Cloudinary 2.3 [0c 1666q 0f 0s 0p], Bunny.net 2.3 [0c 16q 0f 0s 0p], Azure Front Door 2.3 [0c 377q 0f 0s 0p], Google Hosted Libraries 2.3 [0c 0q 0f 0s 0p], Imperva 2.1 [358c 34q 0f 0s 0p], Alibaba Cloud CDN 2.1 [0c 0q 0f 0s 0p], MaxCDN 2.0 [258c 0q 0f 0s 0p], Steam content servers 2.0* [61217c 0q 27f 0s 0p]

## Memory leak (3)

BO.LT 1.0 [0c 141q 0f 0s 0p], BBC CDN 0.8 [0c 188q 0f 0s 0p], XLabs Security 0.6 [0c 63q 0f 0s 0p]

## Race condition (5)

Level 3 CDN 2.0 [3383c 0q 4f 0s 0p], Imgix 1.8 [0c 26q 0f 0s 0p], EdgeCast 1.7 [219c 13q 0f 0s 0p], Gcore 1.4 [651c 21q 0f 0s 0p], Tata Communications CDN 1.1 [3622c 0q 0f 0s 0p]

## Heisenbug (107)

Sucuri 1.9 [0c 0q 0f 0s 0p], DDoS-Guard 1.8 [1060c 0q 0f 0s 0p], Tencent Cloud CDN 1.8 [0c 0q 0f 0s 0p], OVHcloud CDN 1.8 [0c 0q 0f 0s 0p], Limelight 1.8 [308c 0q 0f 0s 0p], CacheFly 1.8 [70c 0q 0f 0s 0p], KeyCDN 1.7 [0c 0q 0f 0s 0p], DigitalOcean Spaces CDN 1.7 [0c 0q 0f 0s 0p], Wangsu 1.6 [95c 0q 0f 0s 0p], Huawei Cloud CDN 1.6 [0c 0q 0f 0s 0p], Baidu CDN 1.5 [0c 0q 0f 0s 0p], Microsoft Ajax CDN 1.4 [0c 0q 0f 0s 0p], CDNetworks 1.4 [139c 0q 0f 0s 0p], QUIC.cloud 1.4 [0c 0q 0f 0s 0p], CDN77 1.3 [0c 0q 0f 0s 0p], BytePlus CDN 1.3 [0c 0q 0f 0s 0p], Zenedge 1.3 [0c 0q 0f 0s 0p], VoxCDN 1.3 [0c 0q 0f 0s 0p], LeaseWeb CDN 1.3 [431c 0q 0f 0s 0p], Google Global Cache 1.3 [0c 0q 0f 0s 0p], RawGit 1.2 [0c 0q 0f 0s 0p], PageCDN 1.2 [0c 0q 0f 0s 0p], Sirv CDN 1.2 [0c 0q 0f 0s 0p], ChinaCache 1.1 [41c 0q 0f 0s 0p], Yandex CDN 1.1 [0c 0q 0f 0s 0p], BlazingCDN 1.1 [0c 0q 0f 0s 0p], Rocket CDN 1.1 [0c 0q 0f 0s 0p], Facebook Network Appliance 1.1 [0c 0q 0f 0s 0p], Internap 1.1 [190c 0q 0f 0s 0p], ArvanCloud 1.1 [0c 0q 0f 0s 0p], Apple CDN 1.1 [0c 0q 0f 0s 0p], Nexcess CDN 1.1 [0c 0q 0f 0s 0p], Digital Island 1.1 [0c 0q 0f 0s 0p], Pressable CDN 1.0 [0c 0q 0f 0s 0p], Comcast Technology Solutions 1.0 [0c 0q 0f 0s 0p], Naver CDN 1.0 [0c 0q 0f 0s 0p], Advanced Hosters CDN 1.0 [0c 0q 0f 0s 0p], ImageEngine 1.0 [0c 0q 0f 0s 0p], Caspowa 1.0 [0c 0q 0f 0s 0p], Aryaka 1.0 [143c 0q 0f 0s 0p], 5centsCDN 1.0 [0c 0q 0f 0s 0p], PUSHR 1.0 [0c 0q 0f 0s 0p], Tinify CDN 0.9 [0c 0q 0f 0s 0p], SimpleCDN 0.9 [0c 0q 0f 0s 0p], Broadpeak 0.9 [0c 0q 0f 0s 0p], Yottaa 0.9 [58c 0q 0f 0s 0p], BaishanCloud 0.9 [0c 0q 0f 0s 0p], Azion 0.9 [0c 0q 2f 74s 0p], Myra Security CDN 0.9 [0c 0q 0f 0s 0p], Medianova 0.9 [0c 0q 0f 0s 0p], CDNsun 0.9 [0c 0q 0f 0s 0p], Warpcache 0.9 [0c 0q 0f 0s 0p], BelugaCDN 0.8 [0c 0q 0f 0s 0p], Erstream 0.8 [0c 0q 0f 0s 0p], ReSRC.it 0.8 [0c 0q 0f 0s 0p], Mirror Image 0.8 [0c 0q 0f 0s 0p], Qwilt 0.7 [0c 0q 0f 0s 0p], Orange CDN 0.7 [0c 0q 0f 0s 0p], Zycada 0.7 [0c 0q 0f 0s 0p], Reflected Networks 0.7 [0c 0q 0f 0s 0p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
