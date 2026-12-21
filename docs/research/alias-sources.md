# Alias sources (GitHub #14, 2026-12-19/20)

Why DC333 never became an alias of the MicroVAX 78032, what was measured, and what changed. The rules themselves are in
`docs/answer-bank.md` ("Alias sources"); this file holds the evidence behind them.

## The finding

Before #14 the alias pass read no source. Haiku proposed other names from memory of a bare name list, and filters then
dropped many real ones. Counts over the approved bank's reports at commit `056b4879`:

| | Count | Note |
|---|---|---|
| Approved answers with no alias | 36,099 of 57,656 (63%) | 35,751 of them `(auto)` |
| Those with a linked English Wikipedia article | 7,810 | the rest have a project page, a man page, or nothing |
| Dropped as "contains another entry's name" | 909 | about 17 in 20 wrongly (sample of 40): "Basic Combined Programming Language" holds BASIC |
| Dropped as "a common English word" | 476 | 157 all-caps acronyms (TST, IDA) |
| Guard refusals | 895 | at least 113 cite rarity in their reason ("obscure", "rare", "niche") |

On 200 linked bare answers, 40 (20%) have a real other name in their own article's lead or Wikidata item. For 27 of
those 40, Haiku never proposed one. About 10% of links point at a section, a parent article or the wrong article (one
bank bug: SIBO, Psion's operating system, links to the medical article "Small intestinal bacterial overgrowth").

## Sources tried

- **The lead's bold names** (first paragraph of the answer's own article): the best source; DC333 is there.
- **Wikidata English aliases:** good, a few junk entries (domains, legal names).
- **Incoming redirects:** many, and noisy. Redirect categories remove misspellings, plurals, sections and subtopics,
  but untagged redirects still include parts, sibling products and subtopics ("Layer 2.5" to MPLS, "Sogou Explorer" to
  Sogou). The guard is told that a redirect alone is weak evidence.
- **Not used yet:** the local Wikipedia index (corpora absent in 2026-12). The API throttles this client hard (429 with
  a ~50 s Retry-After every few dozen calls): about 20 minutes per 100 answers.

## Measurements

All dry runs (no bank write, so the after-write matcher check is not counted). Labels written before each run; they are
Claude's, not the owner's. "Required" = a source-backed alias the pass must apply; "wrong" = applied aliases judged
wrong by hand.

| Sample | Answers | Required | Wrong among applied |
|---|---|---|---|
| 1, linked, first build | 100 | 12/12 | 6/97 = 6.2% |
| 2, linked, fresh, after the redirect and outside-meaning rules | 100 | 4/5 | 4/74 = 5.4% |
| 3, no article, fresh | 100 | 2/3 | 4/21 = 19% (old rules on the same 100: 0/12) |
| 4, no article, fresh, after "rare is not unconfirmed" | 100 | 0/2 (both blocked by bank duplicates) | 0–1/12 |
| 2 again, same rules as 4 (regression check, not a fresh measure) | 100 | 5/5 | 4/78 = 5.1% |

Labels for samples 3 and 4 come from memory (no source to check against), so they are weaker than samples 1 and 2.

The kinds of error left, from samples 2 and 4: a short form of a company name for a site (Info for Info.com), a redirect
to a related thing (Corsiva, "First dot com", "Sogou Explorer"), an informal short form ("11a"). The after-write matcher
check would drop Corsiva (it takes a word of Monotype Corsiva).

Sample 3 showed the rarity rule loosening the guard on names it could not confirm: e-INR for the digital rupee, an
invented expansion for mdsf, S2Container (a component of Seasar2) and America Online (the company behind .aol). The old
guard refused the first three in its own run. The guard now says rare is not unconfirmed.

## Duplicates found along the way

Two required aliases in sample 4 were blocked because the bank holds the same thing twice: "Boost Software License" and
"Boost Software License 1.0" (software-license), "802.11a" and "IEEE 802.11a" (ieee-802-standard).

## The backfill and the redirect decision (2026-12-21)

`alias-pass.py --rejudge` over 220 approved categories (payment-system left for later) wrote 11,121 aliases to 6,297
`(auto)` entries. About half (5,840) were found only as a redirect.

Hand check of 120 written aliases (Claude's labels): redirect-only ones about 8% clearly wrong (5 of 65), others
about 4% (2 of 55). A rule making redirect-only names proposals was built and dropped: it would have removed about 11
right aliases (SEQUEL, X.208, AT bus) for each wrong one, and a wrong alias mostly gives generous credit, while the
after-write matcher check stops one from taking another answer's words (owner, 2026-12-21: keep them). The wrong kinds
(the company, the family, a sibling, a related term) are GitHub #15.
