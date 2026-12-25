# Rejected from the stream-cipher Inbox

Lines inbox-triage.py judged not answers (Sonnet). Move one back to the bank's Inbox to rescue it.

## 2026-12-07

- A12 Authentication (suggested: heisenbug) — Authentication protocol for CDMA, not a stream cipher.

## 2026-12-18

- self-shrinking generator | self-shrinking (suggested: race) — Keystream generator construction, classed as a PRNG; scope excludes bare generators.
- SAVILLE (suggested: heisenbug) — Classified Type 1 algorithm; Wikipedia files it under block ciphers, not stream.

## 2026-12-22

- Rockex (suggested: heisenbug) — One-time tape machine; keystream is the tape, not generated from a key.
- SIGTOT (suggested: heisenbug) — One-time tape system; scope requires a keystream generated from a key.
- Siemens T43 (suggested: heisenbug) — One-time tape teleprinter; no keystream generator, so outside the scope definition.

## 2026-12-23

- Atom (suggested: race) — Atom is a programming language, not a cipher.

## 2026-12-25

- BEAN (suggested: heisenbug) — the precision check: No source; I can't confirm a stream cipher named BEAN exists. Unsure, so reject.
- Dasta (suggested: heisenbug) — the precision check: I know of no stream cipher called Dasta; the only evidence is an unrelated Wikipedia page, so I can't confirm it exists.
- Fasta (suggested: heisenbug) — the precision check: Fasta is a bioinformatics sequence format; not a stream cipher. (FASTA is not a cipher; the cipher FASTA is unknown.)
- Hagelin C-36 (suggested: heisenbug) — the precision check: The C-36 is a rotor-based pin-and-lug machine that substitutes letters (Beaufort-style) and is not a keystream XOR like the Lorenz. The M-209 is listed as an example, but the C-36 is its predecessor in the same family. Scope allows the M-209 as an example, so this is a close call. Reject as unsure and no source.
- Hagelin C-38 (suggested: heisenbug) — the precision check: C-38 is a rotor/pin-wheel cipher machine predecessor of M-209 that does Beaufort-style substitution; Hagelin M-209 is in the scope but C-38 is the same family with no clear keystream XOR evidence, and it is an alias-ish variant.
- Hagelin C-52 (suggested: heisenbug) — the precision check: The C-52/CX-52 is a Hagelin rotor-style cipher machine that substitutes letters, not a keystream XOR, so it is out of scope; the stream-cipher scope spec only covers machines like the M-209 where a keystream is combined with the text.
- Hagelin CD-57 (suggested: heisenbug) — the precision check: A pin-and-lug cipher machine of the M-209 family, with no source. It is a variant of the same design family and I'm unsure it qualifies, so reject.
- Masta (suggested: heisenbug) — the precision check: I know of no stream cipher called Masta; the only evidence is an unrelated Wikipedia page, so I can't confirm it exists.
- Pasta (suggested: heisenbug) — the precision check: PASTA is a HE-friendly symmetric cipher built on a block-cipher-like permutation over a prime field, not a classic bit/byte stream cipher. Wikipedia's Pasta article is about food. Reject.
- WG-7 (suggested: heisenbug) — the precision check: No source line or article backs it; from memory only. The Welch-Gong (WG) family is real (WG-7 is a stream cipher proposed for the eSTREAM-era lightweight designs, WG-8 and WG-16 are variants), but WG-7 and WG-8 are separate version variants of one family, and I am not sure enough that WG-7 is a distinct named cipher rather than a variant name. Say false when unsure.
