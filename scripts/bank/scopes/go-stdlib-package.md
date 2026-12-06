# Scope: Name a Go standard library package
id: go-stdlib-package · by: claude (draft: the owner may veto any line)

An importable package that ships in the Go standard library, as listed on pkg.go.dev/std for the current release. It counts by its full import path (net/http, container/list) or, when only one standard-library package has that leaf, by the leaf name (http, json, slog). Packages from golang.org/x, third parties, or internal/ and vendor/ directories do not count.

## Sub-kinds
- top-level packages: single-segment import paths such as fmt, io, os, net, sort, math, time, sync, context, runtime, syscall, unsafe
- nested subpackages: paths under a parent package or a plain directory, such as net/http, encoding/json, container/list, go/parser, text/template, crypto/tls, os/exec, sync/atomic
- versioned paths: major-version packages such as math/rand/v2, each accepted as its own package or as an alias of math/rand

## In
- Every importable package on pkg.go.dev/std, top-level or nested, including recent additions (log/slog, slices, maps, iter, unique, testing/synctest).
- The full import path always counts.
- A bare leaf counts when exactly one standard-library package has it: http, json, slog, suffixarray, pprof, httptest, filepath, sha256, utf8. "http" counts as net/http.
- math/rand/v2 counts as its own answer, or as an alias of math/rand.

## Out
- Bare leaves shared by several packages are Out on their own: rand (math/rand, crypto/rand, math/rand/v2), template (text/template, html/template), scanner, parser, format, types, token, constant. The full path (go/parser, text/template) is accepted.
- Parent directories that are not packages, such as container, encoding/ (alone), or net/http/internal.
- internal/ and vendor/ packages (internal/abi, vendor/golang.org/x/...).
- golang.org/x/... modules (x/crypto, x/net, x/sync, x/tools) and all third-party packages (gin, cobra, gorm).
- Pseudo-packages and docs-only entries: builtin, C (cgo).
- Commands under cmd/ (go, vet, compile) and tools that merely use the library.
- Packages removed from earlier releases, and packages reachable only behind a GOEXPERIMENT flag and absent from pkg.go.dev/std.
- Functions, types or identifiers inside a package (http.Get, sync.Mutex, fmt.Println). The answer is the package.

## Examples
- off-by-one: fmt, os, strings, io, errors
- npe: net/http, sync, time, context, sort, bytes
- leak: encoding/json, bufio, regexp, path/filepath, text/template, database/sql
- race: sync/atomic, runtime/pprof, net/http/httptest, hash/maphash, iter, testing/synctest
- heisenbug: suffixarray, go/constant, container/ring, runtime/metrics, encoding/asn1, image/color/palette
