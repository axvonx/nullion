# Scope: Name a string matching algorithm
id: string-matching-algorithm · by: claude (draft: the owner may veto any line)

A named method for finding where one or more patterns occur in a text, or whether they occur at all. This covers the classical single-pattern searches, multi-pattern automata and hashing methods, bit-parallel and approximate searches, and searches over a precomputed index of the text. It counts the method itself, the way experts name it in a paper, textbook or source tree. It does not count a library call that uses a method, or a general tool built on one.

## Sub-kinds
- single-pattern: Boyer-Moore, Knuth-Morris-Pratt, Horspool, Quick Search (Sunday), Galil-Seiferas, Two-way (Crochemore-Perrin)
- multi-pattern: Aho-Corasick, Commentz-Walter, Wu-Manber (exact form)
- hashing: Rabin-Karp, Karp-Rabin fingerprint search
- bit-parallel: Shift-And, Shift-Or, Bitap (Baeza-Yates-Gonnet), Myers' bit-vector algorithm
- approximate: Landau-Vishkin k-differences, Wu-Manber k-errors (agrep), Bitap with errors
- index-based: Manber-Myers suffix array search, Ukkonen and McCreight suffix tree search, Burrows-Wheeler search, FM-index
- prefix-function: Z-algorithm (Gusfield), the failure function as used in Knuth-Morris-Pratt

## In
- Named methods from any era or field: textbook algorithms, papers, and the names used in real source trees (glibc, FreeBSD, Lucene, Python and Rust standard libraries).
- Variants and combinations with their own name, such as Horspool or Quick Search as simplifications of Boyer-Moore, and Wu-Manber's k-errors form as its own approximate method.
- Myers' bit-vector algorithm when it is named for approximate pattern search.
- Brute Force algorithm (align 2026-12-09: Named in Charras-Lecroq's handbook beside Not So Naive; fair answer)

## Out
- Library and language calls: strstr, memmem, memchr, std::string::find, indexOf, String.contains, grep's flags.
- Regular-expression matching and its engines: Thompson's NFA, Glushkov, backtracking matchers, PCRE, RE2.
- Distance and alignment methods, which score similarity rather than find occurrences: Levenshtein, Damerau-Levenshtein, Needleman-Wunsch, Smith-Waterman, BLAST, Hirschberg.
- Phonetic and similarity keys: Soundex, Metaphone, Jaro-Winkler.
- Tools built on a method: grep, agrep, ripgrep, fzf, Lucene. Their underlying method counts only under its own name.
- Data structures named alone: trie, suffix tree, suffix array. The search or construction method named after them counts instead.
- Generic descriptions with no proper name: "naive search", "brute force", "substring search", "pattern matching".
- Per-instance or config names, such as one project's `find_in_buffer` function.

## Examples
- off-by-one: Boyer-Moore, Knuth-Morris-Pratt, Rabin-Karp
- npe: Aho-Corasick, Horspool, Shift-And, Z-algorithm
- leak: Bitap, Wu-Manber, Quick Search, Galil-Seiferas
- race: Commentz-Walter, Landau-Vishkin, Burrows-Wheeler, Manber-Myers
- heisenbug: Apostolico-Giancarlo, Crochemore-Perrin, FM-index, Ukkonen

## Rulings
- 2026-12-09 · Brute Force algorithm is in · by: align (two Sonnet calls agreed) · owner may veto
