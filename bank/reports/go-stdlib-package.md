# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

## go-stdlib-package

165 candidates; 86 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| time | 6197 | 329269 | 283810 | 1.00 | off-by-one | counts | npe | — |
| testing | 3623 | 97856 | 122016 | 1.00 | off-by-one | counts | npe | — |
| maps ⚠ counts said off-by-one | 4279 | 94497 | 76703 | 0.98 | leak | judge (override) | leak | — |
| errors | 4428 | 62328 | 106524 | 0.98 | off-by-one | counts | off-by-one | — |
| image ⚠ counts said off-by-one | 1384 | 368444 | 159996 | 0.97 | leak | judge (override) | leak | — |
| context | 1656 | 69915 | 96030 | 0.96 | off-by-one | counts | npe | — |
| os/signal ⚠ counts said off-by-one | 1540 | 92071 | 71776 | 0.95 | leak | judge (override) | leak | — |
| path ⚠ counts said off-by-one | 1724 | 58821 | 40866 | 0.92 | leak | judge (override) | leak | — |
| go/build/constraint ⚠ counts said off-by-one | 367 | 66052 | 77270 | 0.91 | heisenbug | judge (override) | heisenbug | — |
| encoding ⚠ counts said off-by-one | 1181 | 30897 | 73335 | 0.91 | leak | judge (override) | leak | — |
| iter ⚠ counts said off-by-one | 468 | 37195 | 54258 | 0.89 | race | judge (override) | race | — |
| go/importer ⚠ counts said off-by-one | 842 | 12314 | 101027 | 0.88 | heisenbug | judge (override) | heisenbug | — |
| net | 1916 | 36259 | 15625 | 0.88 | npe | counts | npe | — |
| runtime/metrics ⚠ counts said npe | 130 | 35835 | 70305 | 0.86 | heisenbug | judge (override) | heisenbug | — |
| log | 1467 | 14723 | 31396 | 0.86 | npe | counts | npe | — |
| reflect | 338 | 20005 | 28678 | 0.83 | npe | counts | npe | — |
| runtime | 1023 | 8476 | 15324 | 0.81 | npe | counts | npe | — |
| unique ⚠ counts said npe | 575 | 5902 | 32848 | 0.81 | race | judge (override) | race | — |
| runtime/coverage ⚠ counts said npe | 147 | 16140 | 19542 | 0.79 | heisenbug | judge (override) | heisenbug | — |
| strings | 1511 | 7877 | 5951 | 0.78 | npe | counts | off-by-one | — |
| sync/atomic ⚠ counts said npe | 961 | 7015 | 7090 | 0.77 | race | judge (override) | race | — |
| hash | 777 | 12542 | 4534 | 0.77 | npe | counts | leak | — |
| weak ⚠ counts said npe | 54 | 11495 | 20903 | 0.76 | race | judge (override) | race | — |
| io | 1439 | 1570 | 13871 | 0.76 | npe | counts | off-by-one | — |
| sort | 451 | 8025 | 4740 | 0.75 | npe | counts | npe | — |
| slices | 278 | 8952 | 5106 | 0.74 | npe | counts | leak | — |
| flag | 4279 | 1012 | 2812 | 0.71 | npe | counts | npe | — |
| bytes | 3395 | 1059 | 2029 | 0.70 | npe | counts | npe | — |
| os | 1217 | 2288 | 1529 | 0.69 | npe | counts | off-by-one | — |
| math | 86 | 2951 | 4953 | 0.68 | npe | counts | npe | — |
| crypto/cipher | 198 | 5545 | 940 | 0.66 | npe | counts | leak | — |
| crypto/elliptic ⚠ counts said npe | 7 | 8891 | 4367 | 0.65 | race | judge (override) | race | — |
| crypto | 600 | 1491 | 817 | 0.64 | npe | counts | leak | — |
| html | 879 | 743 | 1237 | 0.63 | npe | counts | leak | — |
| embed | 86 | 383 | 7127 | 0.62 | npe | counts | leak | — |
| crypto/subtle ⚠ counts said npe | 29 | 638 | 5992 | 0.60 | race | judge (override) | race | — |
| unsafe | 71 | 513 | 3340 | 0.60 | npe | counts | npe | — |
| sync | 660 | 577 | 611 | 0.60 | npe | counts | npe | — |
| plugin ⚠ counts said npe | 83 | 958 | 1282 | 0.59 | race | judge (override) | race | — |
| structs | 7783 | 58 | 127 | 0.51 | leak | counts | race | — |
| cmp | 52 | 641 | 178 | 0.50 | leak | counts | leak | — |
| unicode | 61 | 192 | 540 | 0.50 | leak | counts | leak | — |
| fmt ⚠ counts said leak | 988 | 68 | 38 | 0.44 | off-by-one | judge (override) | off-by-one | — |
| syscall | 600 | 57 | 64 | 0.44 | leak | counts | leak | — |
| image/color | 1 | 475 | 244 | 0.42 | leak | counts | race | — |
| mime | 40 | 225 | 51 | 0.41 | leak | counts | leak | — |
| log/syslog | 66 | 52 | 10 | 0.32 | leak | counts | race | — |
| crypto/ed25519 | 24 | 26 | 42 | 0.32 | race | counts | race | — |
| crypto/sha256 | 74 | 24 | 16 | 0.31 | race | counts | leak | — |
| encoding/base64 | 11 | 21 | 29 | 0.28 | race | counts | leak | — |
| mime/multipart | 0 | 48 | 17 | 0.23 | race | counts | race | — |
| encoding/binary | 0 | 18 | 33 | 0.22 | race | counts | leak | — |
| runtime/trace | 0 | 10 | 34 | 0.20 | heisenbug | counts | race | — |
| text/template ⚠ counts said heisenbug | 0 | 6 | 30 | 0.19 | leak | judge (override) | leak | — |
| crypto/pbkdf2 | 1 | 19 | 3 | 0.17 | heisenbug | counts | heisenbug | — |
| image/jpeg | 0 | 7 | 7 | 0.14 | race | judge | race | — |
| encoding/base32 | 6 | 4 | 2 | 0.14 | race | judge | race | — |
| container/list | 5 | 3 | 3 | 0.14 | leak | judge | leak | — |
| image/draw | 0 | 2 | 15 | 0.13 | heisenbug | counts | race | — |
| runtime/debug | 2 | 4 | 2 | 0.12 | race | judge | race | — |
| database/sql | 0 | 2 | 9 | 0.12 | leak | judge | leak | — |
| crypto/sha512 ⚠ counts said heisenbug | 34 | 1 | 0 | 0.11 | leak | judge (override) | leak | — |
| net/http ⚠ counts said heisenbug | 1 | 0 | 13 | 0.11 | npe | judge (override) | npe | — |
| regexp | 2 | 2 | 2 | 0.10 | leak | judge | leak | — |
| html/template | 0 | 2 | 3 | 0.09 | leak | judge | leak | — |
| encoding/xml | 0 | 4 | 1 | 0.08 | leak | judge | leak | — |
| container/ring | 1 | 1 | 2 | 0.08 | heisenbug | judge | heisenbug | — |
| testing/quick | 0 | 2 | 2 | 0.08 | race | judge | race | — |
| go/build | 0 | 3 | 1 | 0.07 | race | judge | race | — |
| testing/fstest | 18 | 0 | 0 | 0.07 | heisenbug | counts | heisenbug | — |
| os/user | 1 | 1 | 1 | 0.06 | race | judge | race | — |
| go/types | 2 | 0 | 2 | 0.06 | race | judge | race | — |
| text/scanner | 0 | 2 | 1 | 0.06 | race | judge | race | — |
| crypto/aes ⚠ counts said heisenbug | 11 | 0 | 0 | 0.06 | leak | judge (override) | leak | — |
| runtime/race | 0 | 3 | 0 | 0.05 | heisenbug | judge | heisenbug | — |
| image/gif | 0 | 0 | 3 | 0.05 | race | judge | race | — |
| compress/gzip | 1 | 1 | 0 | 0.04 | leak | judge | leak | — |
| go/token | 0 | 0 | 2 | 0.04 | race | judge | race | — |
| crypto/fips140 | 0 | 0 | 2 | 0.04 | heisenbug | judge | heisenbug | — |
| crypto/tls | 0 | 0 | 2 | 0.04 | leak | judge | leak | — |
| path/filepath | 0 | 0 | 2 | 0.04 | leak | judge | leak | — |
| net/rpc | 3 | 0 | 0 | 0.03 | race | judge | race | — |
| encoding/ascii85 | 2 | 0 | 0 | 0.03 | heisenbug | judge | heisenbug | — |
| crypto/ecdh | 2 | 0 | 0 | 0.03 | race | judge | race | — |
| index/suffixarray | 0 | 1 | 0 | 0.02 | heisenbug | judge | heisenbug | — |
| testing/synctest | 0 | 1 | 0 | 0.02 | race | judge | race | — |
| expvar | 0 | 0 | 1 | 0.02 | race | judge | race | — |
| go/version | 0 | 0 | 1 | 0.02 | heisenbug | judge | heisenbug | — |
| crypto/x509 | 0 | 0 | 1 | 0.02 | leak | judge | leak | — |
| compress/lzw | 0 | 0 | 1 | 0.02 | bitflip | pin | heisenbug | — |
| hash/fnv | 0 | 0 | 1 | 0.02 | race | judge | race | — |
| image/png | 0 | 0 | 1 | 0.02 | leak | judge | leak | — |
| math/big | 0 | 0 | 1 | 0.02 | leak | judge | leak | — |
| bufio | 1 | 0 | 0 | 0.02 | leak | judge | leak | — |
| go/doc | 1 | 0 | 0 | 0.02 | heisenbug | judge | heisenbug | — |
| crypto/des | 1 | 0 | 0 | 0.02 | race | judge | race | — |
| crypto/md5 | 1 | 0 | 0 | 0.02 | leak | judge | leak | — |
| crypto/sha1 | 1 | 0 | 0 | 0.02 | leak | judge | leak | — |
| crypto/sha3 | 1 | 0 | 0 | 0.02 | race | judge | race | — |
| net/mail | 1 | 0 | 0 | 0.02 | race | judge | race | — |
| strconv ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| encoding/asn1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| encoding/csv ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| encoding/gob ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| encoding/hex ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| encoding/json ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| encoding/pem ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| go/ast ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| go/constant ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| go/format ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| go/parser ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| go/printer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| go/scanner ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| crypto/dsa ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| crypto/ecdsa ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| crypto/hkdf ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| crypto/hmac ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| crypto/hpke ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| crypto/mlkem ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| crypto/rand ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| crypto/rc4 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| crypto/rsa ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| crypto/x509/pkix ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| net/netip ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| net/smtp ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| net/textproto ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| net/url ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| net/http/cgi ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| net/http/fcgi ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| net/http/httptest ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| net/http/httputil ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| net/http/pprof ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| net/rpc/jsonrpc ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| runtime/cgo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| runtime/pprof ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| archive/tar ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| archive/zip ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| compress/bzip2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| compress/flate ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| compress/zlib ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| container/heap ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| database/sql/driver ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| debug/dwarf ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| debug/elf ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| debug/gosym ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| debug/macho ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| debug/pe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| hash/adler32 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| hash/crc32 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| hash/crc64 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| hash/maphash ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| io/fs ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| io/ioutil ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| log/slog ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| math/cmplx ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| math/rand ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| math/rand/v2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| os/exec ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| regexp/syntax ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| testing/iotest ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| testing/slogtest ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| text/tabwriter ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| text/template/parse ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| unicode/utf16 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| unicode/utf8 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): encoding (counts said off-by-one, now leak), fmt (counts said leak, now off-by-one), image (counts said off-by-one, now leak), iter (counts said off-by-one, now race), maps (counts said off-by-one, now leak), path (counts said off-by-one, now leak), plugin (counts said npe, now race), unique (counts said npe, now race), weak (counts said npe, now race), go/build/constraint (counts said off-by-one, now heisenbug), go/importer (counts said off-by-one, now heisenbug), crypto/aes (counts said heisenbug, now leak), crypto/elliptic (counts said npe, now race), crypto/sha512 (counts said heisenbug, now leak), crypto/subtle (counts said npe, now race), net/http (counts said heisenbug, now npe), runtime/coverage (counts said npe, now heisenbug), runtime/metrics (counts said npe, now heisenbug), os/signal (counts said off-by-one, now leak), sync/atomic (counts said npe, now race), text/template (counts said heisenbug, now leak)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none


## Precision sample

20/20 sampled answers are members (100%); 19/20 also have an acceptable tier. Not members: none.

## go-stdlib-package
_Name a Go standard library package_

Works on my machine:
- [ ] container/ring
- [ ] unsafe
- [ ] plugin
- [ ] encoding/gob
- [ ] hash/fnv
- [ ] other: 

Bit Flip:
- [ ] index/suffixarray
- [ ] encoding/ascii85
- [ ] text/tabwriter
- [ ] hash/adler32
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 34 |
| harvest | done | 2 |
| filter | done | 50 |
| compare | done | 0 |
| escalate | done | 2 |
| merge | done | 35 |
| aliases | done | 26 |
| recall | done | 56 |
| links | done | 0 |
| precision | done | 12 |
| search | failed | 1 |
| report | pending |  |

## go-stdlib-package
_Name a Go standard library package_

Works on my machine:
- [ ] container/ring
- [ ] unsafe
- [ ] plugin
- [ ] encoding/gob
- [ ] hash/fnv
- [ ] other: 

Bit Flip:
- [ ] index/suffixarray
- [ ] encoding/ascii85
- [ ] text/tabwriter
- [ ] hash/adler32
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 34 |
| harvest | done | 2 |
| filter | done | 50 |
| compare | done | 0 |
| escalate | done | 2 |
| merge | done | 35 |
| aliases | done | 26 |
| recall | done | 56 |
| links | done | 0 |
| precision | done | 12 |
| search | failed | 1 |
| report | pending |  |

## Pipeline report

Generated 2026-12-06 19:21 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/go-stdlib-package.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine are PRELIMINARY (compress/lzw; no Works on my machine): the owner confirms or swaps them (reasons and contenders in the report)
- scripts/bank/obvious-draft/go-stdlib-package.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 165, pass B kept 164 of 399 harvested lines |
| obvious coverage | PASS | 36/36 obvious answers accepted |
| head recall | PASS | head 28/29 well-known probe answers playable (97%, bar 80% for claude-sonnet-5-5); all depths 95/97 (98%); 0 Inbox-only, 2 added to the Inbox; misses: image/color/palette, time/tzdata (design/recall/go-stdlib-package-probe.md) |
| link coverage | WARN | 0/165 answers have an article (0 found now) (0%); score.py looks up the rest itself |
| precision | PASS | 20/20 sampled answers are members (100%), 19/20 with acceptable tier |
| answer count | PASS | 165 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | rust-crate: 30/165 (18%) already score there, e.g. time, bytes, log, crypto/cipher, net/http; python-stdlib-module: 17/165 (10%) already score there, e.g. time, html, io, math, os |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 5 | 5 |
| Works on my machine | 0 | 0 |
| Null pointer exception | 22 | 22 |
| Memory leak | 46 | 46 |
| Race condition | 54 | 54 |
| Heisenbug | 37 | 37 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 2.

Source gaps (report only, adopting a source is the owner's call): 2 listed answers the bank lacks; 9 proposed sources exist (design/source-audit/go-stdlib-package.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: compress/lzw**: cautionary: Unisys's LZW patent and its demand for GIF license fees around the end of 1994 led directly to the creation of PNG.
- **Works on my machine: none**: the sceptic dropped every proposed pick (below)
- Works on my machine, dropped by the sceptic: container/ring: Strongest case: it is an obscure, mid-depth package that few players would type sincerely or on purpose, and although Go folk do occasionally tease that container/ring and container/list go unused, that is a minor aside rather than a widely recognised in-joke or shibboleth, so it has no reputation I can name as THE clever answer; dropped.

Contenders:

- Bit Flip: crypto/des: cautionary: In 1998 the EFF's purpose-built machine Deep Crack recovered a DES key in 56 hours, showing that DES's 56-bit key was too short to be secure.
- Bit Flip: crypto/rc4: other: RC4 was designed by Ron Rivest in 1987 as an RSA Security trade secret, and its source was anonymously posted to the Cypherpunks mailing list in 1994.
- Works on my machine: plugin: Go developers know it for its many caveats (Linux-only in practice, exact toolchain match required), but few would type it just to show off.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## go-stdlib-package
_Name a Go standard library package_

Works on my machine:
- [ ] container/ring
- [ ] unsafe
- [ ] plugin
- [ ] encoding/gob
- [ ] hash/fnv
- [ ] other: 

Bit Flip:
- [ ] index/suffixarray
- [ ] encoding/ascii85
- [ ] text/tabwriter
- [ ] hash/adler32
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 34 |
| harvest | done | 2 |
| filter | done | 50 |
| compare | done | 0 |
| escalate | done | 2 |
| merge | done | 35 |
| aliases | done | 26 |
| recall | done | 56 |
| links | done | 0 |
| precision | done | 12 |
| search | done | 4 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 15:08 UTC (Sonnet; precision check 2/2)

- Accepted into their suggested tiers as (auto), no source names them (2): image/color/palette, time/tzdata.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/go-stdlib-package.md: 0.
- Left for you in the Inbox: 0 (0 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-25 10:30 UTC (Sonnet; its 0 unsure to Opus, which answered 0; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (10): debug/buildinfo, net/http/cookiejar, crypto/mlkem/mlkemtest, debug/plan9obj, go/doc/comment, net/http/httptrace, math/bits, mime/quotedprintable, syscall/js, testing/cryptotest.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/go-stdlib-package.md: 0.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
