# Name an HTTP status code
id: http-status-code · domain: os-systems · status: approved
> Any three-digit status code registered in the IANA HTTP Status Code Registry, named by number or by its reason phrase.

## Off-by-one
- 200 OK | 200 | OK (auto)
- 301 Moved Permanently | 301 | Moved Permanently (auto)
- 302 Found | 302 | Found | Moved Temporarily (auto)
- 400 Bad Request | 400 | Bad Request (auto)
- 401 Unauthorized | 401 | Unauthorized (auto)
- 403 Forbidden | 403 | Forbidden | 403 Error (auto)
- 429 Too Many Requests | 429 | Too Many Requests (auto)
- 500 Internal Server Error | 500 | Internal Server Error (auto)
- 404 Not Found | 404 | Not Found | Page Not Found | 404 response code | error 404 | HTTP 404 Not Found | 404 error | 404 response | 404 File Not Found | HTTP/1.0 404 Object Not Found | 404 Page Not Found | HTTP 404 page not found | 404 errors | 404 Object Not Found (auto)

## Works on my machine
- 418 I'm a teapot | 418 | I'm a teapot
  note: RFC 2324's April Fools' coffee-pot error — the #1 'clever' HTTP status code.

## Null pointer exception
- 202 Accepted | 202 | Accepted (auto)
- 405 Method Not Allowed | 405 | Method Not Allowed (auto)
- 408 Request Timeout | 408 | Request Timeout (auto)
- 409 Conflict | 409 | Conflict (auto)
- 422 Unprocessable Content | 422 | Unprocessable Content | Unprocessable Entity (auto)
- 501 Not Implemented | 501 | Not Implemented (auto)
- 201 Created | 201 | Created (auto)
- 204 No Content | 204 | No Content (auto)
- 502 Bad Gateway | 502 | Bad Gateway (auto)
- 503 Service Unavailable | 503 | Service Unavailable (auto)
- 504 Gateway Timeout | 504 | Gateway Timeout (auto)
- 206 Partial Content | 206 | Partial Content (auto)
- 304 Not Modified | 304 | Not Modified (auto)
- 410 Gone | 410 | Gone (auto)

## Race condition
- 451 Unavailable For Legal Reasons | 451 | Unavailable For Legal Reasons | HTTP 451 Unavailable For Legal Reasons | HTTP error 451 | error 451 | 451 error (auto)

## Heisenbug
- 303 See Other | 303 | See Other (auto)
- 101 Switching Protocols | 101 | Switching Protocols (auto)
- 300 Multiple Choices | 300 | Multiple Choices (auto)
- 308 Permanent Redirect | 308 | Permanent Redirect (auto)
- 406 Not Acceptable | 406 | Not Acceptable (auto)
- 411 Length Required | 411 | Length Required (auto)
- 412 Precondition Failed | 412 | Precondition Failed (auto)
- 414 URI Too Long | 414 | URI Too Long | Request-URI Too Long (auto)
- 425 Too Early | 425 | Too Early (auto)
- 426 Upgrade Required | 426 | Upgrade Required (auto)
- 505 HTTP Version Not Supported | 505 | HTTP Version Not Supported (auto)
- 100 Continue | 100 | Continue (auto)
- 307 Temporary Redirect | 307 | Temporary Redirect (auto)
- 413 Content Too Large | 413 | Content Too Large | Payload Too Large | Request Entity Too Large (auto)
- 415 Unsupported Media Type | 415 | Unsupported Media Type (auto)
- 103 Early Hints | 103 | Early Hints (auto)
- 203 Non-Authoritative Information | 203 | Non-Authoritative Information (auto)
- 205 Reset Content | 205 | Reset Content (auto)
- 207 Multi-Status | 207 | Multi-Status (auto)
- 407 Proxy Authentication Required | 407 | Proxy Authentication Required (auto)
- 416 Range Not Satisfiable | 416 | Range Not Satisfiable | Requested Range Not Satisfiable (auto)
- 417 Expectation Failed | 417 | Expectation Failed (auto)
- 421 Misdirected Request | 421 | Misdirected Request (auto)
- 423 Locked | 423 (auto)
- 424 Failed Dependency | 424 | Failed Dependency (auto)
- 428 Precondition Required | 428 | Precondition Required (auto)
- 431 Request Header Fields Too Large | 431 | Request Header Fields Too Large (auto)
- 507 Insufficient Storage | 507 | Insufficient Storage (auto)
- 511 Network Authentication Required | 511 | Network Authentication Required (auto)
- 102 Processing | 102 (auto)
- 305 Use Proxy | 305 (auto)
- 208 Already Reported | 208 | Already Reported (auto)
- 506 Variant Also Negotiates | 506 | Variant Also Negotiates (auto)
- 508 Loop Detected | 508 | Loop Detected (auto)
- 510 Not Extended | 510 | Not Extended (auto)
- 226 IM Used | 226 | IM Used (auto)
  note: RFC 3229 delta-encoding response indicating the server applied instance manipulations.
- 306 | 15.4.7 306 (auto)

## Bit Flip
- 402 Payment Required | 402 | Payment Required
  note: 402 Payment Required was 'reserved for future use' for web payments in HTTP/1.1 (RFC 2068, 1997), and it is still marked reserved in RFC 9110 (2022), never given standard semantics.

## Inbox
- 104 Upload Resumption Supported (suggested: heisenbug)
