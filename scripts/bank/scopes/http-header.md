# Scope: Name an HTTP header
id: http-header · by: claude (draft: the owner may veto any line)

A named HTTP request or response header field, as registered in the IANA Message Headers registry or documented by MDN, including the well-known X- headers MDN lists. The prompt means the field name itself (Content-Type, Cache-Control, X-Forwarded-For), not its values, directives or the code that sets it. Headers from any HTTP version count (HTTP/1.1, HTTP/2, HTTP/3), whether standard, provisional or a widely documented de facto extension.

## Sub-kinds
- General and representation headers: describe the message or its body (Content-Type, Content-Length, Content-Encoding, Content-Language, Date, Via, Transfer-Encoding)
- Request context headers: say who is asking and from where (Host, User-Agent, Referer, Origin, From, Accept, Accept-Language, Accept-Encoding)
- Authentication and cookies: credentials and session state (Authorization, WWW-Authenticate, Proxy-Authorization, Cookie, Set-Cookie)
- Caching and conditionals: freshness and validation (Cache-Control, ETag, Expires, Age, If-None-Match, If-Modified-Since, Last-Modified, Vary)
- Redirects and responses: response-side routing and metadata (Location, Retry-After, Allow, Server, Link, Refresh)
- CORS and fetch metadata: cross-origin and browser context (Access-Control-Allow-Origin, Access-Control-Request-Method, Sec-Fetch-Mode, Sec-Fetch-Site)
- Security policy headers: browser-enforced protections (Content-Security-Policy, Strict-Transport-Security, X-Frame-Options, X-Content-Type-Options, Permissions-Policy, Referrer-Policy)
- Proxy and forwarding headers: client info passed through intermediaries (Forwarded, X-Forwarded-For, X-Forwarded-Proto, X-Forwarded-Host, Max-Forwards)
- Connection, range and protocol negotiation: connection handling, partial content, upgrades (Connection, Keep-Alive, Range, If-Range, Content-Range, Upgrade, Alt-Svc, Expect)

## In
- Any header field registered with IANA, permanent or provisional, including WebDAV, CalDAV and other extension headers (Depth, Destination, Overwrite, DAV).
- Headers MDN documents, including experimental and deprecated ones (Pragma, Warning, Public-Key-Pins).
- Well-known X- headers that MDN lists (X-Forwarded-For, X-Frame-Options, X-XSS-Protection, X-DNS-Prefetch-Control).
- Request-only, response-only and both-direction headers count equally.
- Headers by their field name in any letter case (content-type is Content-Type).

## Out
- Pseudo-headers (:method, :path, :scheme, :authority) and their values.
- Header values and directives (no-cache, max-age, gzip, nosniff, application/json).
- Vendor-internal or proprietary headers that MDN and IANA do not list (X-Amz-Request-Id, CF-Ray, X-Request-Id).
- Email, SIP, MIME-only or other non-HTTP headers (Subject, Message-ID).
- HTTP methods and status codes (GET, 404), and cookie attributes (HttpOnly, SameSite).
- Library calls, framework settings and config directives that set headers (add_header, Header set).
- Tools and servers that read or write headers (curl, nginx, mod_headers).

## Examples
- off-by-one: Host, Accept, Date, Allow, Server
- npe: Content-Type, Authorization, Cache-Control, User-Agent, Set-Cookie, Location
- leak: ETag, Referer, Origin, X-Forwarded-For, Content-Length, Vary
- race: Strict-Transport-Security, If-None-Match, Access-Control-Allow-Origin, Retry-After, Content-Disposition
- heisenbug: Sec-Fetch-Dest, Alt-Svc, Early-Data, Accept-CH, Cross-Origin-Embedder-Policy
