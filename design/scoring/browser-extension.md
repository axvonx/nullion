# Scoring: browser-extension (Name a browser extension)

61 answers (Bit Flip and Works on my machine left out); 10 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 9 (15%) | 5 | 0 |
| npe | 28 (46%) | 13 | 0 |
| leak | 2 (3%) | 11 | 0 |
| race | 3 (5%) | 22 | 0 |
| heisenbug | 19 (31%) | 10 | 0 |

Same tier as today: 22/61 (36%).

## Off-by-one (9)

AdBlock 6.2 [1766c 644q 1f 0s 0p], Adblock Plus 5.6 [1604c 4q 0f 0s 0p], Grammarly 5.4 [10981c 10q 1f 0s 0p], uBlock Origin 5.3 [211008c 114q 7f 69990s 0p], LastPass 5.0 [1927c 111q 3f 0s 0p], 1Password 4.9 [6381c 42q 9f 0s 0p], Dark Reader 4.8 [0c 0q 1f 0s 0p], Bitwarden 4.4 [8567c 0q 11f 14388s 0p], AdGuard 4.4 [3493c 0q 1f 0s 0p]

## Null pointer exception (28)

Tampermonkey 4.4 [1904c 1785q 0f 0s 0p], Pocket 4.3 [1108c 2q 4f 0s 0p], HTTPS Everywhere 4.2 [965c 13q 1f 0s 0p], Honey 4.0* [5999c 0q 0f 0s 0p], Greasemonkey 4.0* [1110c 2915q 0f 0s 0p], Firebug 4.0* [0c 0q 1f 0s 0p], Dashlane 3.1 [919c 6q 1f 0s 0p], Disconnect 3.0 [218c 0q 0f 0s 0p], Privacy Badger 3.0* [17357c 0q 1f 3904s 0p], NoScript 3.0* [1031c 353q 0f 0s 0p], Ghostery 3.0* [987c 10q 0f 0s 0p], ColorZilla 3.0* [47c 0q 0f 0s 0p], Evernote Web Clipper 3.0* [0c 738q 4f 0s 0p], Momentum 3.0* [0c 0q 1f 0s 0p], Terms of Service; Didn't Read 3.0 [382c 0q 0f 0s 0p], PrintFriendly 2.9 [105c 0q 0f 0s 0p], TunnelBear 2.8 [1131c 0q 2f 0s 0p], Video DownloadHelper 2.8 [6483c 0q 0f 0s 0p], Vimium 2.8 [0c 21q 1f 0s 0p], Bypass Paywalls Clean 2.8 [12471c 0q 0f 0s 0p], Chrome Remote Desktop 2.8 [2275c 65q 3f 0s 0p], LanguageTool 2.7 [963c 82q 14f 0s 0p], Proton Pass 2.4 [1400c 0q 4f 0s 0p], Flashblock 2.3 [26c 1q 1f 0s 0p], Google Toolbar 2.3 [547c 21q 0f 0s 0p], Stylus 2.3 [460c 0q 0f 0s 0p], Stylish 2.3 [0c 0q 2f 0s 0p], IE Tab 2.0 [138c 10q 0f 0s 0p]

## Memory leak (2)

iMacros 1.9 [211c 1481q 0f 0s 0p], Trust Wallet 1.2 [2529c 31q 0f 0s 0p]

## Race condition (3)

Xmarks Sync 1.6 [113c 16q 0f 0s 0p], Social Blade 1.2 [4330c 0q 0f 0s 0p], Cooliris 1.1 [0c 17q 0f 0s 0p]

## Heisenbug (19)

Mailvelope 2.0 [88c 0q 0f 0s 0p], Language Reactor 1.9 [389c 0q 0f 0s 0p], AdNauseam 1.9 [866c 0q 0f 0s 0p], VidIQ 1.8 [487c 0q 0f 0s 0p], Tab Mix Plus 1.8 [79c 0q 1f 0s 0p], FireFTP 1.8 [42c 6q 0f 0s 0p], FoxyTunes 1.7 [15c 0q 0f 0s 0p], Decentraleyes 1.7 [373c 0q 0f 0s 0p], NewsGuard 1.7 [880c 0q 0f 0s 0p], Capital One Shopping 1.6 [328c 0q 0f 0s 0p], Wipr 1.6 [195c 0q 0f 0s 0p], Streamus 1.6 [23c 0q 0f 0s 0p], DownThemAll! 1.5 [631c 0q 0f 0s 0p], VisBug 1.4 [54c 0q 0f 0s 0p], Lightbeam 1.3 [0c 0q 0f 0s 0p], Pentadactyl 1.1 [97c 0q 1f 0s 0p], GNU LibreJS 1.1 [246c 0q 0f 0s 0p], Microsoft Editor 1.0* [241c 0q 0f 0s 0p], Project Naptha 0.9 [14c 0q 0f 0s 0p]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
