# Scope: Name a string similarity measure
id: string-similarity-measure · by: claude (draft: the owner may veto any line)

A named measure that scores how alike two strings are, as a distance or a similarity number, on any scale. It covers edit distances, alignment scores, token and n-gram overlap, character-prefix measures, compression distances and hybrids, from classics to obscure measures published in papers or used in real code. The measure counts by its own name, not by the call that computes it.

## Sub-kinds
- edit distances: Levenshtein, Damerau-Levenshtein (adds adjacent transposition), Hamming (equal-length strings), bag distance
- alignment scores: Needleman-Wunsch (global), Smith-Waterman (local), Gotoh (affine gap penalties)
- set and n-gram overlap: Jaccard index, Sorensen-Dice coefficient, Tversky index, overlap coefficient, Ochiai coefficient, q-gram distance
- character-prefix and sequence matching: Jaro, Jaro-Winkler, Ratcliff/Obershelp (gestalt pattern matching), Sift4
- vector and hybrid: cosine similarity over n-grams or TF-IDF, soft TF-IDF, Monge-Elkan
- phonetic-aware: Editex (letter-group edit costs)
- compression: normalized compression distance (NCD)
- bigram variants: Strike a Match (Simon White's bigram Dice)

## In
- Any named measure, including published variants that carry their own name (Damerau-Levenshtein, Tversky, Strike a Match).
- Measures from papers, textbooks or a real codebase's docs, even obscure ones (Sift4, bag distance), when the source gives them a name.
- Hybrid or tuned measures that have their own name (Monge-Elkan, soft TF-IDF).

## Out
- Calls and bindings of a measure, which count as the measure underneath: `difflib.SequenceMatcher` (Ratcliff/Obershelp), `fuzz.ratio`, `token_set_ratio`, PHP `levenshtein()`, `strcmp`, `std::string::compare`.
- Normalized or percent forms of a named measure: "Levenshtein ratio" and "percent Levenshtein similarity" are aliases of Levenshtein, not their own answers.
- Family names: "edit distance", "fuzzy matching", "string metric" and "string similarity" name a class, not one member, so they are not answers of their own. Owner to rule whether any maps to a member.
- Phonetic codes: Soundex, Metaphone, Double Metaphone, NYSIIS encode a word and compare by equality, so they are not measures. (Editex is in.)
- Search and matching algorithms that find a pattern in text (Bitap, Boyer-Moore, Aho-Corasick), and plain equality or hashing.
- MinHash and LSH: techniques that estimate Jaccard or index it, not measures.
- Thresholds, weights and constants a project tunes.

## Examples
- off-by-one: Levenshtein distance, Jaccard index, Hamming distance, cosine similarity, Jaro-Winkler
- npe: Damerau-Levenshtein, Needleman-Wunsch, Smith-Waterman, Sorensen-Dice coefficient, Monge-Elkan
- leak: Tversky index, q-gram distance, overlap coefficient, Ratcliff/Obershelp, Editex
- race: soft TF-IDF, Sift4, bag distance, Ochiai coefficient, Gotoh
- heisenbug: Strike a Match, normalized compression distance, Ukkonen-cutoff-free... *(see below)*
