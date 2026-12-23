# Rejected from the string-similarity-measure Inbox

Lines inbox-triage.py judged not answers (Sonnet). Move one back to the bank's Inbox to rescue it.

## 2026-12-07

- Edit distance | Edit Distances (suggested: off-by-one) — Family name, not a single measure per scope.
- ObjectSimilarityScore (suggested: heisenbug) — A generic Apache Commons interface or class, not a string similarity measure.

## 2026-12-07

- Edit distance (suggested: npe) — Family name, not a single measure, per scope.
- seq_amatch (suggested: heisenbug) — stringdist function for matching integer sequences, a call not a measure.
- seq_dist (suggested: heisenbug) — stringdist function call, not a named measure.
- seq_distmatrix (suggested: heisenbug) — stringdist function call, not a named measure.
- stringdist (suggested: race) — R package/function name, a call not a measure.

## 2026-12-07

- BLAST (suggested: race) — BLAST is a sequence search tool, not a string similarity measure.
- Edit distance (suggested: off-by-one) — Family name: edit distance is a class, not a single measure.
- Normalized Google distance (suggested: heisenbug) — Semantic similarity over search-result counts, not a string similarity measure.
- PAM matrix | Point accepted mutation (suggested: leak) — Substitution matrix for protein alignment, a scoring parameter, not a measure.
- String metric (suggested: npe) — Family name: string metric is a class, not a member.

## 2026-12-18

- String kernel (suggested: race) — Family of kernels (spectrum, subsequence), not one named measure

## 2026-12-23

- Breakpoint distance (suggested: heisenbug) — Genome rearrangement distance on gene orders, not a string measure
- Cayley distance (suggested: heisenbug) — Distance on permutations, not a string measure
- Fisher kernel (suggested: race) — General kernel method, not a named string measure
- Reversal distance (suggested: race) — Permutation sorting distance, not a string measure
- Swap distance (suggested: race) — Permutation swap count, not a named string measure
- FuzzyWuzzy partial string ratio | _fuzzywuzzy_partial_string (suggested: race) — A FuzzyWuzzy call; the scope counts such calls as the measure underneath.
- FuzzyWuzzy token set ratio | _fuzzywuzzy_token_set (suggested: race) — token_set_ratio is named as an out-of-scope call.
- FuzzyWuzzy token sort ratio | _fuzzywuzzy_token_sort (suggested: leak) — A FuzzyWuzzy call, not a measure of its own.
- Ident (suggested: heisenbug) — Ident is plain identity or equality, which the scope excludes.
- MinHash (suggested: race) — MinHash is excluded: an estimation technique, not a measure
- _phonetic_distance (suggested: race) — Generic wrapper over phonetic codes, not a named measure
- _phonetic_edit_distance (suggested: race) — Descriptive wrapper name, not a distinct named measure
