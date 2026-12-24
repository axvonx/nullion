# Scoring: http-status-code (Name an HTTP status code)

62 answers (Bit Flip and Works on my machine left out); 8 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 9 (15%) | 9 | 0 |
| npe | 14 (23%) | 14 | 0 |
| leak | 0 (0%) | 0 | 0 |
| race | 1 (2%) | 1 | 0 |
| heisenbug | 38 (61%) | 38 | 0 |

Same tier as today: 62/62 (100%).

## Off-by-one (9)

404 Not Found 6.6 [92780c 41q 0f 0s 106p], 200 OK 6.3 [0c 0q 0f 0s 94p], 500 Internal Server Error 5.8 [0c 1051q 0f 0s 43p], 400 Bad Request 5.2 [0c 658q 0f 0s 32p], 401 Unauthorized 5.2 [0c 0q 0f 0s 13p], 302 Found 5.0* [0c 0q 0f 0s 10p], 429 Too Many Requests 5.0* [0c 0q 0f 0s 43p], 403 Forbidden 4.8 [14183c 0q 2f 258s 101p], 301 Moved Permanently 4.5 [1716c 0q 0f 0s 28p]

## Null pointer exception (14)

503 Service Unavailable 4.4 [0c 0q 0f 0s 25p], 502 Bad Gateway 4.2 [0c 177q 0f 0s 0p], 409 Conflict 4.0* [0c 0q 6f 0s 4p], 201 Created 4.0* [0c 0q 0f 0s 2p], 204 No Content 4.0* [0c 0q 0f 0s 8p], 504 Gateway Timeout 4.0* [0c 0q 0f 0s 23p], 304 Not Modified 4.0* [0c 0q 0f 0s 9p], 405 Method Not Allowed 3.0* [0c 0q 0f 0s 6p], 501 Not Implemented 2.9 [0c 0q 0f 0s 4p], 202 Accepted 2.8 [0c 0q 1f 0s 9p], 408 Request Timeout 2.7 [0c 0q 0f 0s 1p], 422 Unprocessable Content 2.6 [0c 0q 0f 0s 2p], 410 Gone 2.4 [0c 0q 2f 0s 8p], 206 Partial Content 2.0 [0c 0q 0f 0s 5p]

## Memory leak (0)



## Race condition (1)

451 Unavailable For Legal Reasons 1.5 [2906c 0q 0f 0s 26p]

## Heisenbug (38)

300 Multiple Choices 2.0 [0c 0q 0f 0s 1p], 413 Content Too Large 1.9 [0c 0q 0f 0s 4p], 307 Temporary Redirect 1.9 [0c 0q 0f 0s 0p], 406 Not Acceptable 1.8 [0c 0q 0f 0s 8p], 415 Unsupported Media Type 1.8 [0c 0q 0f 0s 0p], 303 See Other 1.8 [0c 0q 0f 0s 4p], 100 Continue 1.7 [0c 0q 0f 0s 8p], 414 URI Too Long 1.7 [0c 0q 0f 0s 3p], 412 Precondition Failed 1.5 [0c 0q 0f 0s 1p], 101 Switching Protocols 1.5 [0c 0q 0f 0s 3p], 416 Range Not Satisfiable 1.4 [0c 0q 0f 0s 0p], 407 Proxy Authentication Required 1.3 [0c 0q 0f 0s 2p], 505 HTTP Version Not Supported 1.3 [0c 0q 0f 0s 0p], 421 Misdirected Request 1.3 [0c 0q 0f 0s 2p], 507 Insufficient Storage 1.2 [0c 0q 0f 0s 4p], 411 Length Required 1.2 [0c 0q 0f 0s 1p], 308 Permanent Redirect 1.1 [0c 0q 0f 0s 4p], 426 Upgrade Required 1.1 [0c 0q 0f 0s 1p], 428 Precondition Required 1.1 [0c 0q 0f 0s 0p], 417 Expectation Failed 1.0 [0c 0q 0f 0s 1p], 423 Locked 1.0 [0c 0q 0f 0s 0p], 431 Request Header Fields Too Large 0.9 [0c 0q 0f 0s 2p], 103 Early Hints 0.9 [0c 0q 0f 0s 11p], 205 Reset Content 0.8 [0c 0q 0f 0s 1p], 203 Non-Authoritative Information 0.8 [0c 0q 0f 0s 3p], 424 Failed Dependency 0.8 [0c 0q 0f 0s 0p], 511 Network Authentication Required 0.8 [0c 0q 0f 0s 0p], 207 Multi-Status 0.8 [0c 0q 0f 0s 0p], 226 IM Used 0.8 [0c 0q 0f 0s 1p], 102 Processing 0.7 [0c 0q 0f 0s 1p], 508 Loop Detected 0.6 [0c 0q 0f 0s 1p], 425 Too Early 0.6 [0c 0q 0f 0s 0p], 510 Not Extended 0.6 [0c 0q 0f 0s 0p], 506 Variant Also Negotiates 0.5 [0c 0q 0f 0s 0p], 306 0.5 [0c 0q 0f 0s 0p], 208 Already Reported 0.5 [0c 0q 0f 0s 1p], 305 Use Proxy 0.4 [0c 0q 0f 0s 1p], 104 Upload Resumption Supported 0.3 [0c 0q 0f 0s 1p]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
