# Scoring: go-stdlib-package (Name a Go standard library package)

176 answers (Bit Flip and Works on my machine left out); 35 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 17 (10%) | 17 | 0 |
| npe | 82 (47%) | 82 | 0 |
| leak | 17 (10%) | 18 | 0 |
| race | 3 (2%) | 6 | 0 |
| heisenbug | 57 (32%) | 53 | 0 |

Same tier as today: 171/176 (97%).

## Off-by-one (17)

fmt 6.0 [0c 0q 0f 25979s 0p], net/http 5.7 [0c 71956q 0f 0s 0p], strings 5.6 [0c 184470q 2f 0s 0p], os 5.6 [0c 0q 0f 0s 0p], math 5.5 [0c 0q 1f 0s 0p], time 5.4 [0c 0q 41f 0s 0p], log 5.4 [0c 0q 0f 0s 0p], io 5.3 [0c 0q 0f 0s 0p], encoding/json 5.2 [0c 361184q 5f 4728s 0p], sort 5.2 [0c 0q 0f 0s 0p], errors 5.0* [0c 31q 0f 0s 0p], net 4.9 [0c 0q 0f 0s 0p], testing 4.9 [0c 0q 0f 0s 0p], context 4.9 [0c 0q 3f 1s 0p], net/url 4.6 [0c 0q 0f 0s 0p], bytes 4.4 [0c 7793q 0f 0s 0p], math/rand 4.4 [0c 0q 0f 0s 0p]

## Null pointer exception (82)

path/filepath 4.4 [0c 19620q 0f 0s 0p], crypto/tls 4.3 [0c 0q 0f 0s 0p], regexp 4.2 [0c 261004q 0f 0s 0p], path 4.2 [0c 0q 1f 0s 0p], sync 4.2 [0c 0q 0f 0s 0p], bufio 4.2 [0c 0q 0f 0s 0p], strconv 4.1 [0c 30q 0f 0s 0p], database/sql 4.1 [0c 0q 0f 0s 0p], flag 4.0* [0c 0q 1f 0s 0p], crypto/rand 4.0* [0c 0q 0f 0s 0p], log/slog 4.0* [0c 0q 1f 0s 0p], crypto 4.0 [0c 15116q 2f 0s 0p], reflect 3.6 [0c 0q 1f 0s 0p], os/exec 3.4 [0c 6370q 0f 0s 0p], crypto/rsa 3.2 [0c 0q 0f 0s 0p], sync/atomic 3.2 [0c 0q 1f 0s 0p], compress/zlib 3.1 [0c 2394q 56f 7273s 0p], crypto/cipher 3.0 [0c 0q 2f 0s 0p], crypto/x509 3.0 [0c 2088q 0f 0s 0p], encoding/csv 3.0* [0c 0q 0f 0s 0p], encoding/xml 3.0* [0c 0q 0f 0s 0p], crypto/md5 3.0* [0c 0q 0f 0s 0p], compress/gzip 3.0* [0c 7075q 53f 0s 0p], html/template 3.0* [0c 0q 1f 0s 0p], io/ioutil 3.0* [0c 0q 0f 0s 0p], text/template 3.0* [0c 43q 0f 0s 0p], unicode/utf8 3.0* [0c 23234q 0f 0s 0p], encoding/base64 3.0* [0c 11368q 14f 0s 0p], crypto/sha256 3.0* [0c 1984q 0f 0s 0p], crypto/sha512 3.0 [0c 465q 0f 0s 0p], net/smtp 2.9 [0c 16177q 0f 0s 0p], compress/flate 2.9 [0c 0q 0f 0s 0p], io/fs 2.9 [0c 0q 0f 0s 0p], archive/tar 2.9 [0c 19q 0f 0s 0p], runtime 2.9 [0c 7887q 0f 0s 0p], hash/crc32 2.8 [0c 589q 0f 0s 0p], unsafe 2.8 [0c 0q 0f 0s 0p], crypto/aes 2.8 [0c 0q 0f 0s 0p], encoding/hex 2.7 [0c 0q 0f 0s 0p], crypto/hmac 2.7 [0c 1457q 0f 0s 0p], syscall 2.7 [0c 3764q 1f 0s 0p], net/http/httptest 2.6 [0c 0q 0f 0s 0p], runtime/pprof 2.6 [0c 138q 5f 0s 0p], embed 2.5 [0c 0q 0f 0s 0p], encoding/binary 2.5 [0c 0q 0f 0s 0p], encoding/pem 2.5 [0c 0q 0f 0s 0p], crypto/ecdsa 2.5 [0c 710q 1f 0s 0p], net/mail 2.5 [0c 0q 0f 0s 0p], os/signal 2.5 [0c 0q 0f 0s 0p], crypto/ed25519 2.5 [0c 139q 2f 0s 0p], net/http/httputil 2.5 [0c 0q 0f 0s 0p], image/color 2.5 [0c 0q 0f 0s 0p], container/heap 2.5 [0c 0q 0f 0s 0p], net/rpc 2.4 [0c 0q 0f 0s 0p], mime/multipart 2.4 [0c 1914q 1f 0s 0p], os/user 2.3 [0c 0q 0f 0s 0p], container/list 2.3 [0c 0q 0f 0s 0p], crypto/sha3 2.2 [0c 81q 0f 0s 0p], hash/crc64 2.2 [0c 21q 0f 0s 0p], expvar 2.2 [0c 0q 0f 0s 0p] ...

## Memory leak (17)

net/http/cookiejar 1.9 [0c 76q 1f 0s 0p], encoding/base32 1.9 [0c 89q 0f 0s 0p], plugin 1.8 [0c 26412q 1f 0s 0p], crypto/pbkdf2 1.8 [0c 441q 0f 0s 0p], crypto/x509/pkix 1.6 [0c 137q 0f 0s 0p], unicode/utf16 1.6 [0c 1212q 0f 0s 0p], encoding/asn1 1.6 [0c 775q 0f 0s 0p], hash/adler32 1.6 [0c 39q 0f 0s 0p], slices 1.6 [0c 6306q 0f 0s 0p], crypto/ecdh 1.6 [0c 147q 0f 0s 0p], structs 1.5 [0c 30555q 0f 0s 0p], net/rpc/jsonrpc 1.2 [0c 683q 0f 0s 0p], index/suffixarray 1.1 [0c 155q 0f 0s 0p], log/syslog 1.0* [0c 2433q 0f 0s 0p], go/build 1.0* [0c 68q 0f 0s 0p], debug/macho 0.8 [0c 366q 1f 0s 0p], net/http/fcgi 0.7 [0c 2112q 38f 0s 0p]

## Race condition (3)

crypto/hkdf 1.5 [0c 16q 0f 0s 0p], net/http/httptrace 1.4 [0c 17q 0f 0s 0p], encoding/ascii85 0.7 [0c 16q 0f 0s 0p]

## Heisenbug (57)

crypto/rc4 1.9 [0c 0q 0f 0s 0p], net/netip 1.9 [0c 0q 0f 0s 0p], runtime/cgo 1.9 [0c 0q 0f 0s 0p], crypto/dsa 1.9 [0c 0q 0f 0s 0p], go/scanner 1.9 [0c 0q 0f 0s 0p], math/bits 1.8 [0c 0q 0f 0s 0p], image/draw 1.8 [0c 0q 0f 0s 0p], crypto/des 1.7 [0c 0q 0f 0s 0p], crypto/elliptic 1.7 [0c 0q 0f 0s 0p], go/parser 1.6 [0c 0q 0f 0s 0p], math/cmplx 1.6 [0c 0q 0f 0s 0p], text/tabwriter 1.6 [0c 0q 0f 0s 0p], container/ring 1.6 [0c 0q 3f 0s 0p], hash/maphash 1.6 [0c 0q 0f 0s 0p], runtime/trace 1.5 [0c 0q 0f 0s 0p], go/types 1.5 [0c 0q 0f 0s 0p], go/version 1.5 [0c 0q 0f 0s 0p], runtime/race 1.4 [0c 0q 0f 0s 0p], debug/elf 1.4 [0c 0q 0f 0s 0p], image/color/palette 1.4 [0c 0q 0f 0s 0p], crypto/subtle 1.4 [0c 0q 5f 0s 0p], go/printer 1.4 [0c 0q 0f 0s 0p], runtime/debug 1.4 [0c 0q 0f 0s 0p], go/token 1.4 [0c 0q 0f 0s 0p], debug/buildinfo 1.3 [0c 0q 0f 0s 0p], debug/pe 1.2 [0c 0q 0f 0s 0p], testing/synctest 1.2 [0c 0q 0f 0s 0p], text/template/parse 1.2 [0c 0q 0f 0s 0p], mime/quotedprintable 1.2 [0c 0q 0f 0s 0p], testing/cryptotest 1.1 [0c 0q 0f 0s 0p], go/constant 1.1 [0c 0q 0f 0s 0p], testing/iotest 1.1 [0c 0q 0f 0s 0p], runtime/metrics 1.1 [0c 0q 4f 0s 0p], regexp/syntax 1.1 [0c 0q 0f 0s 0p], runtime/coverage 1.1 [0c 0q 2f 0s 0p], net/textproto 1.1 [0c 0q 0f 0s 0p], syscall/js 1.1 [0c 0q 0f 0s 0p], testing/quick 1.0 [0c 0q 0f 0s 0p], go/doc/comment 1.0* [0c 0q 0f 0s 0p], net/http/cgi 1.0 [0c 0q 0f 0s 0p], testing/fstest 1.0* [0c 0q 0f 0s 0p], unique 1.0* [0c 0q 0f 0s 0p], weak 1.0* [0c 0q 0f 0s 0p], go/format 1.0* [0c 0q 0f 0s 0p], image/gif 1.0* [0c 0q 0f 0s 0p], text/scanner 1.0* [0c 0q 0f 0s 0p], time/tzdata 0.9 [0c 0q 0f 0s 0p], debug/gosym 0.9 [0c 0q 0f 0s 0p], debug/dwarf 0.8 [0c 0q 4f 0s 0p], testing/slogtest 0.8 [0c 0q 0f 0s 0p], go/importer 0.8 [0c 0q 0f 0s 0p], go/build/constraint 0.7 [0c 0q 0f 0s 0p], crypto/hpke 0.7 [0c 0q 0f 0s 0p], crypto/fips140 0.7 [0c 0q 0f 0s 0p], crypto/mlkem 0.6 [0c 0q 1f 0s 0p], debug/plan9obj 0.3 [0c 0q 0f 0s 0p], crypto/mlkem/mlkemtest 0.3 [0c 0q 0f 0s 0p]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
