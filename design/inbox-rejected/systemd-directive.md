# Rejected from the systemd-directive Inbox

Lines inbox-triage.py judged not answers (Sonnet). Move one back to the bank's Inbox to rescue it.

## 2026-12-01

- ExtensionImage (suggested: heisenbug) — Singular form is not a key; the real keys are ExtensionImages= and ExtensionImagePolicy=.
- MaxLevelStore (suggested: race) — journald.conf key, not a unit directive.
- RateLimitBurst (suggested: race) — Journald.conf key; the unit directive is LogRateLimitBurst, a substring match.
- RateLimitIntervalSec (suggested: race) — Journald.conf key; the unit directive is LogRateLimitIntervalSec, a substring match.
