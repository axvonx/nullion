# Name a string similarity measure
id: string-similarity-measure · domain: data-graphics-algorithms · status: approved
> Any named measure of similarity or distance between two strings, including alignment scores.

## Off-by-one
- Levenshtein distance | Levenshtein | Levenshtein edit distance | Levenshtein detailed distance | Wagner–Fischer algorithm | adist (auto)

## Works on my machine

## Null pointer exception
- Hamming distance | Hamming (auto)
- cosine similarity | cosine | cosine distance | TF-IDF cosine similarity (auto)
- Jaro-Winkler | Jaro–Winkler distance | Jaro-Winkler distance | Jaro–Winkler similarity (auto)
- Jaccard index | Jaccard | Jaccard similarity | Jaccard coefficient | Tanimoto coefficient (auto)
- Damerau-Levenshtein distance | Damerau–Levenshtein distance | DamerauLevenshtein (auto)
- Jaro | Jaro distance | Jaro similarity (auto)
- LCSseq | Longest common subsequence | LCS (auto)
- Sorensen-Dice coefficient | Dice-Sørensen coefficient | Dice coefficient | Sorensen-Dice | Sørensen-Dice | Dice's coefficient | Sørensen–Dice coefficient (auto)
- Editex (auto)
- Jaccard distance (auto)

## Memory leak
- Longest common subsequence distance (auto)
- TF–IDF distance | TFIDF distance metric [ 6 ] (auto)

## Race condition
- Needleman-Wunsch | Needleman–Wunsch algorithm (auto)
- Smith-Waterman | Smith–Waterman algorithm (auto)
- Manhattan distance | Block distance or L1 distance or City block distance | Block distance (auto)
- Fuzzy score (auto)

## Heisenbug
- Lee distance (auto)
- Gotoh's affine-gap alignment (auto)
- Braun-Blanquet coefficient (auto)
- Ruzicka similarity (auto)
- normalized information distance (auto)
- Sokal-Sneath coefficient (auto)
- mismatch kernel (auto)
- local alignment kernel (auto)
- Lowrance-Wagner distance (auto)
- compression-based dissimilarity measure | CDM (auto)
- Lempel-Ziv Jaccard distance | LZJD (auto)
- Kondrak n-gram similarity (auto)
- Shapira-Storer edit distance with moves (auto)
- Waterman-Eggert (auto)
- profile kernel (auto)
- Chapman mean length (auto)
- Chapman length deviation (auto)
- Mongeau-Sankoff distance (auto)
- weighted degree kernel (auto)
- Russell-Rao coefficient (auto)
- Sokal-Michener coefficient (auto)
- Hamann coefficient (auto)
- Forbes coefficient (auto)
- Waterman-Smith-Beyer (auto)
- Tversky index (auto)
- Monge-Elkan (auto)
- indel distance | Indel (auto)
- overlap coefficient | Szymkiewicz-Simpson coefficient (auto)
- q-gram distance (auto)
- longest common substring (auto)
- optimal string alignment distance | OSA | OSA distance (auto)
- Gotoh's algorithm | Gotoh (auto)
- soft TF-IDF (auto)
- Sift4 (auto)
- bag distance (auto)
- Ochiai coefficient | Ochiai-Barkman coefficient | Otsuka-Ochiai coefficient (auto)
- Kulczynski coefficient (auto)
- Bray-Curtis dissimilarity | Bray-Curtis distance (auto)
- soft cosine measure (auto)
- strcmp95 (auto)
- spectrum kernel (auto)
- string subsequence kernel (auto)
- greedy string tiling (auto)
- simple matching coefficient | SMC (auto)
- Ratcliff/Obershelp | Gestalt pattern matching (auto)
- Strike a Match (auto)
- Trigram similarity (auto)
- Most frequent k characters (auto)

## Bit Flip
- normalized compression distance | NCD
  note: Cilibrasi and Vitanyi's 2005 'Clustering by Compression' used off-the-shelf compressors with NCD to rebuild a mammal phylogeny from mitochondrial DNA without domain knowledge, and a viral 2023 ACL Findings paper claimed gzip plus NCD with nearest neighbours rivalled BERT at text classification before critics showed its accuracy was inflated by how it scored k-NN ties.

## Inbox
- BLAST (suggested: race)
- Van der Loo (suggested: heisenbug)
- Edit distance (suggested: off-by-one)
- Information distance (suggested: race)
- Normalized Google distance (suggested: heisenbug)
- PAM matrix | Point accepted mutation (suggested: leak)
- String kernel (suggested: race)
- String metric (suggested: npe)
