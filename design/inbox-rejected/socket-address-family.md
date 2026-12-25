# Rejected from the socket-address-family Inbox

Lines inbox-triage.py judged not answers (Sonnet, then Opus on what Sonnet was unsure of). Move one back to the bank's Inbox to rescue it.

## 2026-12-25

- AF_RESERVED_36 (suggested: race) — the precision check: Placeholder reserved slot in socket.h, not a named family kind.
- AF_UTUN (suggested: race) — the precision check: utun is an Apple kernel control interface (PF_SYSTEM/SYSPROTO_CONTROL), not an AF_ socket family; AF_UTUN is not defined in headers.
