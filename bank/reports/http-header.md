# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: HTTP, header.

## http-header

182 candidates; 125 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| From ⚠ counts said off-by-one | 553 | 125 | 51003 | 1.00 | race | judge (override) | race | — |
| Via ⚠ counts said off-by-one | 77 | 50 | 15119 | 0.96 | race | judge (override) | race | — |
| Link ⚠ counts said off-by-one | 194 | 39 | 2583 | 0.92 | race | judge (override) | race | — |
| Connection | 42 | 38 | 3477 | 0.87 | npe | counts | leak | — |
| Server | 37 | 108 | 929 | 0.84 | npe | counts | off-by-one | — |
| Location | 69 | 14 | 2945 | 0.79 | npe | counts | npe | — |
| Referer | 184 | 7 | 5470 | 0.79 | npe | counts | leak | — |
| Authorization | 222 | 15 | 769 | 0.78 | npe | counts | npe | — |
| Origin | 60 | 7 | 4933 | 0.74 | npe | counts | leak | — |
| Forwarded ⚠ counts said npe | 28 | 10 | 2608 | 0.72 | race | judge (override) | race | — |
| Host | 80 | 11 | 622 | 0.70 | npe | counts | off-by-one | — |
| Prefer ⚠ counts said npe | 21 | 5 | 2724 | 0.65 | heisenbug | judge (override) | heisenbug | — |
| Range | 38 | 2 | 7481 | 0.64 | npe | counts | leak | — |
| Allow | 106 | 1 | 8092 | 0.64 | npe | counts | off-by-one | — |
| Vary | 3 | 7 | 4319 | 0.63 | npe | counts | leak | — |
| Date | 185 | 2 | 815 | 0.60 | npe | counts | off-by-one | — |
| Expect ⚠ counts said npe | 33 | 3 | 1678 | 0.60 | race | judge (override) | race | — |
| Priority ⚠ counts said npe | 18 | 10 | 220 | 0.59 | race | judge (override) | race | — |
| Width ⚠ counts said npe | 524 | 2 | 456 | 0.58 | heisenbug | judge (override) | heisenbug | — |
| Age | 18 | 4 | 610 | 0.56 | leak | counts | race | — |
| Accept ⚠ counts said leak | 40 | 2 | 1019 | 0.56 | off-by-one | judge (override) | off-by-one | — |
| Cookie | 4 | 17 | 29 | 0.50 | leak | counts | npe | — |
| Warning | 23 | 3 | 174 | 0.49 | leak | counts | race | — |
| IM ⚠ counts said leak | 1 | 10 | 87 | 0.47 | heisenbug | judge (override) | heisenbug | — |
| Upgrade | 2 | 4 | 163 | 0.43 | leak | counts | race | — |
| User-Agent | 0 | 5 | 34 | 0.34 | leak | counts | npe | — |
| Content-Encoding | 0 | 7 | 16 | 0.34 | leak | counts | leak | — |
| Downlink | 1 | 2 | 25 | 0.28 | race | counts | heisenbug | — |
| Report-To | 6 | 0 | 110 | 0.28 | race | counts | heisenbug | — |
| Trailer | 6 | 1 | 16 | 0.27 | race | counts | race | — |
| Refresh | 3 | 0 | 97 | 0.26 | race | counts | race | — |
| Content-Type ⚠ counts said race | 0 | 2 | 21 | 0.25 | npe | judge (override) | npe | — |
| NEL | 6 | 1 | 5 | 0.22 | heisenbug | judge | heisenbug | — |
| TE | 2 | 0 | 48 | 0.21 | heisenbug | counts | heisenbug | — |
| Strict-Transport-Security | 0 | 3 | 3 | 0.20 | race | judge | race | — |
| RTT | 5 | 0 | 18 | 0.20 | heisenbug | counts | heisenbug | — |
| Expires ⚠ counts said heisenbug | 3 | 0 | 15 | 0.17 | leak | judge (override) | leak | — |
| Device-Memory | 3 | 0 | 13 | 0.17 | heisenbug | counts | heisenbug | — |
| Cache-Control | 0 | 2 | 2 | 0.16 | npe | judge | npe | — |
| Proxy-Authenticate | 0 | 2 | 1 | 0.14 | race | judge | race | — |
| Content-Disposition | 0 | 3 | 0 | 0.14 | race | judge | race | — |
| DPR | 0 | 0 | 22 | 0.14 | heisenbug | counts | heisenbug | — |
| Integrity-Policy | 1 | 0 | 8 | 0.12 | heisenbug | judge | heisenbug | — |
| ECT | 1 | 0 | 6 | 0.11 | heisenbug | judge | heisenbug | — |
| Content-MD5 | 0 | 2 | 0 | 0.11 | heisenbug | judge | heisenbug | — |
| Pragma | 0 | 0 | 9 | 0.10 | leak | judge | leak | — |
| Tk | 0 | 0 | 9 | 0.10 | heisenbug | judge | heisenbug | — |
| Content-Language | 0 | 1 | 1 | 0.10 | race | judge | race | — |
| Set-Cookie | 0 | 1 | 1 | 0.10 | npe | judge | npe | — |
| ETag | 0 | 0 | 6 | 0.09 | leak | judge | leak | — |
| Accept-Ranges | 0 | 0 | 4 | 0.07 | race | judge | race | — |
| Early-Data | 0 | 1 | 0 | 0.07 | heisenbug | judge | heisenbug | — |
| Expect-CT | 0 | 1 | 0 | 0.07 | heisenbug | judge | heisenbug | — |
| Public-Key-Pins | 0 | 1 | 0 | 0.07 | heisenbug | judge | heisenbug | — |
| X-Frame-Options | 0 | 1 | 0 | 0.07 | race | judge | race | — |
| X-XSS-Protection | 0 | 1 | 0 | 0.07 | race | judge | race | — |
| Content-Location | 0 | 0 | 3 | 0.06 | race | judge | race | — |
| Content-Range | 0 | 0 | 2 | 0.05 | race | judge | race | — |
| P3P | 0 | 0 | 2 | 0.05 | bitflip | pin | heisenbug | — |
| Save-Data | 0 | 0 | 2 | 0.05 | heisenbug | judge | heisenbug | — |
| Service-Worker | 0 | 0 | 2 | 0.05 | heisenbug | judge | heisenbug | — |
| Accept-Language | 0 | 0 | 1 | 0.03 | leak | judge | leak | — |
| Accept-Query | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| Content-Security-Policy | 0 | 0 | 1 | 0.03 | leak | judge | leak | — |
| Cross-Origin-Resource-Policy | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| DNT | 0 | 0 | 1 | 0.03 | race | judge | race | — |
| Last-Modified | 0 | 0 | 1 | 0.03 | leak | judge | leak | — |
| Permissions-Policy | 0 | 0 | 1 | 0.03 | race | judge | race | — |
| Preference-Applied | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| Accept-CH ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Accept-Charset ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Accept-Datetime ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Accept-Encoding ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Accept-Patch ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Accept-Post ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Access-Control-Allow-Credentials ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Access-Control-Allow-Headers ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Access-Control-Allow-Methods ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Access-Control-Allow-Origin ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Access-Control-Expose-Headers ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Access-Control-Max-Age ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Access-Control-Request-Headers ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Access-Control-Request-Method ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Activate-Storage-Access ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| A-IM ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Alt-Svc ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Alt-Used ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Attribution-Reporting-Eligible ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Attribution-Reporting-Register-Source ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Attribution-Reporting-Register-Trigger ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Available-Dictionary ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Clear-Site-Data ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Content-Digest ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Content-DPR ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Content-Length ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Content-Security-Policy-Report-Only ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Critical-CH ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cross-Origin-Embedder-Policy ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cross-Origin-Embedder-Policy-Report-Only ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cross-Origin-Opener-Policy ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Delta-Base ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dictionary-ID ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HTTP2-Settings ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Idempotency-Key ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| If-Match ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| If-Modified-Since ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| If-None-Match ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| If-Range ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| If-Unmodified-Since ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Integrity-Policy-Report-Only ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Keep-Alive ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Max-Forwards ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| No-Vary-Search ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Observe-Browsing-Topics ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Origin-Agent-Cluster ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Permissions-Policy-Report-Only ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Proxy-Authorization ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Referrer-Policy ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Reporting-Endpoints ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Repr-Digest ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Retry-After ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Sec-Browsing-Topics ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sec-CH-Device-Memory ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sec-CH-DPR ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sec-CH-Prefers-Color-Scheme ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sec-CH-Prefers-Reduced-Motion ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sec-CH-Prefers-Reduced-Transparency ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sec-CH-UA ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sec-CH-UA-Arch ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sec-CH-UA-Bitness ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sec-CH-UA-Form-Factors ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sec-CH-UA-Full-Version ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sec-CH-UA-Full-Version-List ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sec-CH-UA-Mobile ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sec-CH-UA-Model ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sec-CH-UA-Platform ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sec-CH-UA-Platform-Version ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sec-CH-UA-WoW64 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sec-CH-Viewport-Height ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sec-CH-Viewport-Width ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sec-CH-Width ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sec-Fetch-Dest ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sec-Fetch-Mode ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sec-Fetch-Site ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sec-Fetch-Storage-Access ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sec-Fetch-User ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sec-GPC ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sec-Private-State-Token ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sec-Private-State-Token-Crypto-Version ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sec-Private-State-Token-Lifetime ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sec-Purpose ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sec-Redemption-Record ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sec-Speculation-Tags ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sec-WebSocket-Accept ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sec-WebSocket-Extensions ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sec-WebSocket-Key ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Sec-WebSocket-Protocol ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sec-WebSocket-Version ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Server-Timing ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Service-Worker-Allowed ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Service-Worker-Navigation-Preload ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Set-Login ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SourceMap ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Speculation-Rules ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Supports-Loading-Mode ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Timing-Allow-Origin ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Transfer-Encoding ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Upgrade-Insecure-Requests ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Use-As-Dictionary ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Viewport-Width ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Want-Content-Digest ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Want-Repr-Digest ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| WWW-Authenticate ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| X-Content-Type-Options ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| X-DNS-Prefetch-Control ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| X-Forwarded-For ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| X-Forwarded-Host ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| X-Forwarded-Proto ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| X-Permitted-Cross-Domain-Policies ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| X-Powered-By ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| X-Robots-Tag ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| X-Requested-With ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): Accept (counts said leak, now off-by-one), Content-Type (counts said race, now npe), Expect (counts said npe, now race), Expires (counts said heisenbug, now leak), Forwarded (counts said npe, now race), From (counts said off-by-one, now race), IM (counts said leak, now heisenbug), Link (counts said off-by-one, now race), Prefer (counts said npe, now heisenbug), Priority (counts said npe, now race), Via (counts said off-by-one, now race), Width (counts said npe, now heisenbug)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## http-header
_Name an HTTP header_

Works on my machine:
- [ ] X-Powered-By
- [ ] Pragma
- [ ] Warning
- [ ] Expect-CT
- [ ] other: 

Bit Flip:
- [ ] Tk
- [ ] Set-Login
- [ ] A-IM
- [ ] Sec-Purpose
- [ ] Accept-Datetime
- [ ] P3P
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 10 |
| harvest | done | 1 |
| filter | done | 52 |
| compare | done | 0 |
| escalate | done | 5 |
| merge | done | 33 |
| aliases | failed | 33 |
| recall | pending |  |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## Precision sample

20/20 sampled answers are members (100%); 19/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-12-05 19:40 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/http-header.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine are PRELIMINARY (P3P; no Works on my machine): the owner confirms or swaps them (reasons and contenders in the report)
- scripts/bank/obvious-draft/http-header.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 182, pass B kept 181 of 311 harvested lines |
| obvious coverage | PASS | 33/33 obvious answers accepted |
| head recall | PASS | head 26/26 well-known probe answers playable (100%, bar 80% for claude-sonnet-5-5); all depths 107/121 (88%); 0 Inbox-only, 14 added to the Inbox; misses: DAV, Depth, Destination, Overwrite, Authentication-Info, Proxy-Authentication-Info, Set-Cookie2, Cookie2, DPoP, Cache-Status, CDN-Cache-Control, Last-Event-ID ... (design/recall/http-header-probe.md) |
| link coverage | WARN | 7/182 answers have an article (7 found now) (4%); score.py looks up the rest itself |
| precision | PASS | 20/20 sampled answers are members (100%), 19/20 with acceptable tier |
| answer count | PASS | 182 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | no existing category shares 10% of its answers |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 1 | 1 |
| Works on my machine | 0 | 0 |
| Null pointer exception | 14 | 14 |
| Memory leak | 19 | 19 |
| Race condition | 49 | 49 |
| Heisenbug | 98 | 98 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 14.

Source gaps (report only, adopting a source is the owner's call): 17 listed answers the bank lacks; 19 proposed sources exist (design/source-audit/http-header.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: P3P**: cautionary: Google sent the P3P header 'CP="This is not a P3P policy!"' to defeat Internet Explorer's cookie blocking, and IE accepted it because it ignored tokens it did not recognise.
- **Works on my machine: none**: No candidate passes all three tests: X-Powered-By, Pragma, Warning and Expect-CT are ordinary textbook or MDN answers that players type sincerely, or mid-depth ones that signal nothing, and none has a nameable in-joke reputation.

Contenders:

- Bit Flip: Public-Key-Pins: cautionary: HTTP Public Key Pinning (HPKP) was deprecated and removed from Chrome because a mistaken or hijacked pin could make a site unreachable for returning visitors for the whole pin lifetime, a failure mode nicknamed 'HPKP suicide'.
- Bit Flip: Sec-CH-UA: oddity: Chrome deliberately adds fake 'GREASE' brands such as 'Not A;Brand' to the Sec-CH-UA list so that servers cannot rely on exact brand matching.
- Works on my machine: Referer: The misspelling of 'referrer' baked into the spec is the field's best-known header in-joke, but many players would type it sincerely as a common header.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## http-header
_Name an HTTP header_

Works on my machine:
- [ ] X-Powered-By
- [ ] Pragma
- [ ] Warning
- [ ] Expect-CT
- [ ] other: 

Bit Flip:
- [ ] Tk
- [ ] Set-Login
- [ ] A-IM
- [ ] Sec-Purpose
- [ ] Accept-Datetime
- [ ] P3P
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 10 |
| harvest | done | 1 |
| filter | done | 52 |
| compare | done | 0 |
| escalate | done | 5 |
| merge | done | 33 |
| aliases | done | 28 |
| recall | done | 60 |
| links | done | 0 |
| precision | done | 9 |
| search | done | 0 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 15:07 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (14): DAV, Depth, Destination, Overwrite, Authentication-Info, Proxy-Authentication-Info, Set-Cookie2, Cookie2, DPoP, Cache-Status, CDN-Cache-Control, Last-Event-ID, Access-Control-Allow-Private-Network, Proxy-Status.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/http-header.md: 0.
- Left for you in the Inbox: 0 (0 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-25 11:45 UTC (Sonnet; its 0 unsure to Opus, which answered 0; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (47): Accept-Additions, Accept-Features, Alternates, Authentication-Control, CDN-Loop, Cache-Group-Invalidation, Cache-Groups, Capsule-Protocol, Client-Cert, Client-Cert-Chain, Content-Base, Content-Version, DPoP-Nonce, Deprecation, Derived-From, EDIINT-Features, Hobareg, If, If-Schedule-Tag-Match, Large-Allocation, Link-Template, Lock-Token, Memento-Datetime, Meter, OData-EntityId, OData-Isolation, OData-MaxVersion, OData-Version, OSCORE, OSLC-Core-Version, Optional-WWW-Authenticate, Ordering-Type, PICS-Label, Public, Public-Key-Pins-Report-Only, Replay-Nonce, SOAPAction, Schedule-Tag, Sec-Token-Binding, Signature, Signature-Input, Slug, Sunset, TCN, Timeout, Topic, Variant-Vary.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/http-header.md: 0.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
