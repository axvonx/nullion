# Breadth pilot: http-status-code (Name an HTTP status code)

Report only. 60 answers (the owner's picks left out). A general audience sees 54 of them (23 of the 23 head answers): Wikipedia 4, Hacker News 54.
Bank tier against evidence tier: same 35, one tier apart 5, two or more 20.

| tier | bank today | evidence tier | evidence tier, as of 2024-12 |
|---|---|---|---|
| Off-by-one | 9 | 1 | 1 |
| Null pointer exception | 14 | 3 | 3 |
| Memory leak | 0 | 3 | 3 |
| Race condition | 1 | 4 | 4 |
| Heisenbug | 36 | 49 | 49 |

## 1. Drift since 2024-12 (2; 0 more were rank shuffles)

- **103 Early Hints** (Heisenbug today): evidence tier Race condition -> Heisenbug (1 tier) — hn: 51 -> 12 (the source as a whole moved x0.86)
- **402 Payment Required** (Heisenbug today): evidence tier Heisenbug -> Race condition (1 tier) — hn: 40 -> 97 (the source as a whole moved x0.86)

## 2. Hacker News bursts: mentions at least tripled in the last 12 months (1)

- **402 Payment Required** (Heisenbug today): 40 in the two years to 2024-12, then 24, then 73 — queries ['402 payment required', 'payment required + http', 'http 402', 'status 402']

## 3. Banked deeper than its attention suggests, by 2+ tiers (1)

- **451 Unavailable For Legal Reasons**: banked Race condition, evidence tier Null pointer exception — wiki 2,906 · hn 27 · se 0 · stars 0 · papers 0 · kernel 0 · distros 0 · standing 76

## 4. Banked shallower than its attention suggests, by 2+ tiers (19)

- **302 Found**: banked Off-by-one (head: the decision model's call), evidence tier Heisenbug — wiki 0 · hn 12 · se 0 · stars 0 · papers 0 · kernel 0 · distros 0 · standing 46
- **401 Unauthorized**: banked Off-by-one (head: the decision model's call), evidence tier Heisenbug — wiki 0 · hn 14 · se 0 · stars 0 · papers 1 · kernel 0 · distros 0 · standing 47
- **408 Request Timeout**: banked Null pointer exception (head: the decision model's call), evidence tier Heisenbug — wiki 0 · hn 1 · se 0 · stars 0 · papers 0 · kernel 0 · distros 0 · standing 33
- **422 Unprocessable Content**: banked Null pointer exception (head: the decision model's call), evidence tier Heisenbug — wiki 0 · hn 3 · se 0 · stars 0 · papers 0 · kernel 0 · distros 0 · standing 39
- **201 Created**: banked Null pointer exception (head: the decision model's call), evidence tier Heisenbug — wiki 0 · hn 3 · se 0 · stars 0 · papers 0 · kernel 0 · distros 0 · standing 39
- **501 Not Implemented**: banked Null pointer exception (head: the decision model's call), evidence tier Heisenbug — wiki 0 · hn 4 · se 0 · stars 0 · papers 0 · kernel 0 · distros 0 · standing 40
- **409 Conflict**: banked Null pointer exception (head: the decision model's call), evidence tier Heisenbug — wiki 0 · hn 5 · se 0 · stars 0 · papers 1 · kernel 1 · distros 6 · standing 42
- **405 Method Not Allowed**: banked Null pointer exception (head: the decision model's call), evidence tier Heisenbug — wiki 0 · hn 8 · se 0 · stars 0 · papers 0 · kernel 0 · distros 0 · standing 44
- **204 No Content**: banked Null pointer exception (head: the decision model's call), evidence tier Heisenbug — wiki 0 · hn 8 · se 0 · stars 0 · papers 0 · kernel 0 · distros 0 · standing 44
- **202 Accepted**: banked Null pointer exception (head: the decision model's call), evidence tier Heisenbug — wiki 0 · hn 9 · se 0 · stars 0 · papers 0 · kernel 0 · distros 1 · standing 45
- **410 Gone**: banked Null pointer exception (head: the decision model's call), evidence tier Heisenbug — wiki 0 · hn 9 · se 0 · stars 0 · papers 0 · kernel 0 · distros 2 · standing 45
- **206 Partial Content**: banked Null pointer exception (head: the decision model's call), evidence tier Heisenbug — wiki 0 · hn 12 · se 0 · stars 0 · papers 4 · kernel 0 · distros 0 · standing 46
- **304 Not Modified**: banked Null pointer exception (head: the decision model's call), evidence tier Heisenbug — wiki 0 · hn 19 · se 0 · stars 0 · papers 13 · kernel 1 · distros 0 · standing 48
- **503 Service Unavailable**: banked Null pointer exception (head: the decision model's call), evidence tier Heisenbug — wiki 0 · hn 25 · se 0 · stars 0 · papers 0 · kernel 0 · distros 0 · standing 50
- **504 Gateway Timeout**: banked Null pointer exception (head: the decision model's call), evidence tier Heisenbug — wiki 0 · hn 25 · se 0 · stars 0 · papers 1 · kernel 0 · distros 0 · standing 50
- **429 Too Many Requests**: banked Off-by-one (head: the decision model's call), evidence tier Race condition — wiki 0 · hn 43 · se 0 · stars 0 · papers 1 · kernel 0 · distros 0 · standing 52
- **200 OK**: banked Off-by-one (head: the decision model's call), evidence tier Race condition — wiki 0 · hn 104 · se 0 · stars 0 · papers 11 · kernel 0 · distros 0 · standing 55
- **400 Bad Request**: banked Off-by-one (head: the decision model's call), evidence tier Memory leak — wiki 0 · hn 34 · se 658 · stars 0 · papers 1 · kernel 0 · distros 0 · standing 61
- **500 Internal Server Error**: banked Off-by-one (head: the decision model's call), evidence tier Memory leak — wiki 0 · hn 53 · se 1,051 · stars 0 · papers 3 · kernel 0 · distros 0 · standing 63

## 5. High on Wikipedia, absent from Hacker News (0): a wrong article?


## 6. Loud on Hacker News, no Wikipedia traffic (2): no article, or no link

- **425 Too Early** (Heisenbug today) — wiki 0 · hn 312 · se 0 · stars 0 · papers 10 · kernel 0 · distros 0 · standing 57
- **200 OK** (Off-by-one today) — wiki 0 · hn 104 · se 0 · stars 0 · papers 11 · kernel 0 · distros 0 · standing 55

## 7. Answers no query can find (0): text sources cannot see them

(none)

