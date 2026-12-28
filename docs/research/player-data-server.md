# Player data: a small server, the crowd on the end card, and beta

Researched 2026-12-28. Proposal for the owner, nothing built or decided. The page with live drafts and the questions is
`.lavish/player-data/index.html` (local). It extends "Hosting" in `docs/decisions.md` and "Player data" in `ROADMAP.md`.

**Checked** = read on the provider's own page or in krillion's code on that date. **Inferred** = arithmetic or reasoning from it.

## What krillion shows (checked: one anonymous run of #166, and its bundle)

- `POST /api/today/complete` returns `betterThan` and `dist`. The chart smooths `dist` with weights .06 .24 .40 .24 .06, draws a
  curve over 0–700, fills the part you beat, and marks your score. Under it: "better than 21% of today's players".
- Each answer says "99,275 other players chose this" (`GET /api/answer-popularity`, about 1.4 MB, 73 to 24,329 answers a prompt).
- `/api/reveal`, open in November, returned 404 on this date.

## Free plans (limits checked; players a day inferred, no load test)

One finished day = 1 submit whose reply carries the crowd + 1 later look.

| Plan | Limits | Players a day |
|---|---|---|
| Cloudflare Workers + D1 | 100k requests/day; D1 100k rows written/day, 5M read; 10 ms CPU per request | ~45,000 (2 requests, 2 written rows each: the run and its index) |
| Vercel Hobby + Upstash | 1M invocations/month, 1M CDN requests/month; 500k commands/month | ~16,000 if a whole game is one command (unchecked); ~1,800 at 9 commands |
| Vercel Hobby + Neon | 100 compute hours/month = 400 h at 0.25 CU; sleeps only after 5 idle minutes | off after ~17 days of steady play |
| Supabase | 500 MB, 5 GB egress; pauses after a week idle | not worked out |

- Over the limit: Workers return Error 1027 until 00:00 UTC. Vercel can pause a Hobby team, which "doesn't resume on its own".
- Paid: Workers $5/month (10M requests, 50M D1 rows written). Vercel Pro $20/month.
- Vercel Hobby is for "personal or non-commercial use" only (its terms).
- `api.nullion.io` on a Worker needs the zone on Cloudflare; DNS is at Porkbun. A `workers.dev` address needs nothing.

## Shape that fits the free plan (inferred)

- Send one run as one row, body as `text/plain` so the browser makes no preflight request (which would count as a request).
- A cron job folds new rows into one stored result per puzzle. Never upsert a counter per answer: that is 9 writes a player.
- Delete raw runs once a puzzle is final: at about 0.5 KB each, 45,000 a day fill a free 500 MB database in about 22 days.
- Key by puzzle number. Local midnight keeps a puzzle open for 50 hours, so the crowd is "so far" until then.
- The bank ships with the game, so submissions can be faked. Check that answers, tiers and frames agree and rate-limit by
  address. Enough for a crowd picture, not for a leaderboard.
- Counts never change a tier that day. They are evidence for later tiering.

## Drawing it

- The end card is already vertical, so the crowd goes on its layers. Drafts: A cursors standing on each layer; B rooms as
  wide as the share who got there; C a core; D core-memory rings.
- Under 100 players, show counts, not percentages.
- The ten layer colours fail as a chart palette (Application and Runtime differ by ΔE 12, 15 is the floor): always carry the
  layer by position and name too.
