# Scoring: http-header (Name an HTTP header)

181 answers (Bit Flip and Works on my machine left out); 8 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 11 (6%) | 1 | 0 |
| npe | 49 (27%) | 14 | 0 |
| leak | 5 (3%) | 19 | 0 |
| race | 4 (2%) | 49 | 0 |
| heisenbug | 112 (62%) | 98 | 0 |

Same tier as today: 103/181 (57%).

## Off-by-one (11)

Content-Type 5.8 [0c 3525q 0f 0s], User-Agent 5.7 [1597c 2551q 1f 0s], Cookie 5.6 [0c 35248q 2f 0s], Host 5.2 [0c 0q 1f 0s], Set-Cookie 5.2 [0c 1209q 0f 0s], Content-Length 5.0 [0c 375q 0f 0s], Accept 4.9 [0c 0q 0f 0s], Authorization 4.8 [0c 0q 0f 0s], Referer 4.7 [2356c 220q 0f 0s], Cache-Control 4.7 [0c 1452q 0f 0s], Server 4.6 [0c 0q 0f 0s]

## Null pointer exception (49)

Location 4.3 [0c 0q 0f 0s], Connection 4.2 [0c 0q 0f 0s], Access-Control-Allow-Origin 4.0 [0c 0q 0f 0s], Date 4.0* [0c 0q 0f 0s], Origin 4.0* [0c 0q 0f 0s], Accept-Language 4.0 [0c 0q 0f 0s], Expires 3.6 [0c 0q 0f 0s], Content-Encoding 3.4 [0c 154q 0f 0s], Content-Security-Policy 3.4 [0c 2847q 0f 0s], ETag 3.3 [0c 632q 0f 0s], Last-Modified 3.1 [0c 496q 0f 0s], X-Forwarded-For 3.0 [1493c 169q 0f 0s], Accept-Encoding 3.0* [0c 0q 0f 0s], Keep-Alive 3.0* [0c 1038q 1f 0s], Content-Disposition 3.0* [0c 452q 0f 0s], X-Requested-With 2.9 [0c 0q 0f 0s], Range 2.9 [0c 0q 0f 0s], Access-Control-Allow-Methods 2.9 [0c 0q 0f 0s], Pragma 2.9 [0c 770q 0f 0s], X-Frame-Options 2.9 [0c 508q 0f 0s], Strict-Transport-Security 2.9 [25312c 416q 0f 0s], Transfer-Encoding 2.9 [0c 144q 0f 0s], If-Modified-Since 2.8 [0c 89q 0f 0s], Referrer-Policy 2.7 [0c 72q 0f 0s], If-None-Match 2.6 [0c 32q 0f 0s], X-Powered-By 2.6 [0c 0q 0f 0s], Content-Language 2.6 [0c 0q 0f 0s], X-XSS-Protection 2.6 [0c 0q 0f 0s], Upgrade 2.5 [0c 0q 1f 0s], DNT 2.5 [22405c 15q 0f 0s], WWW-Authenticate 2.5 [0c 63q 0f 0s], Refresh 2.5 [0c 0q 0f 0s], X-Forwarded-Proto 2.4 [0c 0q 0f 0s], Access-Control-Allow-Credentials 2.4 [0c 0q 0f 0s], Accept-Charset 2.4 [0c 0q 0f 0s], Age 2.4 [0c 0q 0f 0s], Link 2.4 [0c 0q 0f 0s], Allow 2.4 [0c 0q 0f 0s], Vary 2.4 [0c 0q 0f 0s], Access-Control-Request-Method 2.2 [0c 0q 0f 0s], Access-Control-Max-Age 2.2 [0c 0q 0f 0s], Access-Control-Allow-Headers 2.1 [0c 0q 0f 0s], If-Match 2.1 [0c 0q 0f 0s], Content-Range 2.1 [0c 0q 0f 0s], Proxy-Authorization 2.1 [0c 0q 0f 0s], X-Forwarded-Host 2.1 [0c 0q 0f 0s], X-Content-Type-Options 2.1 [0c 24q 0f 0s], Retry-After 2.0 [0c 0q 0f 0s], From 2.0* [0c 0q 0f 0s]

## Memory leak (5)

Cross-Origin-Opener-Policy 1.5 [0c 55q 1f 0s], Service-Worker 1.4 [0c 4760q 0f 0s], Cross-Origin-Resource-Policy 1.4 [0c 67q 0f 0s], DPR 1.1 [0c 32q 0f 0s], Cross-Origin-Embedder-Policy 1.1 [0c 59q 0f 0s]

## Race condition (4)

X-Robots-Tag 1.8 [0c 29q 0f 0s], Expect 1.7 [0c 0q 46f 0s], Permissions-Policy 1.4 [0c 17q 0f 0s], Public-Key-Pins 1.3 [1505c 3q 0f 0s]

## Heisenbug (112)

Idempotency-Key 1.9 [0c 0q 0f 0s], Access-Control-Request-Headers 1.9 [0c 0q 0f 0s], Sec-WebSocket-Key 1.9 [0c 0q 0f 0s], Forwarded 1.9 [0c 0q 0f 0s], Access-Control-Expose-Headers 1.8 [0c 0q 0f 0s], Upgrade-Insecure-Requests 1.8 [0c 7q 0f 0s], Content-Location 1.8 [0c 0q 0f 0s], Content-MD5 1.7 [0c 0q 0f 0s], Sec-Fetch-Site 1.7 [0c 9q 0f 0s], Alt-Used 1.7 [0c 0q 0f 0s], Sec-WebSocket-Version 1.6 [0c 0q 0f 0s], Accept-Ranges 1.6 [0c 3q 0f 0s], Via 1.6 [0c 0q 0f 0s], Proxy-Authenticate 1.6 [0c 0q 0f 0s], Server-Timing 1.6 [0c 9q 0f 0s], If-Range 1.6 [0c 0q 0f 0s], If-Unmodified-Since 1.5 [0c 0q 0f 0s], Priority 1.5 [0c 0q 0f 0s], Sec-WebSocket-Accept 1.5 [0c 0q 0f 0s], Sec-Fetch-Mode 1.5 [0c 8q 0f 0s], Sec-Fetch-Dest 1.5 [0c 0q 0f 0s], Save-Data 1.4 [0c 0q 0f 0s], Sec-WebSocket-Protocol 1.4 [0c 0q 0f 0s], Sec-Fetch-User 1.4 [0c 0q 0f 0s], Warning 1.3 [0c 0q 0f 0s], Content-Security-Policy-Report-Only 1.3 [0c 0q 0f 0s], Trailer 1.3 [0c 0q 1f 0s], Max-Forwards 1.3 [0c 0q 0f 0s], X-DNS-Prefetch-Control 1.2 [0c 0q 0f 0s], Alt-Svc 1.2 [0c 3q 0f 0s], Prefer 1.2 [0c 0q 0f 0s], SourceMap 1.1 [0c 0q 0f 0s], TE 1.1 [0c 0q 0f 0s], Sec-Purpose 1.1 [0c 0q 0f 0s], Sec-WebSocket-Extensions 1.0 [0c 0q 0f 0s], Width 1.0* [0c 0q 0f 0s], X-Permitted-Cross-Domain-Policies 1.0 [0c 0q 0f 0s], Sec-CH-UA 1.0 [0c 0q 0f 0s], Report-To 0.9 [0c 0q 0f 0s], Sec-GPC 0.9 [1327c 0q 0f 0s], Timing-Allow-Origin 0.9 [0c 0q 0f 0s], Repr-Digest 0.9 [0c 0q 0f 0s], Expect-CT 0.9 [0c 0q 0f 0s], Reporting-Endpoints 0.9 [0c 0q 0f 0s], Sec-CH-UA-Model 0.9 [0c 0q 0f 0s], Accept-Datetime 0.9 [0c 0q 0f 0s], Sec-CH-Prefers-Reduced-Motion 0.9 [0c 0q 0f 0s], Content-Digest 0.8 [0c 0q 0f 0s], Device-Memory 0.8 [0c 0q 0f 0s], Sec-CH-UA-Platform 0.8 [0c 0q 0f 0s], Sec-CH-UA-Mobile 0.8 [0c 0q 0f 0s], Early-Data 0.8 [0c 0q 0f 0s], Integrity-Policy-Report-Only 0.8 [0c 0q 0f 0s], Permissions-Policy-Report-Only 0.8 [0c 0q 0f 0s], Integrity-Policy 0.8 [0c 0q 0f 0s], Accept-CH 0.8 [0c 0q 0f 0s], ECT 0.8 [0c 0q 0f 0s], Clear-Site-Data 0.8 [0c 8q 0f 0s], Tk 0.8 [0c 0q 0f 0s], HTTP2-Settings 0.8 [0c 0q 0f 0s] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]
