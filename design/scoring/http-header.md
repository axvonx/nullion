# Scoring: http-header (Name an HTTP header)

242 answers (Bit Flip and Works on my machine left out); 14 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 11 (5%) | 11 | 0 |
| npe | 49 (20%) | 50 | 0 |
| leak | 6 (2%) | 11 | 0 |
| race | 4 (2%) | 38 | 0 |
| heisenbug | 172 (71%) | 132 | 0 |

Same tier as today: 201/242 (83%).

## Off-by-one (11)

Content-Type 5.8 [0c 3525q 0f 0s 0p], User-Agent 5.7 [1597c 2551q 1f 0s 0p], Cookie 5.6 [0c 35248q 2f 0s 0p], Host 5.2 [0c 0q 1f 0s 0p], Set-Cookie 5.2 [0c 1209q 0f 0s 0p], Content-Length 5.0 [0c 375q 0f 0s 0p], Accept 4.9 [0c 0q 0f 0s 0p], Authorization 4.8 [0c 0q 0f 0s 0p], Referer 4.7 [2356c 220q 0f 0s 0p], Cache-Control 4.7 [0c 1452q 0f 0s 0p], Server 4.6 [0c 0q 0f 0s 0p]

## Null pointer exception (49)

Location 4.3 [0c 0q 0f 0s 0p], Connection 4.2 [0c 0q 0f 0s 0p], Access-Control-Allow-Origin 4.0 [0c 0q 0f 0s 0p], Date 4.0* [0c 0q 0f 0s 0p], Origin 4.0* [0c 0q 0f 0s 0p], Accept-Language 4.0 [0c 0q 0f 0s 0p], Expires 3.6 [0c 0q 0f 0s 0p], Content-Encoding 3.4 [0c 154q 0f 0s 0p], Content-Security-Policy 3.4 [0c 2847q 0f 0s 0p], ETag 3.3 [0c 632q 0f 0s 0p], Last-Modified 3.1 [0c 496q 0f 0s 0p], X-Forwarded-For 3.0 [1493c 169q 0f 0s 0p], Accept-Encoding 3.0* [0c 0q 0f 0s 0p], Keep-Alive 3.0* [0c 1038q 1f 0s 0p], Content-Disposition 3.0* [0c 452q 0f 0s 0p], X-Requested-With 2.9 [0c 0q 0f 0s 0p], Range 2.9 [0c 0q 0f 0s 0p], Access-Control-Allow-Methods 2.9 [0c 0q 0f 0s 0p], Pragma 2.9 [0c 770q 0f 0s 0p], X-Frame-Options 2.9 [0c 508q 0f 0s 0p], Strict-Transport-Security 2.9 [25312c 416q 0f 0s 0p], Transfer-Encoding 2.9 [0c 144q 0f 0s 0p], If-Modified-Since 2.8 [0c 89q 0f 0s 0p], Referrer-Policy 2.7 [0c 72q 0f 0s 0p], If-None-Match 2.6 [0c 32q 0f 0s 0p], X-Powered-By 2.6 [0c 0q 0f 0s 0p], Content-Language 2.6 [0c 0q 0f 0s 0p], X-XSS-Protection 2.6 [0c 0q 0f 0s 0p], Upgrade 2.5 [0c 0q 1f 0s 0p], DNT 2.5 [22405c 15q 0f 0s 0p], WWW-Authenticate 2.5 [0c 63q 0f 0s 0p], Refresh 2.5 [0c 0q 0f 0s 0p], X-Forwarded-Proto 2.4 [0c 0q 0f 0s 0p], Access-Control-Allow-Credentials 2.4 [0c 0q 0f 0s 0p], Accept-Charset 2.4 [0c 0q 0f 0s 0p], Age 2.4 [0c 0q 0f 0s 0p], Link 2.4 [0c 0q 0f 0s 0p], Allow 2.4 [0c 0q 0f 0s 0p], Vary 2.4 [0c 0q 0f 0s 0p], Access-Control-Request-Method 2.2 [0c 0q 0f 0s 0p], Access-Control-Max-Age 2.2 [0c 0q 0f 0s 0p], Access-Control-Allow-Headers 2.1 [0c 0q 0f 0s 0p], If-Match 2.1 [0c 0q 0f 0s 0p], Content-Range 2.1 [0c 0q 0f 0s 0p], Proxy-Authorization 2.1 [0c 0q 0f 0s 0p], X-Forwarded-Host 2.1 [0c 0q 0f 0s 0p], X-Content-Type-Options 2.1 [0c 24q 0f 0s 0p], Retry-After 2.0 [0c 0q 0f 0s 0p], From 2.0* [0c 0q 0f 0s 0p]

## Memory leak (6)

Timeout 1.5 [0c 10834q 2f 0s 0p], Cross-Origin-Opener-Policy 1.5 [0c 55q 1f 0s 0p], Service-Worker 1.4 [0c 4760q 0f 0s 0p], Cross-Origin-Resource-Policy 1.4 [0c 67q 0f 0s 0p], DPR 1.1 [0c 32q 0f 0s 0p], Cross-Origin-Embedder-Policy 1.1 [0c 59q 0f 0s 0p]

## Race condition (4)

X-Robots-Tag 1.8 [0c 29q 0f 0s 0p], Expect 1.7 [0c 0q 46f 0s 0p], Permissions-Policy 1.4 [0c 17q 0f 0s 0p], Public-Key-Pins 1.3 [1505c 3q 0f 0s 0p]

## Heisenbug (172)

Signature 2.0 [0c 0q 0f 0s 0p], Idempotency-Key 1.9 [0c 0q 0f 0s 0p], Public 1.9 [0c 0q 0f 0s 0p], Access-Control-Request-Headers 1.9 [0c 0q 0f 0s 0p], Sec-WebSocket-Key 1.9 [0c 0q 0f 0s 0p], Forwarded 1.9 [0c 0q 0f 0s 0p], Access-Control-Expose-Headers 1.8 [0c 0q 0f 0s 0p], Upgrade-Insecure-Requests 1.8 [0c 7q 0f 0s 0p], Content-Location 1.8 [0c 0q 0f 0s 0p], Content-MD5 1.7 [0c 0q 0f 0s 0p], Sec-Fetch-Site 1.7 [0c 9q 0f 0s 0p], Alt-Used 1.7 [0c 0q 0f 0s 0p], Sec-WebSocket-Version 1.6 [0c 0q 0f 0s 0p], Accept-Ranges 1.6 [0c 3q 0f 0s 0p], Via 1.6 [0c 0q 0f 0s 0p], Proxy-Authenticate 1.6 [0c 0q 0f 0s 0p], Server-Timing 1.6 [0c 9q 0f 0s 0p], If-Range 1.6 [0c 0q 0f 0s 0p], If-Unmodified-Since 1.5 [0c 0q 0f 0s 0p], Priority 1.5 [0c 0q 0f 0s 0p], SOAPAction 1.5 [0c 0q 0f 0s 0p], Sec-WebSocket-Accept 1.5 [0c 0q 0f 0s 0p], Sec-Fetch-Mode 1.5 [0c 8q 0f 0s 0p], Sec-Fetch-Dest 1.5 [0c 0q 0f 0s 0p], Save-Data 1.4 [0c 0q 0f 0s 0p], Sec-WebSocket-Protocol 1.4 [0c 0q 0f 0s 0p], Destination 1.4 [0c 0q 0f 0s 0p], Sec-Fetch-User 1.4 [0c 0q 0f 0s 0p], CDN-Cache-Control 1.4 [0c 0q 0f 0s 0p], Warning 1.3 [0c 0q 0f 0s 0p], Content-Security-Policy-Report-Only 1.3 [0c 0q 0f 0s 0p], Content-Base 1.3 [0c 0q 0f 0s 0p], Trailer 1.3 [0c 0q 1f 0s 0p], Max-Forwards 1.3 [0c 0q 0f 0s 0p], Authentication-Info 1.3 [0c 0q 0f 0s 0p], Depth 1.3 [0c 0q 1f 0s 0p], Cache-Status 1.2 [0c 0q 0f 0s 0p], X-DNS-Prefetch-Control 1.2 [0c 0q 0f 0s 0p], Alt-Svc 1.2 [0c 3q 0f 0s 0p], Prefer 1.2 [0c 0q 0f 0s 0p], SourceMap 1.1 [0c 0q 0f 0s 0p], DAV 1.1 [0c 0q 0f 0s 0p], TE 1.1 [0c 0q 0f 0s 0p], Sec-Purpose 1.1 [0c 0q 0f 0s 0p], Topic 1.1 [0c 0q 0f 0s 0p], Sec-WebSocket-Extensions 1.0 [0c 0q 0f 0s 0p], Deprecation 1.0* [0c 0q 0f 0s 0p], Width 1.0* [0c 0q 0f 0s 0p], Set-Cookie2 1.0 [0c 0q 0f 0s 0p], X-Permitted-Cross-Domain-Policies 1.0 [0c 0q 0f 0s 0p], Sec-CH-UA 1.0 [0c 0q 0f 0s 0p], Slug 1.0 [0c 0q 0f 0s 0p], Client-Cert 0.9 [0c 0q 0f 0s 0p], Report-To 0.9 [0c 0q 0f 0s 0p], Sec-GPC 0.9 [1327c 0q 0f 0s 0p], Timing-Allow-Origin 0.9 [0c 0q 0f 0s 0p], Repr-Digest 0.9 [0c 0q 0f 0s 0p], Expect-CT 0.9 [0c 0q 0f 0s 0p], Reporting-Endpoints 0.9 [0c 0q 0f 0s 0p], Sec-CH-UA-Model 0.9 [0c 0q 0f 0s 0p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
