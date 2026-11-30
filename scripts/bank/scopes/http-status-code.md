# Scope: Name an HTTP status code
id: http-status-code · by: claude (draft: the owner may veto any line)

Any three-digit status code registered in the IANA HTTP Status Code Registry, named by its number or its reason phrase, across all five classes from 1xx to 5xx. Codes that exist only in vendor documentation, and error codes from HTTP/2, HTTP/3 or other protocols, are outside the scope.

## Sub-kinds
- informational (1xx): 100 Continue, 101 Switching Protocols, 103 Early Hints
- success (2xx): 200 OK, 201 Created, 206 Partial Content, 226 IM Used
- redirection (3xx): 301 Moved Permanently, 304 Not Modified, 307 Temporary Redirect, 308 Permanent Redirect
- client error (4xx): 404 Not Found, 418 I'm a Teapot, 425 Too Early, 451 Unavailable For Legal Reasons
- server error (5xx): 500 Internal Server Error, 503 Service Unavailable, 508 Loop Detected, 511 Network Authentication Required

## In
- Any code in the IANA HTTP Status Code Registry, including the registered but unused ones such as 418.
- Codes named by number ("418") or by reason phrase ("I'm a teapot").
- Codes from the registry's extension RFCs, such as 226 IM Used (RFC 3229) and 425 Too Early (RFC 8470).

## Out
- Vendor codes that are not in the IANA registry: nginx 444 and 499, Cloudflare 520 to 527, 420 Enhance Your Calm, Spring and Microsoft-specific codes.
- HTTP/2 and HTTP/3 error codes such as 0x8 CANCEL or H3_NO_ERROR, which are not status codes.
- Error numbers from other protocols: SMTP and FTP reply codes, TLS alerts, POSIX errno values such as ENOENT.
- Status-field values inside an API body, such as GraphQL or JSON error codes.
- Language symbols such as http.StatusOK or HttpStatus.NOT_FOUND.
- Header names, HTTP methods and the reason-phrase wording of a particular server's response.

## Examples
- off-by-one: 200 OK, 404 Not Found, 500 Internal Server Error
- npe: 401 Unauthorized, 403 Forbidden, 503 Service Unavailable
- leak: 206 Partial Content, 507 Insufficient Storage, 508 Loop Detected
- race: 409 Conflict, 412 Precondition Failed, 425 Too Early
- heisenbug: 103 Early Hints, 226 IM Used, 418 I'm a Teapot, 511 Network Authentication Required
