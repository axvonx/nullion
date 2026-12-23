# Rejected from the systemd-directive Inbox

Lines inbox-triage.py judged not answers (Sonnet). Move one back to the bank's Inbox to rescue it.

## 2026-12-01

- ExtensionImage (suggested: heisenbug) — Singular form is not a key; the real keys are ExtensionImages= and ExtensionImagePolicy=.
- MaxLevelStore (suggested: race) — journald.conf key, not a unit directive.
- RateLimitBurst (suggested: race) — Journald.conf key; the unit directive is LogRateLimitBurst, a substring match.
- RateLimitIntervalSec (suggested: race) — Journald.conf key; the unit directive is LogRateLimitIntervalSec, a substring match.

## 2026-12-07

- systemd-clonesetup (suggested: heisenbug) — Command/binary name listed in directives index, not a unit directive.
- systemd-clonesetup-generator (suggested: heisenbug) — Generator binary man page, not a unit directive.
- systemd.mstack (suggested: heisenbug) — Man page for mstack file format, not a unit directive.
- systemd.rr (suggested: heisenbug) — systemd.rr is a man page on DNS resource records, not a directive.

## 2026-12-18

- RootDirectoryFileDescriptor (suggested: heisenbug) — Likely transient D-Bus-only property (passes fd), not a unit-file key.

## 2026-12-23

- NetClass (suggested: heisenbug) — Removed cgroup-v1 key, no longer documented, not an alias of a current key
