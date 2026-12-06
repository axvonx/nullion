# Scope: Name a common password
id: common-password · by: claude (draft: the owner may veto any line)

A password string that appears on a breach-derived top-10,000 list of most-used passwords, such as SecLists' 10k-most-common, or the NordPass and SplashData annual rankings it overlaps with. The answer is the literal string, matched exactly as written after lowercasing and trimming whitespace. Rank sets the tier: 123456 and password are top-ranked, entries near rank 10,000 are deep cuts. The cutoff is fixed at top 10,000, so admin, 1234 and password123 count, but only because they appear on the list. Passwords outside the list, and descriptions of password patterns, do not count.

## Sub-kinds
- numeric sequences and runs: 123456, 12345678, 1234, 000000, 111111, 654321
- keyboard walks: qwerty, qwertyuiop, asdfgh, 1qaz2wsx, zxcvbnm
- dictionary words and the word "password": password, letmein, welcome, monkey, dragon, football, sunshine
- word plus digits: password123, abc123, admin123, welcome1
- names, phrases and sentiments: iloveyou, trustno1, hunter2, princess, superman
- default-style credentials that are on the list: admin, root, default, guest, test

## In
- Any string on the chosen breach-derived list (SecLists, NordPass, SplashData) within the top 10,000; rank sets the tier.
- admin, root and default only if they appear on the cutoff list; there is no separate device-default list.
- hunter2 and trustno1, provided they are on the list or explicitly whitelisted as Bit Flip entries.
- Matching is exact after lowercasing and trimming whitespace; digits and leetspeak are literal, so passw0rd is not password.

## Out
- Strings not on the top-10,000 list, even if weak or widely used elsewhere (a vendor default that is not on the list).
- Password types and terms: passphrase, PIN, passkey, one-time password, hash.
- Pattern categories described in words: pet name, birthday, keyboard walk, name plus year.
- Advice answers: use a password manager, long random password, enable 2FA.
- Near-variants not on the list: passw0rd, when only password is listed, counts only if passw0rd itself is listed.
- Username-only guesses and default-credential pairs (admin/admin): the answer is a single password string.

## Examples
- off-by-one: 123456, password, 12345678, qwerty, 123456789
- npe: 111111, abc123, 1234567, iloveyou, admin, letmein
- leak: welcome, monkey, dragon, password1, 1q2w3e4r, sunshine
- race: trustno1, football, princess, qazwsx, superman, master
- heisenbug: hunter2, 1qaz2wsx, zaq12wsx, passw0rd, q1w2e3r4
