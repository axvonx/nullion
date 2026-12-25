# Rejected from the cache-replacement-policy Inbox

Lines inbox-triage.py judged not answers (Sonnet). Move one back to the bank's Inbox to rescue it.

## 2026-12-07

- Bélády's MIN | Belady (suggested: leak) — Belady's MIN is an offline oracle, ruled out by scope.
- BeladySize (suggested: heisenbug) — Size-aware Belady variant is an offline oracle, ruled out like Belady.
- OPT (suggested: leak) — OPT is Belady's offline optimal oracle, ruled out by scope.

## 2026-12-07

- Bélády's algorithm | Bélády's (suggested: race) — Belady's MIN/OPT is an offline oracle, ruled out by scope.
- Clairvoyant (suggested: race) — Clairvoyant is Belady's offline oracle, out of scope.
- Clairvoyant algorithm | the clairvoyant algorithm (suggested: race) — Clairvoyant algorithm is Belady's offline oracle, out of scope.

## 2026-12-18

- SizeProbabilistic (suggested: heisenbug) — libCacheSim admission filter (size-based probabilistic admit), not a named eviction policy

## 2026-12-23

- Ada-KV (suggested: race) — Ada-KV allocates KV budget across heads; it is not an eviction rule itself
- Page Fault Frequency (suggested: race) — Page Fault Frequency sets frame allocation, not which page is evicted
- PyramidKV (suggested: heisenbug) — PyramidKV mainly allocates KV budget per layer; it is compression, not replacement

## 2026-12-25

- TOVA (suggested: heisenbug) — the precision check: TOVA (Token Omission Via Attention) is a KV-cache eviction method for LLM attention, not a classic cache replacement policy in this scope; the Wikipedia hit is an unrelated namesake and no source line backs it, so unsure it belongs.
