# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: font, typeface.

## typeface

2729 candidates; 2611 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| System ⚠ counts said npe | 1 | 59 | 154 | 0.87 | heisenbug | judge (override) | heisenbug | — |
| Network ⚠ counts said npe | 0 | 65 | 149 | 0.80 | heisenbug | judge (override) | heisenbug | — |
| Content ⚠ counts said npe | 0 | 26 | 122 | 0.78 | heisenbug | judge (override) | heisenbug | — |
| Train ⚠ counts said npe | 0 | 13 | 215 | 0.72 | heisenbug | judge (override) | heisenbug | — |
| Manuale | 3 | 1 | 54 | 0.55 | leak | counts | race | — |
| Impact | 0 | 7 | 22 | 0.50 | leak | counts | leak | — |
| Prompt | 0 | 3 | 25 | 0.43 | leak | counts | race | — |
| Input | 0 | 1 | 70 | 0.42 | leak | counts | race | — |
| Assistant | 0 | 2 | 19 | 0.37 | leak | counts | leak | — |
| Share ⚠ counts said leak | 0 | 2 | 18 | 0.37 | heisenbug | judge (override) | heisenbug | — |
| SEMI | 0 | 4 | 6 | 0.35 | heisenbug | judge | heisenbug | — |
| Play | 0 | 1 | 27 | 0.35 | leak | counts | leak | — |
| Inspiration ⚠ counts said leak | 0 | 1 | 21 | 0.33 | heisenbug | judge (override) | heisenbug | — |
| Eras | 0 | 2 | 8 | 0.31 | heisenbug | judge | heisenbug | — |
| Spectral | 0 | 5 | 2 | 0.31 | race | judge | race | — |
| Train One | 0 | 0 | 38 | 0.29 | race | counts | heisenbug | — |
| Strong | 0 | 0 | 35 | 0.29 | race | counts | heisenbug | — |
| M+ | 1 | 1 | 4 | 0.28 | race | judge | race | — |
| Signal | 0 | 1 | 11 | 0.28 | race | counts | heisenbug | — |
| Cause | 0 | 0 | 29 | 0.27 | race | counts | heisenbug | — |
| Syntax | 2 | 0 | 6 | 0.27 | heisenbug | judge | heisenbug | — |
| Basic | 0 | 1 | 9 | 0.27 | heisenbug | judge | heisenbug | — |
| Average | 0 | 0 | 21 | 0.25 | race | counts | heisenbug | — |
| Metal | 0 | 2 | 3 | 0.24 | heisenbug | judge | heisenbug | — |
| Unlock | 0 | 2 | 3 | 0.24 | heisenbug | judge | heisenbug | — |
| Fixed | 0 | 0 | 18 | 0.24 | race | counts | heisenbug | — |
| Matrix | 0 | 1 | 5 | 0.23 | heisenbug | judge | heisenbug | — |
| Khmer | 0 | 2 | 2 | 0.22 | heisenbug | judge | heisenbug | — |
| Ultra | 0 | 2 | 2 | 0.22 | leak | judge | leak | — |
| Inter | 0 | 1 | 4 | 0.21 | npe | judge | npe | — |
| Lora | 0 | 1 | 4 | 0.21 | leak | judge | leak | — |
| Notable | 0 | 0 | 12 | 0.20 | heisenbug | counts | heisenbug | — |
| Quando | 6 | 0 | 0 | 0.20 | heisenbug | judge | heisenbug | — |
| Voces | 27 | 0 | 0 | 0.20 | heisenbug | counts | heisenbug | — |
| Tempo | 9 | 0 | 0 | 0.20 | heisenbug | judge | heisenbug | — |
| Domine | 0 | 0 | 10 | 0.19 | heisenbug | counts | race | — |
| SUIT | 0 | 0 | 10 | 0.19 | heisenbug | counts | heisenbug | — |
| SUITE | 0 | 0 | 10 | 0.19 | heisenbug | counts | heisenbug | — |
| Century | 0 | 0 | 10 | 0.19 | heisenbug | counts | race | — |
| Imprint | 0 | 2 | 1 | 0.19 | heisenbug | judge | heisenbug | — |
| OCR-A | 0 | 0 | 8 | 0.18 | leak | judge | leak | — |
| Comforter | 0 | 1 | 2 | 0.17 | heisenbug | judge | heisenbug | — |
| Arial | 0 | 1 | 2 | 0.17 | off-by-one | judge | off-by-one | — |
| City | 0 | 1 | 2 | 0.17 | heisenbug | judge | heisenbug | — |
| Hack | 2 | 0 | 1 | 0.17 | npe | judge | npe | — |
| Noto | 2 | 0 | 1 | 0.17 | leak | judge | leak | — |
| Engagement | 0 | 0 | 7 | 0.17 | heisenbug | judge | heisenbug | — |
| Satisfy | 0 | 0 | 7 | 0.17 | leak | judge | leak | — |
| Industria | 1 | 1 | 0 | 0.16 | heisenbug | judge | heisenbug | — |
| Transport | 0 | 0 | 6 | 0.16 | heisenbug | judge | heisenbug | — |
| Freeman | 0 | 1 | 1 | 0.14 | heisenbug | judge | heisenbug | — |
| Snippet | 0 | 1 | 1 | 0.14 | heisenbug | judge | heisenbug | — |
| Stencil | 0 | 1 | 1 | 0.14 | heisenbug | judge | heisenbug | — |
| Terminal | 0 | 1 | 1 | 0.14 | heisenbug | judge | heisenbug | — |
| Sans forgetica | 0 | 2 | 0 | 0.13 | heisenbug | judge | heisenbug | — |
| Asset | 0 | 0 | 4 | 0.13 | heisenbug | judge | heisenbug | — |
| Convergence | 0 | 0 | 4 | 0.13 | heisenbug | judge | heisenbug | — |
| Lexicon | 0 | 0 | 4 | 0.13 | heisenbug | judge | heisenbug | — |
| Forte | 2 | 0 | 0 | 0.11 | leak | judge | leak | — |
| Federant | 0 | 0 | 2 | 0.09 | heisenbug | judge | heisenbug | — |
| Monoton | 0 | 0 | 2 | 0.09 | leak | judge | leak | — |
| Teachers | 0 | 0 | 2 | 0.09 | heisenbug | judge | heisenbug | — |
| Droid | 0 | 0 | 2 | 0.09 | race | judge | race | — |
| Helvetica | 0 | 0 | 2 | 0.09 | off-by-one | judge | off-by-one | — |
| Stone | 0 | 0 | 2 | 0.09 | heisenbug | judge | heisenbug | — |
| Alexa | 0 | 0 | 2 | 0.09 | heisenbug | judge | heisenbug | — |
| Mistral | 0 | 0 | 2 | 0.09 | heisenbug | judge | heisenbug | — |
| Go | 0 | 0 | 2 | 0.09 | heisenbug | judge | heisenbug | — |
| Festive | 0 | 1 | 0 | 0.08 | heisenbug | judge | heisenbug | — |
| Italiana | 0 | 1 | 0 | 0.08 | heisenbug | judge | heisenbug | — |
| Uchen | 0 | 1 | 0 | 0.08 | heisenbug | judge | heisenbug | — |
| Computer Modern | 0 | 1 | 0 | 0.08 | npe | judge | npe | — |
| Sacramento | 0 | 1 | 0 | 0.08 | leak | judge | leak | — |
| Hershey | 0 | 1 | 0 | 0.08 | heisenbug | judge | heisenbug | — |
| Balloon | 0 | 1 | 0 | 0.08 | heisenbug | judge | heisenbug | — |
| Faster One | 1 | 0 | 0 | 0.07 | heisenbug | judge | heisenbug | — |
| Liter | 1 | 0 | 0 | 0.07 | heisenbug | judge | heisenbug | — |
| Noto Sans | 1 | 0 | 0 | 0.07 | npe | judge | npe | — |
| Noto Sans JP | 1 | 0 | 0 | 0.07 | leak | judge | leak | — |
| Sono | 1 | 0 | 0 | 0.07 | heisenbug | judge | heisenbug | — |
| DejaVu Sans | 1 | 0 | 0 | 0.07 | npe | judge | npe | — |
| DejaVu Sans Mono | 1 | 0 | 0 | 0.07 | npe | judge | npe | — |
| Sudo | 1 | 0 | 0 | 0.07 | heisenbug | judge | heisenbug | — |
| Noto CJK | 1 | 0 | 0 | 0.07 | race | judge | race | — |
| Filosofia | 1 | 0 | 0 | 0.07 | heisenbug | judge | heisenbug | — |
| Unica | 1 | 0 | 0 | 0.07 | heisenbug | judge | heisenbug | — |
| Actor | 0 | 0 | 1 | 0.06 | heisenbug | judge | heisenbug | — |
| Alike | 0 | 0 | 1 | 0.06 | heisenbug | judge | heisenbug | — |
| Angkor | 0 | 0 | 1 | 0.06 | heisenbug | judge | heisenbug | — |
| Anybody | 0 | 0 | 1 | 0.06 | heisenbug | judge | heisenbug | — |
| Battambang | 0 | 0 | 1 | 0.06 | heisenbug | judge | heisenbug | — |
| Bayon | 0 | 0 | 1 | 0.06 | heisenbug | judge | heisenbug | — |
| Bokor | 0 | 0 | 1 | 0.06 | heisenbug | judge | heisenbug | — |
| Chenla | 0 | 0 | 1 | 0.06 | heisenbug | judge | heisenbug | — |
| Dangrek | 0 | 0 | 1 | 0.06 | heisenbug | judge | heisenbug | — |
| Freehand | 0 | 0 | 1 | 0.06 | heisenbug | judge | heisenbug | — |
| Geo | 0 | 0 | 1 | 0.06 | heisenbug | judge | heisenbug | — |
| Moul | 0 | 0 | 1 | 0.06 | heisenbug | judge | heisenbug | — |
| Rationale | 0 | 0 | 1 | 0.06 | heisenbug | judge | heisenbug | — |
| Redaction | 0 | 0 | 1 | 0.06 | heisenbug | judge | heisenbug | — |
| Siemreap | 0 | 0 | 1 | 0.06 | heisenbug | judge | heisenbug | — |
| Stick | 0 | 0 | 1 | 0.06 | heisenbug | judge | heisenbug | — |
| Stoke | 0 | 0 | 1 | 0.06 | heisenbug | judge | heisenbug | — |
| Stylish | 0 | 0 | 1 | 0.06 | heisenbug | judge | heisenbug | — |
| Ubuntu | 0 | 0 | 1 | 0.06 | off-by-one | judge | off-by-one | — |
| Whisper | 0 | 0 | 1 | 0.06 | heisenbug | judge | heisenbug | — |
| Chapbook | 0 | 0 | 1 | 0.06 | heisenbug | judge | heisenbug | — |
| Charter | 0 | 0 | 1 | 0.06 | leak | judge | leak | — |
| Comic Sans | 0 | 0 | 1 | 0.06 | leak | judge | leak | — |
| Liberation | 0 | 0 | 1 | 0.06 | leak | judge | leak | — |
| Medio | 0 | 0 | 1 | 0.06 | heisenbug | judge | heisenbug | — |
| New York | 0 | 0 | 1 | 0.06 | leak | judge | leak | — |
| Tenderness | 0 | 0 | 1 | 0.06 | heisenbug | judge | heisenbug | — |
| Times New Roman | 0 | 0 | 1 | 0.06 | off-by-one | judge | off-by-one | — |
| Clarendon | 0 | 0 | 1 | 0.06 | heisenbug | judge | heisenbug | — |
| Aster | 0 | 0 | 1 | 0.06 | heisenbug | judge | heisenbug | — |
| Tower | 0 | 0 | 1 | 0.06 | heisenbug | judge | heisenbug | — |
| Calibri | 0 | 0 | 1 | 0.06 | leak | judge | leak | — |
| Tahoma | 0 | 0 | 1 | 0.06 | off-by-one | judge | off-by-one | — |
| Venus | 0 | 0 | 1 | 0.06 | heisenbug | judge | heisenbug | — |
| Fraktur | 0 | 0 | 1 | 0.06 | race | judge | race | — |
| Redacted | 0 | 0 | 1 | 0.06 | leak | judge | leak | — |
| IBM 3270 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Adwaita Mono ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Annotation Mono ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Arimo ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Atkinson Hyperlegible Mono ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Aurulent Sans Mono ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Big Blue Terminal ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bitstream Vera Sans Mono ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Cascadia Code ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Code New Roman ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Comic Shanns Mono ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Commit Mono ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Cousine ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| D2Coding ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Daddy Time Mono ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Droid Sans Mono ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Envy Code R ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Fira Mono ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Go Mono ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Gohu ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Google Sans Code ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Heavy Data ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Hermit ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM Plex Mono ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Inconsolata Go ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Inconsolata ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Intel One Mono ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Iosevka Term ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Lekton ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Liberation Mono ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Meslo ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Monofur ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Monoid ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| OpenDyslexic ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Overpass ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ProFont ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ProggyCleanTT ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Space Mono ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Terminus ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Tinos ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Ubuntu Sans ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ABeeZee ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ADLaM Display ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AR One Sans ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Abel ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Abhaya Libre ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Aboreto ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Abyssinica SIL ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Aclonica ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Adamina ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Advent Pro ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Afacad ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Afacad Flux ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Agbalumo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Agdasima ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Agrave Pro ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Agu Display ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Aguafina Script ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Akatab ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Akaya Kanadaka ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Akaya Telivigala ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Akronim ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Akshar ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Akt ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Aladin ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Alan Sans ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Alata ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Alatsi ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Albert Sans ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Aldrich ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Alef ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Alegreya ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Alegreya SC ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Alegreya Sans ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Alegreya Sans SC ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Aleo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Alex Brush ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Alexandria ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Alfa Slab One ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Alice ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Alien Block ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Alike Angular ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Alkalami ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Alkatra ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Allan ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Allerta ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Allerta Stencil ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Allison ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Allkin ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Allura ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Almarai ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Almendra ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Almendra Display ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Almendra SC ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Alumni Sans ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Alumni Sans Collegiate One ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Alumni Sans Inline One ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Alumni Sans Pinstripe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Alumni Sans SC ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Alyamama ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Amarante ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Amaranth ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Amarna ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Amatic SC ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Amethysta ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Amiko ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Amiri ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Amiri Quran ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Amita ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Anaheim ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ancizar Sans ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ancizar Serif ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Andada Pro ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Andika ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Anek Bangla ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Anek Devanagari ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Anek Gujarati ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Anek Gurmukhi ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Anek Kannada ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Anek Latin ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Anek Malayalam ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Anek Odia ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Anek Tamil ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Anek Telugu ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Annapurna SIL ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Anonymous Pro ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Anta ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Antic ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Antic Didone ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Antic Slab ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Anton ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Anton SC ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Antonio ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Anuphan ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Aoboshi One ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Arapey ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Arbutus ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Arbutus Slab ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Architects Daughter ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Archivo ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Archivo Black ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Archivo Narrow ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Are You Serious ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Aref Ruqaa ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Aref Ruqaa Ink ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Arima ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Arizonia ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Armata ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Arsenal ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Arsenal SC ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Artifika ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Arvo ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Arya ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Asap ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Asar ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Asimovian ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Asta Sans ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Astloch ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Asul ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Athiti ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Atkinson Hyperlegible ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Atkinson Hyperlegible Next ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Atma ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Atomic Age ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Aubrey ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Audiowide ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Autour One ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Average Sans ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Averia Gruesa Libre ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Averia Libre ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Averia Sans Libre ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Averia Serif Libre ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Azeret Mono ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| B612 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| B612 Mono ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BBH Bartle ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BBH Bogle ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BBH Hegarty ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BIZ UDGothic ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BIZ UDMincho ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BIZ UDPMincho ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BJCree ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Babylonica ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bacasime Antique ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bad Script ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Badeen Display ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bagel Fat One ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bahiana ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bahianita ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bai Jamjuree ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bakbak One ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ballet ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Baloo 2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Baloo Bhai 2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Baloo Bhaina 2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Baloo Chettan 2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Baloo Da 2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Baloo Paaji 2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Baloo Tamma 2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Baloo Tammudu 2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Baloo Thambi 2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Balsamiq Sans ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Balthazar ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bangers ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Barlow ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Barriecito ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Barrio ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Baskervville ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Baskervville SC ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Baumans ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Be Vietnam Pro ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Beau Rivage ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Beiruti ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Belanosima ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Belgrano ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bellefair ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Belleza ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bellota ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bellota Text ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BenchNine ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Benne ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bentham ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Berkshire Swash ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Besley ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Betania Patmos ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Betania Patmos GDL ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Betania Patmos In ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Betania Patmos In GDL ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Beth Ellen ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bevan ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BhuTuka Expanded One ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Big Shoulders ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bigelow Rules ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bigshot One ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bilbo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bilbo Swash Caps ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BioRhyme ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BioRhyme Expanded ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Birthstone ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Birthstone Bounce ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Biryani ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bitcount ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bitcount Grid Double Ink ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bitcount Grid Single Ink ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bitcount Prop Double Ink ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bitcount Prop Single Ink ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bitcount Single Ink ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bitter ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Black And White Picture ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Black Han Sans ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Black Ops One ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Blaka ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Blaka Hollow ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Blaka Ink ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Blinker ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bodoni Moda ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Boldonse ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bona Nova ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bonbon ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bonheur Royale ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Boogaloo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Borel ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bowlby One ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bpmf Huninn ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bpmf Iansui ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bpmf Zihi Kai Std ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Braah One ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Brawler ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bree Serif ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Bricolage Grotesque ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Bruno Ace ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Brygada 1918 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bubblegum Sans ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bubbler One ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Buda ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Buenard ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bungee ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Bungee Hairline ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bungee Inline ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bungee Outline ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bungee Shade ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bungee Spice ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bungee Tint ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Butcherman ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Butterfly Kids ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bytesized ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Caacupe One ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cabin ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Cabin Condensed ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cabin Sketch ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Cactus Classical Serif ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Caesar Dressing ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cagliostro ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cairo ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Cairo Play ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cal Sans ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Caladea ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Calistoga ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Calligraffitti ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cambay ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cambo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Candal ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cantarell ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Cantata One ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cantora One ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Caprasimo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Capriola ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Caramel ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Carattere ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cardo ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Carlito ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Carme ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Carrois Gothic ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Carter One ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Castoro ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Castoro Titling ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Catamaran ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Caudex ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Caveat ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Caveat Brush ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Cedarville Cursive ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ceviche One ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Chakra Petch ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Changa ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Changa One ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Chango ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Charis SIL ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Charm ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Charmonman ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Chathura ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Chau Philomene One ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Chela One ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Chelsea Market ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cherish ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cherry Bomb One ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cherry Cream Soda ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cherry Swash ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Chewy ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Chicle ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Chilanka ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Chiron GoRound TC ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Chiron Hei HK ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Chiron Sung HK ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Chivo ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Chivo Mono ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Chocolate Classical Sans ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Chokokutai ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Chonburi ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cinzel ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Cinzel Decorative ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Clarity City ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Clicker Script ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Climate Crisis ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Coda ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Codystar ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Coiny ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Combo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Comfortaa ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Comforter Brush ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Comic Neue ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Coming Soon ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Comme ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Commissioner ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Concert One ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Condiment ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Contrail One ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cookie ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Copse ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Coral Pixels ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Corben ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Corinthia ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cormorant ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Cormorant Infant ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Cormorant SC ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Cormorant Unicase ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Cormorant Upright ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Cossette Texte ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cossette Titre ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Courgette ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Coustard ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Covered By Your Grace ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Crafty Girls ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Crete Round ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Crimson Pro ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Crimson Text ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Croissant One ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Crushed ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cuprum ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cute Font ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cutive ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cutive Mono ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| DM Mono ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| DM Serif Display ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| DM Serif Text ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Dai Banna SIL ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Damion ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dancing Script ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Danfo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Darker Grotesque ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Darumadrop One ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Datatype ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| David Libre ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Dawning of a New Day ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Days One ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dekko ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dela Gothic One ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Delicious Handrawn ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Delius ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Delius Swash Caps ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Delius Unicase ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Della Respira ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Denk One ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Devonshire ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dhurjati ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Didact Gothic ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Diphylleia ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Diplomata ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Diplomata SC ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Do Hyeon ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dokdo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Donegal One ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dongle ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Doppio One ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dorsa ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dosis ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| DotGothic16 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Doto ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dr Sugiyama ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Duru Sans ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DynaPuff ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dynalight ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| EB Garamond ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Eagle Lake ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Eater ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Economica ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Eczar ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Edu AU VIC WA NT Arrows ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Edu AU VIC WA NT Dots ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Edu AU VIC WA NT Guides ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Edu AU VIC WA NT Hand ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Edu AU VIC WA NT Pre ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Edu NSW ACT Cursive ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Edu NSW ACT Foundation ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Edu NSW ACT Hand Pre ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Edu QLD Beginner ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Edu QLD Hand ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Edu SA Beginner ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Edu SA Hand ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Edu TAS Beginner ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Edu VIC WA NT Beginner ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Edu VIC WA NT Hand ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Edu VIC WA NT Hand Pre ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| El Messiri ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Electrolize ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Elms Sans ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Elsie ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Elsie Swash Caps ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Emblema One ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Emilys Candy ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Encode Sans ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Englebert ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Enriqueta ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ephesis ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Epilogue ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Epunda Sans ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Epunda Slab ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Erica One ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Esteban ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Estedad ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Estonia ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Euphoria Script ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ewert ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Exile ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Exo ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Exo 2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Expletus Sans ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Explora ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Faculty Glyphic ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Fahkwang ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Familjen Grotesk ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Fanwood Text ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Farro ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Farsan ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Fascinate ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Fasthand ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Fauna One ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Faustina ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Federo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Felipa ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Fenix ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Figtree ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Finger Paint ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Finlandica Headline ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Fira Code ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Fira Sans ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Firjar ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Fjalla One ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Fjord One ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Flamenco ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Flavors ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Fleur De Leah ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Flow Block ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Flow Circular ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Flow Rounded ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Foldit ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Fondamento ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Fontdiner Swanky ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Forum ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Fragment Mono ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Francois One ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Frank Ruhl Libre ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Fraunces ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Freckle Face ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Fredericka the Great ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Fresca ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Frijole ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Fruktur ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Fugaz One ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Fuggles ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Funnel Display ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Funnel Sans ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Fustat ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Fuzzy Bubbles ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GFS Didot ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GFS Neohellenic ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ga Maamli ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Gabarito ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Gabriela ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Gaegu ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Gafata ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Gajraj One ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Galada ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Galdeano ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Galindo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Gamja Flower ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Gantari ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Gasoek One ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Gayathri ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Geist Sans ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Geist Mono ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Geist Pixel ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Gelasio ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Gemunu Libre ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Genos ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Gentium Book Plus ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Geologica ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Geom ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Geomini ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Georama ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Geostar ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Germania One ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Gideon Roman ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Gidole ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Gidugu ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Gilda Display ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Girassol ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Give You Glory ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Glass Antiqua ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Glegoo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Gloock ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Glory ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Gluten ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Goblin One ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Gochi Hand ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Goldman ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Golos Text ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Google Sans ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Google Sans Flex ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Gorditas ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Gothic A1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Gotu ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Goudy Bookletter 1911 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Gowun Batang ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Gowun Dodum ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Graduate ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Grand Hotel ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Grandiflora One ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Grandstander ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Grape Nuts ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Gravitas One ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Great Vibes ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Grechen Fuemen ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Grenze ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Grenze Gotisch ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Grey Qo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Griffy ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Gruppo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Gudea ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Gugi ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Gulzar ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Gupter ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Gurajada ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Gveret Levin ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Gwendolyn ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Habibi ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Hachi Maru Pop ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Hahmlet ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Halant ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Hammersmith One ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Hanalei ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Handjet ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Handlee ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Hanken Grotesk ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Hanuman ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Happy Monkey ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Harmattan ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Headland One ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Hedvig Letters Sans ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Hedvig Letters Serif ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Heebo ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Henny Penny ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Hepta Slab ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Herr Von Muellerhoff ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Hi Melody ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Hibur Mono ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Hina Mincho ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Hind Guntur ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Holtwood One SC ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Homemade Apple ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Homenaje ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Honk ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Host Grotesk ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Hubballi ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Hubot Sans ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Huninn ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Hurricane ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM Plex Sans Arabic ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| IBM Plex Sans ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| IBM Plex Sans Devanagari ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| IBM Plex Sans Hebrew ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| IBM Plex Sans JP ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| IBM Plex Sans KR ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| IBM Plex Sans Thai ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| IBM Plex Sans Thai Looped ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM Plex Serif ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| IM Fell DW Pica ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IM Fell English ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IM Fell French Canon ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IM Fell Great Primer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Iansui ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ibarra Real Nova ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Iceberg ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Iceland ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Idiqlat ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Imbue ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Imperial Script ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Imprima ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Inclusive Sans ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Inder ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Indie Flower ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Ingrid Darling ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Inika ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Inknut Antiqua ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Inria Sans ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Inria Serif ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Instrument Sans ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Instrument Serif ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Inter Tight ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Irish Grover ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Island Moments ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Isometra ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Istok Web ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Italianno ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Itim ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Jacquard 12 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Jacquard 24 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Jacquarda Bastarda 9 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Jacques Francois ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Jacques Francois Shadow ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Jaini ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Jaini Purva ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Jaldi ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Jaro ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Jersey 10 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Jim Nightshade ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Joan ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Jockey One ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Jolly Lodger ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Jomhuria ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Jomolhari ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Josefin Sans ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Josefin Slab ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Jost ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Joti One ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Jua ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Judson ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Julee ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Julius Sans One ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Junge ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Jura ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Just Another Hand ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Just Me Again Down Here ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| K2D ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kablammo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kadwa ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kaisei Decol ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kaisei HarunoUmi ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kaisei Opti ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kaisei Tokumin ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kalam ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Kalnia ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kalnia Glaze ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kameron ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kanchenjunga ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kanit ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Kantumruy Pro ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kapakana ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Karantina ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Karla Tamil Inclined ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Karla Tamil Upright ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Karma ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Katibeh ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kaushan Script ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Kavivanar ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kavoon ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kay Pho Du ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kdam Thmor Pro ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Keania One ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kedebideri ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kelly Slab ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kenia ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Khand ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Khula ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kings ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kirang Haerang ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kite One ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kiwi Maru ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Klee One ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| KoHo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kodchasan ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kode Mono ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Koh Santepheap ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kolker Brush ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Konkhmer Sleokchher ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kosugi ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kosugi Maru ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kotta One ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Koulen ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kranky ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Kreon ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kripa ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kristi ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Krona One ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Krub ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kufam ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kulim Park ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kumar One ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kumar One Outline ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kumbh Sans ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kurale ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LINE Seed JP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LXGW Marker Gothic ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LXGW WenKai Mono TC ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LXGW WenKai ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| La Belle Aurore ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Labrada ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Lacquer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Laila ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Lakki Reddy ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Lalezar ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Lancelot ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Langar ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Lateef ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Lato ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Lavishly Yours ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| League Gothic ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| League Script ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| League Spartan ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Leckerli One ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Ledger ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Lemon ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Lemonada ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Lexend ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Libertinus Keyboard ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Libertinus Math ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Libertinus Serif ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Libre Barcode 128 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Libre Barcode 39 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Libre Bodoni ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Libre Caslon Text ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Libre Caslon Display ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Libre Franklin ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Licorice ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Life Savers ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Lilex ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Lilita One ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Lily Script One ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Linden Hill ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Linefont ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Lisu Bosa ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Literata ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Liu Jian Mao Cao ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Livvic ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Lobster ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Londrina Outline ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Londrina Shadow ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Londrina Sketch ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Londrina Solid ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Long Cang ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Love Light ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Love Ya Like A Sister ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Loved by the King ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Lovers Quarrel ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Luckiest Guy ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Lugrasimo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Lumanosimo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Lunasima ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Lusitana ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Lustria ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Luxurious Roman ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| M PLUS 1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| M PLUS 1 Code ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| M PLUS 1p ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| M PLUS 2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| M PLUS Code Latin ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| M PLUS Rounded 1c ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| M PLUS U ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ma Shan Zheng ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Macondo ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Mada ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Madimi One ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Magra ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Maiden Orange ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Maitree ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Major Mono Display ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mako ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mali ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Mallanna ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Maname ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mandali ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Manjari ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Manrope ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Mansalva ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Manufacturing Consent ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Marcellus ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Marck Script ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Margarine ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Marhey ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Markazi Text ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Marko One ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Marmelad ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Martel ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Martian Mono ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Marvel ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Matangi ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mate ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Matemasie ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Maven Pro ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| McLaren ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Mea Culpa ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Meddon ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MedievalSharp ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Medula One ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Meera Inimai ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Megrim ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Meie Script ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Menbere ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Meow Script ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Merienda ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Merriweather ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Merriweather Sans ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Metal Mania ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Metamorphous ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Metrophobic ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Michroma ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Micro 5 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Milonga ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Miltonian ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mina ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Mingzat ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Miniver ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Miranda Sans ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Miriam Libre ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Mirza ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Miss Fajardose ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mitr ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Mochiy Pop One ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Modak ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Modern Antiqua ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Moderustic ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mogra ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mohave ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Moirai One ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Molengo ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Molle ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Momo Signature ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Momo Trust Display ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Momo Trust Sans ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mona Sans ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Monda ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Monofett ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Monomakh ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Monomaniac One ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Monsieur La Doulaise ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Montaga ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Montagu Slab ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MonteCarlo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Montenegrin Gothic One ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Montez ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Montserrat ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Moo Lah Lah ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mooli ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Moon Dance ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mountains of Christmas ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mouse Memoirs ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mozilla Headline ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Mozilla Text ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Mr Bedfort ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mr Dafoe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mr De Haviland ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mrs Saint Delafield ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mrs Sheppards ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ms Madi ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mukta ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Mulish ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Murecho ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MuseoModerno ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| My Soul ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mynerve ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mystery Quest ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NTR ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Nabla ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Namdhinggo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Nanum Brush Script ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Nanum Gothic ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Nanum Myeongjo ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Nanum Pen Script ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Narnoor ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Nata Sans ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| National Park ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Neonderthaw ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Nerko One ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Neucha ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Neuton ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| New Amsterdam ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| New Rocker ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| New Tegomin ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| News Cycle ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Newsreader ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Niconne ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Niramit ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Nixie One ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Nobile ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Nokora ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Norican ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Nosifer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Nothing You Could Do ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Noticia Text ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Noto Color Emoji ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Noto Kufi Arabic ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Noto Music ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Noto Naskh Arabic ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Noto Nastaliq Urdu ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Noto Rashi Hebrew ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Noto Sans Adlam ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Noto Sans Anatolian Hieroglyphs ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Noto Sans Arabic ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Noto Sans Armenian ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Noto Sans Avestan ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Noto Sans Balinese ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Noto Sans Bamum ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Noto Sans Bassa Vah ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Noto Sans Batak ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Noto Sans Bengali ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Noto Sans Bhaiksuki ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Noto Sans Brahmi ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Noto Sans Buginese ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Noto Sans Buhid ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Noto Sans Canadian Aboriginal ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Noto Sans Carian ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Noto Sans Caucasian Albanian ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Noto Sans Chakma ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Noto Sans Cham ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Noto Sans Cherokee ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Noto Sans Chorasmian ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Noto Sans Coptic ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Noto Sans Cuneiform ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Noto Sans Cypriot ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Noto Sans Cypro Minoan ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Noto Sans Deseret ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Noto Sans Devanagari ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Noto Sans Display ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Noto Sans Duployan ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Noto Sans Egyptian Hieroglyphs ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Noto Sans Elbasan ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Noto Sans Elymaic ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Noto Sans Ethiopic ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Noto Sans Georgian ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Noto Sans Glagolitic ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Noto Sans Gothic ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Noto Sans Grantha ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Noto Sans Gujarati ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Noto Sans Gunjala Gondi ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Noto Sans Gurmukhi ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Noto Sans Hanifi Rohingya ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Noto Sans Hanunoo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Noto Sans Hatran ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Noto Sans Hebrew ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Noto Sans Imperial Aramaic ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Noto Sans Indic Siyaq Numbers ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Noto Sans Inscriptional Pahlavi ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Noto Sans Inscriptional Parthian ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Noto Sans Javanese ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Noto Sans Kaithi ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Noto Sans Kannada ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Noto Sans Kawi ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Noto Sans Kayah Li ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Noto Sans Kharoshthi ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Noto Sans Khmer ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Noto Sans Khojki ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Noto Sans Khudawadi ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Noto Sans Lao ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Noto Sans Lepcha ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Noto Sans Limbu ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Noto Sans Linear A ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Noto Sans Linear B ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Noto Sans Lisu ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Noto Sans Lycian ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Noto Sans Lydian ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Noto Sans Mahajani ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Noto Sans Malayalam ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Noto Sans Mandaic ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Noto Sans Manichaean ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Noto Sans Marchen ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Noto Sans Masaram Gondi ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Noto Sans Math ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Noto Sans Mayan Numerals ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Noto Sans Medefaidrin ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Noto Sans Meetei Mayek ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Noto Sans Mende Kikakui ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Noto Sans Meroitic ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Noto Sans Miao ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Noto Sans Modi ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Noto Sans Mongolian ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Noto Sans Mono ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Noto Sans Multani ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Noto Sans Myanmar ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Noto Sans NKo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Noto Sans Nabataean ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Noto Sans Nag Mundari ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Noto Sans Nandinagari ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Noto Sans New Tai Lue ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Noto Sans Newa ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Noto Sans Nushu ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Noto Sans Ogham ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Noto Sans Ol Chiki ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Noto Sans Old Hungarian ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Noto Sans Old Italic ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Noto Sans Old North Arabian ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Noto Sans Old Permic ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Noto Sans Old Persian ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Noto Sans Old Sogdian ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Noto Sans Old South Arabian ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Noto Sans Old Turkic ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Noto Sans Oriya ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Noto Sans Osage ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Noto Sans Osmanya ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Noto Sans Pahawh Hmong ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Noto Sans Palmyrene ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Noto Sans Pau Cin Hau ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Noto Sans PhagsPa ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Noto Sans Phoenician ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Noto Sans Psalter Pahlavi ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Noto Sans Rejang ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Noto Sans Runic ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Noto Sans Samaritan ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Noto Sans Saurashtra ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Noto Sans Sharada ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Noto Sans Shavian ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Noto Sans Siddham ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Noto Sans SignWriting ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Noto Sans Sinhala ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Noto Sans Sogdian ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Noto Sans Sora Sompeng ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Noto Sans Soyombo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Noto Sans Sundanese ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Noto Sans Sunuwar ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Noto Sans Syloti Nagri ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Noto Sans Symbols ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Noto Sans Symbols 2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Noto Serif ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Noto Serif Display ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Nova Cut ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Nova Flat ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Nova Mono ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Nova Oval ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Nova Round ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Nova Script ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Nova Slim ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Nova Square ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Numans ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Nunito ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Nunito Sans ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Nuosu SIL ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Odibee Sans ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Odor Mean Chey ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Offside ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Oi ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ojuju ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Old Standard ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Oldenburg ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ole ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Oleo Script ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Oleo Script Swash Caps ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Onest ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Oooh Baby ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Open Sans ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| Oranienbaum ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Orbit ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Orbitron ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Oregano ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Orelega One ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Orienta ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Original Surfer ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Oswald ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Outfit ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Over the Rainbow ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Overlock ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Overlock SC ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Overpass Mono ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Ovo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Oxanium ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Oxygen ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Oxygen Mono ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| PT Mono ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| PT Sans ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| PT Sans Caption ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PT Sans Narrow ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| PT Serif ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| PT Serif Caption ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Pacifico ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Padauk ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Padyakke Expanded One ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Palanquin ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Palanquin Dark ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Palette Mosaic ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Pangolin ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Paprika ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Parastoo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Parisienne ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Parkinsans ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Passero One ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Passion One ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Passions Conflict ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Pathway Extreme ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Pathway Gothic One ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Patrick Hand ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Patrick Hand SC ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Pattaya ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Patua One ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Pavanam ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Paytone One ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Peddana ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Peralta ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Permanent Marker ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| Petemoss ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Petit Formal Script ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Petrona ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Phetsarath ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Philosopher ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Phudu ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Piazzolla ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Piedra ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Pinyon Script ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Pirata One ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Pixelify Sans ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Plaster ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Platypi ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Playball ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Playfair ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Playfair Display ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| Playfair Display SC ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Playpen Sans ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Playwrite AR ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Playwrite AT ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Playwrite AU NSW ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Playwrite AU QLD ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Playwrite AU SA ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Playwrite AU TAS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Playwrite AU VIC ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Playwrite BE VLG ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Playwrite BE WAL ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Playwrite BR ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Playwrite CA ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Playwrite CL ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Playwrite CO ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Playwrite CU ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Playwrite CZ ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Playwrite DE Grund ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Playwrite DE LA ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Playwrite DE SAS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Playwrite DE VA ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Playwrite DK Loopet ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Playwrite DK Uloopet ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Playwrite ES ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Playwrite ES Deco ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Playwrite FR Moderne ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Playwrite FR Trad ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Playwrite GB J ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Playwrite GB S ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Playwrite HR ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Playwrite HR Lijeva ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Playwrite HU ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Playwrite ID ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Playwrite IE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Playwrite IN ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Playwrite IS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Playwrite IT Moderna ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Playwrite IT Trad ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Playwrite MX ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Playwrite NG Modern ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Playwrite NL ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Playwrite NO ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Playwrite NZ ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Playwrite NZ Basic ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Playwrite PE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Playwrite PL ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Playwrite PT ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Playwrite RO ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Playwrite SK ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Playwrite TZ ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Playwrite US Modern ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Playwrite US Trad ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Playwrite VN ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Playwrite ZA ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Pliant ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Plus Jakarta Sans ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Pochaevsk ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Podkova ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Poetsen One ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Poiret One ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Poller One ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Poltawski Nowy ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Poly ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Pompiere ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ponnala ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ponomar ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Pontano Sans ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Poor Story ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Poppins ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| Port Lligat Sans ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Port Lligat Slab ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Potta One ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Pragati Narrow ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Praise ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Prata ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Preahvihear ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Press Start 2P ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Pridi ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Princess Sofia ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Prociono ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Prosto One ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Protest Guerrilla ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Protest Revolution ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Protest Riot ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Protest Strike ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Proza Libre ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Public Sans ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Puppies Play ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Puritan ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Purple Purse ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Qahiri ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Quantico ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Quattrocento ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Quattrocento Sans ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Questrial ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Quicksand ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| Quintessential ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Qwigley ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Qwitcher Grypen ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| REM ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Racing Sans One ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Radio Canada ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Radio Canada Big ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Radley ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Rajdhani ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Rakkas ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Raleway ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| Raleway Dots ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ramabhadra ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ramaraja ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Rambla ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Rammetto One ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Rampart One ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ramsina ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ranchers ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Rancho ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ranga ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Rasa ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Ravi Prakash ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Readex Pro ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Recursive ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Red Hat Display ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Red Hat Text ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Red Rose ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Redacted Script ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Reddit Mono ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Reddit Sans ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Reddit Sans Condensed ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Redressed ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Reem Kufi ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Reem Kufi Fun ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Reem Kufi Ink ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Reggae One ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Rethink Sans ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Revalia ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Rhodium Libre ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ribeye ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ribeye Marrow ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Righteous ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Risque ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Road Rage ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Roboto ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| Roboto Condensed ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Roboto Flex ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Roboto Mono ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Roboto Serif ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Rochester ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Rock 3D ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RocknRoll One ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Rokkitt ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Romanesco ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ropa Sans ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Rosario ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Rosarivo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Rouge Script ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Rowdies ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Rozha One ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Rubik 80s Fade ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Rubik Beastly ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Rubik Broken Fax ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Rubik Bubbles ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Rubik Burned ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Rubik Dirt ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Rubik Distressed ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Rubik Doodle Shadow ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Rubik Doodle Triangles ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Rubik Gemstones ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Rubik Glitch ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Rubik Iso ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Rubik Lines ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Rubik Maps ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Rubik Marker Hatch ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Rubik Maze ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Rubik Microbe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Rubik Mono One ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Rubik Moonrocks ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Rubik Pixels ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Rubik Puddles ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Rubik Scribble ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Rubik Spray Paint ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Rubik Storm ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Rubik Vinyl ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Rubik Wet Paint ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ruda ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Rufina ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ruge Boogie ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ruluko ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Rum Raisin ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ruslan Display ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Russo One ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ruthie ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ruwudu ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Rye ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| SN Pro ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| STIX Two Math ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| SUSE ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Sahitya ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sail ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Saira ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Saira Stencil ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Salsa ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sanchez ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sancreek ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sankofa Display ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sansation ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Sansita ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sarabun ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Sarala ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sarina ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sarpanch ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sassy Frass ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Savate ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sawarabi Gothic ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Sawarabi Mincho ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Scada ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Scheherazade New ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Schibsted Grotesk ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Schoolbell ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Science Gothic ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Scope One ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Scoutie Sans ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Seaweed Script ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Secular One ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sedan ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sedgwick Ave ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sekuya ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sen ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Send Flowers ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sevillana ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Seymour One ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Shadows Into Light Two ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Shafarik ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Shalimar ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Shantell Sans ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Shanti ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Share Tech ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Shippori Antique ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Shippori Mincho ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Shizuru ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Shojumaru ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Short Stack ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sigmar ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Signika ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Signika Negative ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Silkscreen ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Simonetta ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Single Day ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sintony ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sirin Stencil ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sirivennela ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Six Caps ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Skranji ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Slabo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Slackey ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Slackside One ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Smokum ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Smooch ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Smooch Sans ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Smythe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Snowburst One ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sofadi One ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sofia ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Sofia Sans ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Solitreo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Solway ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sometype Mono ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Song Myung ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sonsie One ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sora ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Sorts Mill Goudy ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Sour Gummy ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Source Code Pro ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Source Sans 3 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Space Grotesk ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Special Elite ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Special Gothic ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Spicy Rice ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Spinnaker ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Spirax ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Splash ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Spline Sans ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Spline Sans Mono ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Squada One ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Square Peg ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sree Krushnadevaraya ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sriracha ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Srisakdi ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Staatliches ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Stack Sans Headline ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Stalemate ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Stalinist One ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Stardos Stencil ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Stint Ultra Condensed ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Story Script ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Strait ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Strichpunkt Sans ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Style Script ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sue Ellen Francisco ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Suez One ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sulphur Point ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sumana ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sunflower ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sunshiney ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Supermercado One ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sura ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Suranna ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Suravaram ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Suwannaphum ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Swanky and Moo Moo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Syncopate ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Syne ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Syne Mono ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TASA Explorer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TASA Orbiter ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tac One ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tagesschrift ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tai Heritage Pro ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tajawal ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tangerine ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Tapestry ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Taprom ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tauri ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Teko ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Tektur ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Tenali Ramakrishna ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tenor Sans ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Text Me One ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Texturina ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Thasadith ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| The Girl Next Door ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| The Nautigal ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tienne ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TikTok Sans ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Tillana ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tilt Neon ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tilt Prism ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tilt Warp ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Timmana ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tiny5 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Tiro Bangla ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tiro Devanagari Hindi ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tiro Gurmukhi ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tiro Kannada ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tiro Tamil ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tiro Telugu ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tirra ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Titan One ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Titillium Web ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Tomorrow ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Tourney ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Trade Winds ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Triodion ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Trirong ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Trispace ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Trocchi ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Trochut ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Truculenta ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Trykker ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tsukimi Rounded ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tuffy ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tulpen One ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Turret Road ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Twinkle Star ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Unbounded ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Uncial Antiqua ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Underdog ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Unica One ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| UnifrakturCook ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| UnifrakturMaguntia ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Unkempt ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Unna ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| UoqMunThenKhung ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Updock ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Urbanist ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| VT323 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Valley Sans ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Vampiro One ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Varela Round ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Varta ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Vast Shadow ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Vazirmatn ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Vend Sans ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Vesper Libre ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Viaoda Libre ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Vibes ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Vibur ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Victor Mono ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Vidaloka ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Viga ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Vina Sans ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Volkhov ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Vollkorn ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Voltaire ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Vujahday Script ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| WDXL Lubrifont JP N ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Waiting for the Sunrise ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Wallpoet ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Walter Turncoat ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Warnes ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Water Brush ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Waterfall ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Wavefont ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Wellfleet ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Wendy One ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| WindSong ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Winky Rough ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Winky Sans ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Wire One ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Wittgenstein ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Wix Madefor Display ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Wix Madefor Text ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Workbench ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Xanh Mono ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Xmind ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Yaldevi ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Yanone Kaffeesatz ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Yantramanav ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Yarndings 12 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Yarndings 20 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Yatra One ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Yellowtail ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Yeon Sung ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Yeseva One ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Yesteryear ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Yomogi ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Young Serif ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Yrsa ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Ysabeau ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Yuji Boku ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Yuji Hentaigana Akari ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Yuji Hentaigana Akebono ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Yuji Mai ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Yuji Syuku ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Yusei Magic ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Yuyu ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ZCOOL KuaiLe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ZCOOL QingKe HuangYou ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ZCOOL XiaoWei ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Zain ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Zalando Sans ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Zen Antique ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Zen Dots ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Zen Kaku Gothic Antique ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Zen Kaku Gothic New ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Zen Kurenaido ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Zen Loop ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Zen Maru Gothic ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Zen Old Mincho ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Zen Tokyo Zoo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Zeyada ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Zhi Mang Xing ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Zilla Slab ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| 0xProto ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 42dot Sans ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Abril Fatface ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Ac437 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Acme ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Adobe Blank | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| Agave ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Anka/Coder ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Andale Mono ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Arial Black ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Ark Pixel ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Batang ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bebas Neue ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Annie Use Your Telescope ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Aboriginal Serif ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Amstelvar Alpha ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Adwaita ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Blackout ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bonum Math ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Brass Mono ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bravura ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Briem Hand ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BukyVede ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CamingoCode ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Chenyuluoyan ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ChiaYiCityFont ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Chomsky ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ChunkFive ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Cica ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cochineal ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Code2002 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Coelacanth ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Comic Mono ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Comic Relief ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Conakry ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Constructium ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cooper Hewitt ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Courier New ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| Courier Prime ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Courier Prime Code ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Courier Prime Sans ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cozette ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cubic 11 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DINish ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| DM Sans ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| David CLM ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Decovar Alpha ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Delugia Code ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Departure Mono ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dhyana ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Digital Numbers ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Digohweli Old DO ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dotum ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DotumChe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sil Doulos ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Dream Han Sans ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| EBH ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ET Book ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Edlo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Edwin ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Elice Digital Baeum ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ElstobD ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Escumasia ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Everson Mono ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Ezra SIL ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FORM UDPGothic ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Fairfax ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Fandol ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Fantasque Sans Mono ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Faune ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FiraGO ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Firge ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Foundry Sterling ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Fredoka ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| FreeMonoTengwar ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GD-HighwayGothicJA ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GNU Unifont ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Gandhi Sans ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Gen Jyuu Gothic ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Gen Shin Gothic ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GenKiGothic ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GenRyuMin ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GenSenRounded ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GenWanMin ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GenYoGothic ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GenYoMin ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Georgia ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| Ghana Chocolate ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Gilbert ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Gmarket Sans ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Greybeard ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| goorm Sans Code ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Gulim ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| GulimChe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Gungsuh ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GungsuhChe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HAN NOM A ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HackGen ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HanaMin ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Hannari ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Harano Aji ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HarmonyOS Sans ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Hasklig ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Hermeneus One ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Hundar ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Hyppolit ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| I.Ming ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM Plex Math ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| JetBrains Mono ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| JuliaMono ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Junicode ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kawkab Mono ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Karla ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Kikai Chokoku JIS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Latin Modern ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Last Resort ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ligature Symbols ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Libre Baskerville ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Linux Libertine ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Linux Biolinum ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Lohit ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Limelight ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Luciole ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Luculent ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Luxurious Script ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Madhuban ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Makinas 4 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mamelon ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Maple Mono ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Masinahikan ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Melete ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mengshen Pinyin ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Merge One ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mervale Script ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Metropolis ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Miama ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MiaoUnicode ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Selawik ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| MigMix 1M ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MigMix 1P ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MigMix 2M ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MigMix 2P ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Migu 1C ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Migu 1M ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Migu 1P ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Migu 2M ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Miracode ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Miriam Mono CLM ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Monaspace ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Monocraft ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Monoisome ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mononoki ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Moralerspace ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mukti Narrow ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Museo ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Myanmar Sans Pro ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Myna ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Myrica ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Nacelle ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NanumSquare ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Nebula Sans ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Nevermind ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| New Computer Modern ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Nico Moji ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Nikukyu ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Nimbus Sans L ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Nordwand Mono ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NEXON Bazzi ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NEXON Football Gothic ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NEXON Kart Gothic ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NEXON Lv.1 Gothic ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NEXON Lv.2 Gothic ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NEXON Maplestory ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NATS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Noto Sans Mono CJK ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Noto Sans Syriac ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Noto Sans Tagalog ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Noto Sans Tagbanwa ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Noto Sans Tai Le ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Noto Sans Tai Tham ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Noto Sans Tai Viet ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Noto Sans Takri ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Noto Sans Tamil ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Noto Sans Tamil Supplement ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Noto Sans Tangsa ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Noto Sans Telugu ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Noto Sans Thaana ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Noto Sans Thai ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Noto Sans Tifinagh ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Noto Sans Tirhuta ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Noto Sans Ugaritic ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Noto Sans Vai ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Noto Sans Vithkuqi ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Noto Sans Wancho ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Noto Sans Warang Citi ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Noto Sans Yi ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Noto Sans Zanabazar Square ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Noto Serif Ahom ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Noto Serif Armenian ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Noto Serif Balinese ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Noto Serif Bengali ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Noto Serif CJK ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Noto Serif Devanagari ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Noto Serif Dives Akuru ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Noto Serif Dogra ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Noto Serif Ethiopic ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Noto Serif Georgian ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Noto Serif Grantha ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Noto Serif Gujarati ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Noto Serif Gurmukhi ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Noto Serif Hebrew ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Noto Serif Hentaigana ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Noto Serif Kannada ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Noto Serif Khitan Small Script ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Noto Serif Khmer ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Noto Serif Khojki ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Noto Serif Lao ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Noto Serif Makasar ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Noto Serif Malayalam ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Noto Serif Myanmar ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Noto Serif NP Hmong ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Noto Serif Old Uyghur ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Noto Serif Oriya ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Noto Serif Ottoman Siyaq ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Noto Serif Sinhala ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Noto Serif Tamil ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Noto Serif Tangut ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Noto Serif Telugu ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Noto Serif Thai ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Noto Serif Tibetan ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Noto Serif Todhri ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Noto Serif Toto ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Noto Serif Vithkuqi ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Noto Serif Yezidi ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Noto Traditional Nushu ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Noto Znamenny Musical Notation ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| OPPO Sans ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Open Sans Hebrew ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Open Sans Hebrew Condensed ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Optician Sans ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ostrich Sans ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Otomanopee One ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Overused Grotesk ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PT Astra Sans ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| PT Astra Serif ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| PT Root UI ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Pagella Math ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Paper Mono ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Paperlogy ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Pennstander ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Photonico Code ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Pigmo 00 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Pigmo 01 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Plangothic ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PlemolJP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PopRumCute ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Porter Sans Block ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Pretendard ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ProFontX ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Pushster ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Pyeojin Gothic ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Red Hat ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Red Hat Mono ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Reenie Beanie ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Ricty Diminished ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Rock Salt ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Ronde ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Routed Gothic ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Rubik ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Rubik One ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| STIX ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Saira Stencil One ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| San Francisco Compact ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Sarasa Gothic ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Satoshi ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Schola Math ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Scientifica ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Server Mono ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Share Tech Mono ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Shrikhand ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Sitara ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Smiley Sans ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sniglet ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Souliyo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Source Han Code JP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Source Han Sans ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Source Han Serif ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Source Serif 4 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Spleen ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| TT2020 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TakaoEx ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tamzen ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Taviraj ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TeX Gyre Adventor ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TeX Gyre Bonum ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TeX Gyre Chorus ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TeX Gyre Cursor ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TeX Gyre Heros ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TeX Gyre Pagella ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TeX Gyre Schola ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TeX Gyre Termes ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Telex ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tengwar Formal CSUR ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tengwar Telcontar ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Termes Math ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Thabit ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tharlon ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tiejili SC ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Times Newer Roman ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Togalite ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Trebuchet MS ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| Twilio Sans Mono ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Twitter Color Emoji ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Typographer Woodcut Initials One ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| UDEV Gothic ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ubuntu Mono ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Ubuntu Sans Mono ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Varela ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Verdana ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| WAPTIA ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Webdings ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| WenJin Mincho ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Xiaolai Font ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Yinmar ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Zed Mono ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Zed Sans ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Zhudou Sans ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Zhuque Fangsong ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Zpix ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Zx Gamut ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| eldur ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| goorm Sans ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| iA Writer ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| psudoFont Liga Mono ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| sketchybar-app-font ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| xkcd ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Accanthis ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Baskervald ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Berenis ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Gillius ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ikarius ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Irianis ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Libris ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mekanus ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Oldania ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Romande ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Solothurn ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Switzera ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tribun ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Universalis ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Verana ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Aenigma ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Aksharyogini ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Alee ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Aoyagi Kouzan T ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Aoyagi Soseki ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Apropal ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AR PL KaitiM Big5 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AR PL Mingti2L Big5 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AR PL SungtiL GB ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AR PL KaitiM GB ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Arundina ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Atarismall ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Averia ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Averia Serif ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BabelStone Han ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BabelStone Modern ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Baekmuk ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bajaderka ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Beteckna ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Blankenburg ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BPG Georgian ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Breip ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Campania ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Century Catalogue ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Clear Sans ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Compagnon ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Creep ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Culmus ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dejima Mincho ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DKG Handwriting ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DSEG ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ecolier Court ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Elstob ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Engadget ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Essays 1743 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Eurofurence ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| F500 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Fantasma ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Fantasque Sans ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Femkeklaver ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ferrite Core ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FreeFont ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Gargi ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GFS Artemisia ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GFS Baskerville ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GFS Bodoni Classic ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GFS Complutum ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GFS Didot Classic ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GFS Gazis ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GFS Olga ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GFS Porson ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GFS Solomos ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GFS Theokritos ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Glasstty ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GNU Typewriter ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Gotico Antiqua ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Goudy Bookletter ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Gubbi ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Hanazono ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Havana ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Horai Umefont ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Hosny Amiri ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Humor Sans ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IPA Gothic ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IPA Mincho ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IPAex Gothic ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IPAex Mincho ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IPAmj Mincho ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Isabella ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Johnsmith Induni ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Joscelyn ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Junction ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| KACST One ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kalapi ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Karmilla ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| KhmerOS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kiloji ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Klaudia Berenika ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Komatuna ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Konatu ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kouzan Mouhitsu ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Le Murmure ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| League Mono ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Levien Museum ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Levien Typo Script ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Lexi Gulim ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Lexi Saebom ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Liberation Sans Narrow ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Linex ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Millimetre ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Misaki ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mona ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Monapo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Motoya L Cedar ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Motoya L Maruberi ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MPH 2B Damase ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Nanum ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Nanum Eco ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Navilu ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| OCR-B ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Asana Math ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Euterpe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Okolaks ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Open DIN ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| OpenSymbol ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Oradano Mincho ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Osifont ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ottilie ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Pagul ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Proggy ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Radisnoir ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Reggae ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Rit Sundar ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Roboto Slab ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Rufscript ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sahadeva ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sahel ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sambhota Tsugring ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sambhota Yigchung ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Samyak Deva ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Samyak Gujr ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Samyak Mlym ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Samyak Orya ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Samyak Taml ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sarai ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Schraubenkiste ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Seto ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sil Abyssinica ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sil Annapurna ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sil Awami Nastaliq ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sil Ezra ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sil Galatia ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sil Gentium ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Sil Gentium Basic ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sil Gentiumplus ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sil Mondulkiri ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sil Nuosusil ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sil Scheherazade ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Sil Shimenkan ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sil Sophia Nubian ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sil Tagmukay ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sil Taiheritagepro ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sil Zaghawa Beria ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Solide Mirage ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Staypuft ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Summersby ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Symbola ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tagbanwa ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Takao Gothic ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Takao Mincho ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Teluguvijayam ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tlwg Garuda ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tlwg Kinnari ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tlwg Laksaman ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tlwg Loma ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tlwg Mono ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tlwg Norasi ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tlwg Purisa ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tlwg Sawasdee ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tlwg Typewriter ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tlwg Typist ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tlwg Typo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tlwg Umpush ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tlwg Waree ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tibetan Machine ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tiresias ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Tomsontalks ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Triod Postnaja ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ubuntu Title ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Ukij Uyghur ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Unikurdweb ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Uniol ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Vlgothic ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Woowa Bm ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Wqy Microhei ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Wqy Zenhei ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Yozfont ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Yrsa Rasa ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Adobe Jenson ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Alphabetum ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Antykwa Półtawskiego ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Arial Unicode MS ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Arno ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Aurora ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Austria ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Baskerville ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Bell Centennial ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bell Gothic ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Benton Sans ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Bitstream Cyberbit ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bodoni ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Bookerly ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Breeze Sans ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Brusseline ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bulmer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cambria ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Cartier ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Chalipa ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Clearview ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Code2000 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DIN 1451 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Dubai ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| E-Ukraine ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| EasyReading ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ebrima ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Esseltub ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FE-Schrift ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FF Meta ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| FS Me ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Font Awesome ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Franklin Gothic ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Freestyle Script ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Futura ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Futuracha Pro ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Garamond ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Gorton ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Guardian Egyptian ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Highway Gothic ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Hoefler Text ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| IBM Plex ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ITC Anna ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ITC Avant Garde ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Ilica ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Johnston ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Kiran ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kochi ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LLM Lettering ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Lithos ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Lucida Grande ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Lucida Sans Unicode ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Mandatory ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Michelangelus ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Miller ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Minion ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| NPS Rawlinson Roadway ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NR Brunel ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Neutraface ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| New Gulim ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| News Gothic ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Nimbus Mono L ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Nimbus Roman No. 9 L ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Nimbus Sans ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Nokia Pure ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Nyala ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PT Fonts ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Parisine ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PragmataPro ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Product Sans ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Rail Alphabet ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Requiem ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Reqā' ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Retina ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SNV ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SST ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sabon ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Segoe ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Simplified Arabic ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Solare ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Stempel Schneidler ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Stroudley ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Surveyor ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sweden Sans ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Toronto Subway ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Trafikkalfabetet ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tratex ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tuladha Jejeg ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ubuntu Titling ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ugly Gerry ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Utopia ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| VAG Rounded ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Vercetti ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Walbaum ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Wonton ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| XITS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Yale ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Algerian ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Allegro ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| American Typewriter ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Artcraft ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Athelas ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Athens ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Auriol ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bernhard Modern ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Caledonia ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Calisto MT ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Caslon Antique ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Centaur ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cheltenham ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cholla Slab ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Clearface ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cloister ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cochin ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Concrete Roman ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Courier ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| Dante ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Deepdene ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Egyptienne ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ehrhardt ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Electra ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ellington ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Emerson ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FF Scala ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Fairfield ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Footlight ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Fournier MT ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Galliard ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Golden Type ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Goudy Old Style ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Granjon ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Hess Old Style ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Hightower Text ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Iowan Old Style ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Janson ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Joanna ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kennerley Old Style ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Koch-Antiqua ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Korinna ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Literaturnaya ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mrs Eaves ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Méridien ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Nilland ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Perpetua ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Plantin ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Rockwell ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Romain du Roi ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Scotch Roman ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Serifa ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Skeleton Antique ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Solus ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Trinité ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Triplex ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Trump Mediaeval ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Veronese ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Monticello ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Archer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Andalé Sans ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Antique Olive ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Aptos ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Architype Albers ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Architype Bayer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Architype Renner ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Architype Schwitters ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Architype Van Doesburg ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Architype van der Leck ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bank Gothic ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bauhaus ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Bernhard Gothic ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Berthold Block ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bliss ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Braggadocio ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Brandon Grotesque ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Candara ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Carter Sans ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Caslon Egyptian ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Century Gothic ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Charcoal ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Charlotte Sans ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Chicago ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Compacta ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Coolvetica ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Corbel ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dyslexie ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ecofont ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Eagle ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Erbar ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Espy Sans ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Euphemia ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Eurocrat ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FF DIN ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| FF Dax ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FF Kievit ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FF Scala Sans ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Folio ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Frutiger ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Gautami ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Geneva ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Gill Sans ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Gotham ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Goudy Sans ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Granby ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Graphik ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Gridnik ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Haettenschweiler ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Handel Gothic ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HyperFont ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ITC Kahana ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Interstate ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kabel ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Klavika ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Letter Gothic ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Lucida ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Luxi ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Lydian ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Malgun Gothic ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Manoptica ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Meiryo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Menlo ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Metro ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Microgramma ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Microsoft Sans Serif ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Microsoft YaHei ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Monaco ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Monotype Grotesque ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Motorway ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Myriad ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Neo Sans ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Neuzeit S ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Nirmala UI ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Nobel ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Nordstern ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Normal-Grotesk ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Panno ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Passata ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Permanent Headline ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Podium Sans ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Prison Gothic ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Radiant ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Red Circle ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Rotis ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Seravek ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Skia ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Semplicità ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Stereofidelic ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tasse ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Template Gothic ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tern ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Thesis ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Trade Gothic ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Twentieth Century ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| URW Grotesk ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Umbra ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Whitney ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Andreas ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Andy ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ashley Script ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Choco Cooky ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Coronet ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cézanne ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dom Casual ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FIG Script ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ITC Kristen ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ITC Zapf Chancery ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kaufmann ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kuenstler Script ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ondine ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| POP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Poetica ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sarir Script ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Vaybertaytsh ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Wiesbaden Swing ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Zapfino ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| AMS Euler ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ad Lib ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Albertus ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Amelia ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Arnold Böcklin ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Astur ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Banco ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Belwe Roman ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Civilité ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dead History ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Delphian ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Exocet ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Gabriola ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Gravura ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Grecs du roi ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Harlow ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Jim Crow ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Lo-Type ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Neuland ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Papyrus ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Peignot ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Solidaryca ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Westminster ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Willow ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Windsor ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bastard ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Breitkopf Fraktur ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Fette Fraktur ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Fletcher ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Schwabacher ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tannenberg ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Wallau ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Compatil ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Diotima ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Generis ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Slate ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Souvenir ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Traditional Arabic ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Apple Symbols ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Fodor ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| New Alphabet ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Prestige Elite ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Marlett ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MS Serif ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sylfaen ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Wingdings | 0 | 0 | 0 | 0.00 | womm | pin | leak | — |
| Chandas ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cormorant Garamond ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Creepster ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Gloria Hallelujah ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Knewave ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Work Sans ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Adinatha Tamil Brahmi ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| African Sans ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| African Serif ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ahuramzda ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Aileron ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Aksara Bali Galang ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Albertella ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Andagii ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Andron Scriptor Web ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Anonymice Powerline ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Antinoou ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Aporetic ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Average Mono ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Azonix ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BIZTER ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BLOKK Neue ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BatangChe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bhavuka ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bungee Color ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Consolas ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Creepster Caps ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Geist Serif ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Infini ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Inria ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ioskeley Mono ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Iranian Sans ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Iranian Serif ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Jaapokki ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Jeju Gothic ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Jeju Hallasan ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Jeju Myeongjo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Jetendard ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Juisee ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kaiso ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Khyay ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kimberella ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ko Pub Batang ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kokoro ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kreative Square ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LXGW Bright ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LXGW Neo ZhiSong ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LXGW NeoXiHei ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LXGW SimXiHei ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LXGW SimZhiSong ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Langdon ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LanguageGeek Aboriginal Sans Serif ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Leland ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Lexica Ultralegible ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Libron ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Liga Comic Mono ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Literation Mono ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Meltho ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| N-Gage ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sorts Mill Goudy TT ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PalemonasMUFI ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Pixel Code ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SF Mono ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Amiga ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Atarist ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| TW-Kai ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TW-Sung ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CNS11643 Kai ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CNS11643 Sung ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| cwTeX Kai ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| cwTeX Ming ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| cwTeX FangSong ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Droid Fallback ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Eeyek ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Lklug ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Manchufont ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MMCedar ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Monlam ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Nafees ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Nakula ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sil Andikanewbasic ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AnjaliOldLipi ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dyuthi ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Karumbi ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Keraleeyam ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Meera ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Rachana ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RaghuMalayalamSans ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Suruma ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Uroob ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TAMu ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TSCu ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Topaz Unicode ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Umeplus ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Umeplus Cl ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PakType ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Caslon ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Didot ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| National Trust ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Trajan ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| University of California Old Style ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| WenQuanYi ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Zawgyi ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Bembo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bookman ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Catull ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Constantia ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Copperplate Gothic ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Friz Quadrata ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ITC Benguiat ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Palatino ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Taigi Unicode ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Beton ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Karnak ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Memphis ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Agency FB ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Akzidenz-Grotesk ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Avenir ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Britannic ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Eurostile ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Optima ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Univers ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Brush Script ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Broadway ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Curlz ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Zapf Dingbats ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Jokerman ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Malabar ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ITC Officina ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Fixedsys ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Hobo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Microsoft JhengHei ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kochi Mincho ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Adobe Jenson Pro ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Bell ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Universal Typeface Experiment ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): Content (counts said npe, now heisenbug), Inspiration (counts said leak, now heisenbug), Share (counts said leak, now heisenbug), Train (counts said npe, now heisenbug), Network (counts said npe, now heisenbug), System (counts said npe, now heisenbug)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none


## Precision sample

20/20 sampled answers are members (100%); 20/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-11-30 05:09 UTC by scripts/bank/pipeline.py. Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/typeface.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- 1 aliases claimed by two candidates were kept on one only: MPlus (of M PLUS 1, kept by M+)
- Bit Flip / Works on my machine PINNED BY AN LLM (Adobe Blank; Wingdings): the owner vets them

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 4577, pass B kept 4801 of 6525 harvested lines |
| obvious coverage | PASS | 31/31 obvious answers accepted; skipped: Garamond (its names match 2 different answers); San Francisco (its names match 2 different answers); Roboto (its names match 2 different answers); Ubuntu (its names match 2 different answers); Courier New (its names match 2 different answers) |
| head recall | PASS | 68/78 real probe answers playable (87%); 0 Inbox-only, 10 added to the Inbox; misses: Berkeley Mono, Cooper Black, Old English Text, Snell Roundhand, Caflisch Script, MS Sans Serif, VGA, Tamsyn, Unscii, Px437 (design/recall/typeface-probe.md) |
| link coverage | WARN | 460/2722 answers have an article (67 found now) (17%); score.py looks up the rest itself |
| precision | PASS | 20/20 sampled answers are members (100%), 20/20 with acceptable tier |
| answer count | PASS | 2722 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 1 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 17 | 17 |
| Works on my machine | 1 | 0 |
| Null pointer exception | 74 | 74 |
| Memory leak | 139 | 139 |
| Race condition | 432 | 432 |
| Heisenbug | 2058 | 2058 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 19.

Source gaps (report only, adopting a source is the owner's call): 10 listed answers the bank lacks; 12 proposed sources exist (design/source-audit/typeface.md).

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## typeface
_Name a font or typeface_

Works on my machine:
- [ ] Proggy Clean
- [ ] Terminus
- [ ] Iosevka
- [ ] ProFont
- [ ] Are You Serious
- [ ] Annie Use Your Telescope
- [ ] Anonymous Pro
- [ ] Atkinson Hyperlegible
- [ ] Cantarell
- [ ] Diplomata
- [ ] Glass Antiqua
- [ ] Cormorant Unicase
- [ ] Fira Code
- [ ] Cinzel
- [ ] Cascadia Code
- [ ] Inconsolata
- [ ] JetBrains Mono
- [ ] Libre Baskerville
- [ ] Lobster
- [ ] Indie Flower
- [ ] Monoton
- [ ] Nosifer
- [ ] MedievalSharp
- [ ] Noto Sans Cuneiform
- [ ] Nothing You Could Do
- [ ] Noto Sans Runic
- [ ] Orbitron
- [ ] Press Start 2P
- [ ] Pacifico
- [ ] Permanent Marker
- [ ] Silkscreen
- [ ] Special Elite
- [ ] Redacted
- [ ] VT323
- [ ] Victor Mono
- [ ] Wittgenstein
- [ ] Andale Mono
- [ ] Bitstream Vera Sans Mono
- [ ] Computer Modern
- [ ] Comic Neue
- [ ] Departure Mono
- [ ] Cutive Mono
- [ ] Hack
- [ ] Gentium
- [ ] Everson Mono
- [ ] Last Resort
- [ ] Ligature Symbols
- [ ] Libertinus Serif
- [ ] Linux Libertine
- [ ] Manufacturing Consent
- [ ] Luckiest Guy
- [ ] Nixie One
- [ ] Mononoki
- [ ] Ostrich Sans
- [ ] Over the Rainbow
- [ ] Original Surfer
- [ ] OpenDyslexic
- [ ] Rock Salt
- [ ] Playfair Display
- [ ] Roboto Mono
- [ ] Times Newer Roman
- [ ] Webdings
- [ ] xkcd
- [ ] OCR-B
- [ ] OCR-A
- [ ] Atarist
- [ ] Glasstty
- [ ] Unifont
- [ ] Proggy
- [ ] Fraktur
- [ ] Zapfino
- [ ] Sabon
- [ ] Wingdings
- [ ] Papyrus
- [ ] other: 

Bit Flip:
- [ ] IBM 3270
- [ ] Big Blue Terminal
- [ ] Gohu
- [ ] Daddy Time Mono
- [ ] Heavy Data
- [ ] Abyssinica SIL
- [ ] Annapurna SIL
- [ ] Betania Patmos GDL
- [ ] Caladea
- [ ] Alkatra
- [ ] Coral Pixels
- [ ] DotGothic16
- [ ] Dokdo
- [ ] Diplomata
- [ ] Fondamento
- [ ] Gideon Roman
- [ ] IM Fell English
- [ ] Jacquarda Bastarda 9
- [ ] Libre Barcode 39
- [ ] Luxurious Roman
- [ ] Herr Von Muellerhoff
- [ ] Goudy Bookletter 1911
- [ ] Micro 5
- [ ] Mouse Memoirs
- [ ] Nothing You Could Do
- [ ] Micro 5 Charted
- [ ] Major Mono Display
- [ ] Nixie One
- [ ] Noto Traditional Nushu
- [ ] Odor Mean Chey
- [ ] Ponomar
- [ ] Passions Conflict
- [ ] Palette Mosaic
- [ ] Rum Raisin
- [ ] Swanky and Moo Moo
- [ ] Sixtyfour Convergence
- [ ] Sonsie One
- [ ] Yarndings 20
- [ ] Yuji Hentaigana Akebono
- [ ] Trochut
- [ ] Walter Turncoat
- [ ] Yarndings 12
- [ ] Vast Shadow
- [ ] Adobe Blank
- [ ] Ac437
- [ ] Aboriginal Serif
- [ ] Cozette
- [ ] Digohweli Old DO
- [ ] Chokokutai
- [ ] Bytesized
- [ ] Digital Numbers
- [ ] GNU Unifont
- [ ] Envy Code R
- [ ] FreeMonoTengwar
- [ ] Ezra SIL
- [ ] Junicode
- [ ] Kikai Chokoku JIS
- [ ] Kaisei HarunoUmi
- [ ] Last Resort
- [ ] Lexica Ultralegible
- [ ] Mozilla Headline
- [ ] Miltonian Tattoo
- [ ] Mountains of Christmas
- [ ] Mr Dafoe
- [ ] Nebula Sans
- [ ] Nacelle
- [ ] Nuosu SIL
- [ ] Otomanopee One
- [ ] Oranienbaum
- [ ] ProggyCleanTT
- [ ] Pigmo 00
- [ ] Redacted Script
- [ ] Ricty Diminished
- [ ] Tengwar Telcontar
- [ ] Spleen
- [ ] Tamzen
- [ ] Sorts Mill Goudy
- [ ] Typographer Woodcut Initials One
- [ ] sketchybar-app-font
- [ ] Zx Gamut
- [ ] DSEG
- [ ] Atarist
- [ ] Atarismall
- [ ] Creep
- [ ] Schraubenkiste
- [ ] Sixtyfour
- [ ] Tomsontalks
- [ ] Topaz Unicode
- [ ] Vaybertaytsh
- [ ] Wiesbaden Swing
- [ ] Dead History
- [ ] Etaoin shrdlu
- [ ] Sans forgetica
- [ ] Chicago
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 34 |
| harvest | done | 2 |
| filter | done | 554 |
| compare | done | 0 |
| escalate | done | 508 |
| merge | done | 143 |
| aliases | done | 160 |
| recall | done | 14 |
| links | done | 1 |
| precision | done | 15 |
| search | done | 65 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-01 03:11 UTC (Sonnet; precision check 9/10; flagged (stayed in the Inbox): Bell (Bare 'Bell' is a shortened prefix shared by distinct faces (Bell Centennial, Bell Gothic, Bell MT), not one family name. The Wikipedia hit is a namesake. Tier is also too deep for Bell MT, which is widely known.))

- Accepted into their suggested tiers as (auto), no source names them (16): N-Gage, Go, Monlam, Nafees, Noto, Kochi Mincho, Adobe Jenson Pro, Berkeley Mono, Cooper Black, Old English Text MT, Snell Roundhand, Caflisch Script, MS Sans Serif, VGA, Tamsyn, Unscii.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/typeface.md: 0.
- Left for you in the Inbox: 3 (3 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 05:13 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (219): City, Bell, Aldus, Apple Chancery, Benguiat Gothic, Berlin Sans FB, Bookshelf Symbol 7, Candida, Cloister Black, DejaVu Serif, Droid Sans, Droid Serif, FreeSans, Freight, French Script, Kristen ITC, Kruti Dev, Liberation Serif, Lucida Blackletter, Lucida Bright, Lucida Handwriting, Lucida Math, MS Gothic, MS Mincho, Melior, Meta, Monotype Corsiva, Porson, Proxima Nova, Rotis Semi Serif, Schadow, Segoe Script, Segoe UI Symbol, Shruti, SimHei, SimSun, Theano Didot, Thesis Sans, Theuerdank Fraktur, Tibetan Machine Uni, Vera Sans, Vera Serif, Zapf Humanist 601, Academy Engraved, Adelle Sans, Aharoni, Al Bayan, Aldhabi, Andalus, Angsana New, AngsanaUPC, Aparajita, Apple Braille, Apple Casual, Apple Garamond, Apple Gothic, Apple LiGothic, Apple LiSung, Apple Myungjo, AquaKana, Arabic Typesetting, Arial Hebrew, Arial Nova, Ayuthaya, Bahnschrift, Bauhaus 93, BiauKai, Big Caslon, Bodoni 72, Book Antiqua, Browallia New, BrowalliaUPC, Canela, Century Schoolbook, Chalkboard, Chalkduster, Charcoal CY, Plantagenet Cherokee, Code2001, Cooper, Copperplate, Cordia New, CordiaUPC, Corsiva Hebrew, DFKai-SB, DaunPenh, David, DecoType Naskh, DengXian, DilleniaUPC, DokChampa, Domaine, Druk, Estrangelo Edessa, EucrosiaUPC, Euphemia UCAS, FangSong, Founders Grotesk, FrankRuehl, FreeMono, FreesiaUPC, Gadugi, Geeza Pro, Gill Sans Nova, Gisha, Goudy Stout, Helvetica CY, Helvetica Neue, Herculanum, Hiragino Mincho Pro, Segoe MDL2 Assets, ITF Devanagari, InaiMathi, Ink Free, IrisUPC, Iskoola Pota, JasmineUPC, Javanese Text, KaiTi, Kaiti SC, Kalinga, Kartika, Khmer UI, KodchiangUPC, Kohinoor Devanagari, Kokila, Krungthep, Kufi Standard GK, Lao UI, Latha, Leelawadee, Leelawadee UI, Levenim MT, LiHei Pro, LiSong Pro, LilyUPC, Lucida Console, Lucida Sans, Luminari, MS PGothic, MS PMincho, MS UI Gothic, MV Boli, Magneto, Mangal, Marker Felt, Microsoft Himalaya, Microsoft New Tai Lue, Microsoft PhagsPa, Microsoft Tai Le, Microsoft Uighur, Microsoft Yi Baiti, Minchō, MingLiU, MingLiU_HKSCS, Miriam, Miriam Fixed, Monaco CY, Mongolian Baiti, MoolBoran, Mshtakan, Myanmar Text, Myriad Arabic, NK57 Monospace, NSimSun, Nadeem, Narkisim, New Tai Lue, News Gothic MT, Noteworthy, OCR-A Extended, Operator Mono, Osaka, PC Myungjo, Produkt, Publico, Raavi, SST Typewriter, STFangsong, STHeiti, STKaiti, STSong, STIX Fonts, Sakkal Majalla, Sanskrit Text, Savoye LET, Segoe Fluent Icons, Segoe Print, Segoe UI Emoji, Segoe UI Historic, Segoe UI Mono, Segoe UI Variable, Shin Myungjo Neue, Shonar Bangla, Shree Devanagari 714, SignPainter, Silom, Sitka, Squarish Sans CT, Superclarendon, Thonburi, Times CY, Titus Cyberbit Basic, Trattatello, Tunga, UD Digi Kyokasho, Urdu Typesetting, Utsaah, Vani, Verdana Pro, Vijaya, Vrinda, Yu Gothic, Yu Mincho, Zurich, Agate, American Scribe, Jung Gothic, New Peninim.
- Folded into an existing answer as an alias (6): Perpetua Greek -> Perpetua, Source Sans Pro -> Source Sans 3, Wingdings 3 -> Wingdings, Baskerville MT -> Baskerville, Franklin Gothic Medium -> Franklin Gothic, Free UCS Outline Fonts -> FreeFont.
- Rejected to design/inbox-rejected/typeface.md: 0.
- Left for you in the Inbox: 13 (13 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 11:20 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (147): Px437, Cambria Math, Gill Sans Schoolbook, Hiragino Mincho ProN, MingLiU-ExtB, Monotype LingWai Medium, Arial Rounded MT Bold, BiauKaiTC, Blackmoor LET, Bodoni 72 Oldstyle, Bodoni 72 Smallcaps, Bodoni Ornaments, Bookman Old Style, Bordeaux Roman LET, Bradley Hand, Braganza, Brill, Cambay Devanagari, Canela Deck, Century Schoolbook Monospace, Chalkboard SE, Computer Modern Typewriter, DIN, Dash Practice, Dear Joe Four, Devanagari MT, Devanagari Sangam MN, Domaine Display, Druk Wide, Fakt Slab Stencil Pro, Farah, Farisi, Forgotten Futurist, GB18030 Bitmap, Geneva CY, Grantha Sangam MN, Graphik Compact, Gujarati MT, Gujarati Sangam MN, GungSeo, Gurmukhi MN, Gurmukhi MT, Gurmukhi Sangam MN, Hannotate SC, Hannotate TC, HanziPen SC, HanziPen TC, Heiti SC, Heiti TC, Hiragino Kaku Gothic Pro, Hiragino Kaku Gothic ProN, Hiragino Kaku Gothic Std, Hiragino Kaku Gothic StdN, Hiragino Maru Gothic Pro, Hiragino Maru Gothic ProN, Hoefler Text Ornaments, Jazz LET, Kailasa, Kaiti TC, Kannada MN, Kannada Sangam MN, Khmer MN, Khmer Sangam MN, Kohinoor Telugu, Kokonor, Koufi Abjadi, Lahore Gurmukhi, Laimoon, Lantinghei SC, Lao MN, Lao Sangam MN, LingWai SC, LingWai TC, Maku, Malayalam MN, Malayalam Sangam MN, Marion, Microsoft JhengHei UI, Microsoft YaHei UI, MingLiU_HKSCS-ExtB, Mishafi Gold, Mishafi, Mona Lisa Solid ITC TT, Monotype Twentieth Century, Myanmar MN, Myanmar Sangam MN, NISC GB18030, Neue Haas Grotesk Text Pro, New Peninim MT, Nom Na Tong, Noto Sans Zawgyi, Noto Serif Hmong Nyiakeng, October Compressed, Oriya MN, Oriya Sangam MN, Osaka-Mono, PSL Ornanong Pro, Party LET, PilGi, PortagoITC TT, Princetown LET, Quotes Caps, Quotes Script, Raanana, Raya, STIXGeneral, STIX Integrals D, STIX Integrals Sm, STIX Integrals Up, STIX Integrals UpD, STIX Integrals UpSm, STIX Non-Unicode, STIX Size Five Sym, STIX Size Four Sym, STIX Size One Sym, STIX Size Three Sym, STIX Size Two Sym, STIX Variants, STXihei, Sama Devanagari, Sama Gujarati, Sama Gurmukhi, Sama Kannada, Santa Fe LET, Sathu, Sauber Script, SchoolHouse Cursive B, SchoolHouse Printed A, Sinhala MN, Sinhala Sangam MN, Sukhumvit Set, Synchro LET, Tai Le, Tamil MN, Tamil Sangam MN, Telugu MN, Telugu Sangam MN, The Hand Serif, Tw Cen MT, Weibei SC, Weibei TC, Xingkai SC, Xingkai TC, Yaziji, Yu Kyokasho, Yu Kyokasho Yoko, Yuanti SC.
- Folded into an existing answer as an alias (2): SignPainter-HouseScript -> SignPainter, Skia Regular 13.0d1e54 -> Skia.
- Rejected to design/inbox-rejected/typeface.md: 165.
- Left for you in the Inbox: 114 (113 unsure, 0 titles to name, 1 clash with a tiered name).

### 2026-12-07 20:32 UTC (Sonnet; precision check 7/9; flagged (stayed in the Inbox): Humanist 521 (Source line is a fragment ('and clones like Humanist 521'); Humanist 521 is a Bitstream Gill Sans clone, but the listed answer is a prose fragment and the name is a clone/alias of Gill Sans.); IBM MDA (Listed under monospaced typefaces, but it is the IBM Monochrome Display Adapter's hardware text-mode font, a display adapter rather than a named typeface family; weak as a typeface answer.))

- Accepted into their suggested tiers as (auto), no source names them (6): Rotunda, Antiqua, Amar Nastaleeq, Frank-Rühl, Hiragino, MathTime.
- Folded into an existing answer as an alias (9): Forgotten Futurist Bold Italic 13.0d1e3 -> Forgotten Futurist, Forgotten Futurist Italic 13.0d1e3 -> Forgotten Futurist, Forgotten Futurist Regular 13.0d1e3 -> Forgotten Futurist, Forgotten Futurist Shadow 13.0d1e3 -> Forgotten Futurist, Papyrus Condensed -> Papyrus, Sama Kannada Medium 20.0d1e2 -> Sama Kannada, Sama Kannada Regular 20.0d1e2 -> Sama Kannada, Sama Kannada SemiBold 20.0d1e2 -> Sama Kannada, Yu Mincho +36p Kana -> Yu Mincho.
- Rejected to design/inbox-rejected/typeface.md: 34.
- Left for you in the Inbox: 71 (70 unsure, 0 titles to name, 1 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 01:36 UTC (Sonnet; its 25 unsure to Opus, which answered 25; precision check 7/10, second sample 7/10; below 90%: every accepted line reviewed (19 more, 4 more flagged); flagged (stayed in the Inbox): October (The source line is a specific style (October Compressed Telugu Hairline), not a family; the bare name 'October' is a common word and the Wikipedia article is a namesake. Not supported as a typeface name.); Hei Regular 13.0d1e4 (Includes a version string and the weight 'Regular'; the family is 'Hei', and a single weight is not its own answer.); Capitals 13.0d1e2 (The name includes a version string; the base family is 'Capitals', which should be listed instead. This entry is a variant spelling of that name.); HeadLineA Regular 13.0d3e1 (Includes a weight and version string; the family name is HeadLineA, so this exact answer is a style and version variant, not a family name.); Kai Regular 13.0d1e2 (Includes a weight and version string; the family is Kai, so this exact answer is a style and version variant, not the family name.); Al Rafidain Al Fanni 18.0d1e1 (Apple support line with version suffix; the family is Al Rafidain Al Fanni, so this is a version variant of the name and not a clean entry.); Asphalt Medium 13.1d1e1 (Name includes a weight and version number; it is a style of the Asphalt family, so this is not a family name.); IBM MDA (IBM MDA is a display adapter (the Wikipedia article is about the hardware), though the list of monospaced typefaces names the font of its text mode. As a font name it is hardware-derived and not a typeface people call by that name, so it does not count.); Journal Sans New Inline 13.0d4e1 (The listed name includes the version suffix 13.0d4e1, which is not part of a font name. The family itself would be Journal Sans New, with Inline a style, so this entry is a variant and not a clean answer.); Galvji 14.0d1e3 (The listed name includes the version suffix, so it is a variant spelling of the base name Galvji and not a clean answer. Galvji itself is a real Gujarati font.))

- Accepted into their suggested tiers as (auto), no source names them (28): SimSun-ExtB, SimSun-ExtG, Koren, Al Nile, Apple Braille Outline 6 Dot, Apple Braille Outline 8 Dot, Apple Braille Pinpoint 6 Dot, Apple Braille Pinpoint 8 Dot, Apple SD Gothic Neo, Arial Hebrew Scholar, Arial Narrow, Arima Koshi, Arima Madurai, BM DoHyeon, BM HANNA 11yrs old, BM HANNA Air, BM HANNA Pro, BM JUA, BM KIRANGHAERANG, BM YEONSUNG, Balega, Bangla MN, Bangla Sangam MN, Basra, Beirut, BiauKaiHK, BlairMdITC TT, Dear Joe Four Small.
- Folded into an existing answer as an alias (1): Baloo Bhaijaan -> Baloo Bhai 2.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/typeface.md: 1.
- Left for you in the Inbox: 41 (40 unsure, 0 proposed aliases, 0 titles to name, 1 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 06:06 UTC (Sonnet; its 1 unsure to Opus, which answered 1; precision check 3/4; flagged (stayed in the Inbox): Textura (Textura is a style of blackletter, a category of type, not a single named family; no source names it as a typeface.))

- Accepted into their suggested tiers as (auto), no source names them (3): Chiller, Edwardian Script, Topaz.
- Folded into an existing answer as an alias (1): Inai Mathi -> InaiMathi.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/typeface.md: 0.
- Left for you in the Inbox: 41 (41 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 22:00 UTC (Sonnet; its 297 unsure to Opus, which answered 254; precision check 9/10; flagged (stayed in the Inbox): 28 Days Later (A film title, not a typeface; no source lists it as a font.))

- Accepted into their suggested tiers as (auto), no source names them (539): Airbnb Cereal, Amazon Ember, Aniron, Antykwa Toruńska, Apercu, Atlas Grotesk, Avara, BBC Reith, Basteleur, Bera Mono, Bleeding Cowboys, Bottleneck, Calibre, Cartograph CF, Chirp, Chopin Script, Circular, Comic Code, Countdown, Dank Mono, Dina, Fluxisch Else, Frankfurter, GT America, GT Walsheim, Gigi, Grandview, Happy Times at the IKOB, Harry P, Intel Clear, Iwona, Karrik, kpfonts, Kurier, MiSans, Minecraftia, MonoLisa, Netflix Sans, Phosphate, PingFang, Pricedown, Pump, Ravie, Ringbearer, SamsungOne, Seaford, Sharp Grotesk, Shatter, Skeena, Star Jedi, Sun 12x22, Söhne, Tenorite, Terminal Grotesque, Tiempos, Uber Move, Venturis ADF, Viner Hand ITC, Waltograph, YouTube Sans, A Picture Alphabet, ALM Fixed, Abadi, Academicons, Acorn Initials, Adforn, Algol Revived, Allrunes, Almanac MT, American Uncial, Ann Stone, Aptos Mono, Aptos Serif, Arabic Transparent, Arev, Arial Nova Condensed, Arial Rounded MT, Arsenal Math, Art Nouveau Caps, Art Nouveau Initialen, Artificial Uncial, Astro, Augie, Augsburger Initials, Auncial, Aurical, Auriocus Kalligraphicus, Avenir Next LT Pro, BBding, Bartel Chess Fonts, Baskervald ADF, Baskervald X, Baskerville Old Face, Baskerville Punch, BaskervilleF, Bbm, Bbold, Bboldx, ITC Beesknees, Belleek, Bera, Bera Sans, Bera Serif, Berenis ADF, Bernard MT Condensed, Beuron, Bickley Script, Biome, Blackadder ITC, Bodoni MT Poster Compressed, Boisik, Bon Apetit MT, Boondox, Boucherie Block, Bradley Hand ITC, BriemScript, CBcoptic, CJHebrew, Computer Modern Bright, CM-LGC, CM-Super, Capital Baseball, Cariadings, Carolingan Miniscules, Carolmin, Carrick Caps, Castellar, Casyl, Cavolini, CFR-LM, Chamberi Super Display, Cheq, Chess, Cirth, Clara, Classico, CM Unicode, Cmastro, CMCyr, CM Fraktur, Cochocib Script Latin Pro, Colonna MT, Concrete, Contemporary Brush, Courier 10 Pitch BT, Covington, Crimson, Cyklop, Cyrillic Modern, DSSerif, Dancers, Day Roman, Daytona, Decadence, Desdemona, Deutsche Normalschrift, Devicon, Dice, DictSym, Directions MT, Domitian, Doublestroke, Dürer, DutchCal, EC, ETbb, Early Gothic, Ecc, Eckmann, Edda, Edwardian Script ITC, Egothic, Eiad, Eichenlaubinitialen, Electrum ADF, Elephant, Elvish, Engravers MT, Engwar, Enviro, Epi-Olmec, Epigrafica, Eras ITC, Erewhon, Ethiop, Etruscan, Fandol Braille, Fbb, FdSymbol, Felix Titling, Fetamont, Fine Hand, Fira Sans Math, Fixed Miriam Transparent, Flexure, FoekFont, Fonetika, Forte Forward, Fourier, Frcursive, Frederika2016, French Script MT, Frimurer, Fundus-startrek, GFS Bodoni, GFS Neohellenic Math, GNU FreeFont Sans, GNU FreeFont Serif, Gandhi Serif, Garamond Libre, Garamond MT, Glonti, Gloucester, Go Fonts, Gothic Textura Prescius, Gothic Textura Quadrata, Gotik, Gotische Initialen, Goudy Initials, Goudy Type, Gradl, Grandview Display, Greek4cbc, Greek6cbc, Green Point, Guest Book, HG Gothic E, HG Maru Gothic M-PRO, HG Mincho E, HG Soei Kakugothic UB, HV-Math fonts, Hadassah Friedlaender, Half Uncial, Harrington, Helmholtz-Ellis JI Notation, Hershey Old English, Heuristica, Hmtrump, Holidays MT, IPAex, ifsym, Imprint MT Shadow, Informal Roman, Insular Majuscule, Insular Minuscule, Intimacy, Investors, Izhitsa, JD, Jablantile, Jana Skrivana, Juice ITC, Jumble, KIXfont, Karta, Kdgreek, Kerkis, Kermit, Keystrokes MT, Kigelia, Kinigstein Caps, Kino MT, Klinz, Knitting, Knot, Konanur Kaps, Kung Fu QT [OTF or TTF only], Kurier [OTF or TTF available], LCD, LX Fonts, Latin Modern Mono Proportional, Latin Modern Mono Z, Latin Modern Mono, Latin Modern Roman, Latin Modern Sans Extended, Latin Modern Sans, Levy-font, Lfb, Libre Caslon, Libris ADF, LinguisticsPro, Logix, Lucida Bright Math, Lucida Calligraphy, Lucida Fax, Lucida Sans Typewriter, Lukas Svatba, Luxi Mono, LydType, MFB Oldstyle, MLModern, MS LineDraw, MS Outlook, MS Reference, MS Reference Sans Serif, MT Extra, Maiandra GD, Malvern, Map Symbols, MarVoSym, Mathabx, Matisse ITC, Matura MT Script Capitals, Mbboard, McZee, Mead Bold, Metsymb, Microsoft GothicNeo, Minion Web, MintSpirit, MnSymbol, Modern Love, Modern No. 20, Monotype Sorts, Morris Initialen, Movieola, Mystical Woods Rough Script, Mystical Woods Smooth Script, Necker, New Caledonia, New PX, New TX, New TXTT, Niagara, Niagara Engraved, Niagara Solid, Niceframe, Nimbus 15 Mono Narrow, Nimbus 15 Serif, Nirmala Text, Nouveau Drop Caps, OCR-B-Digits, Obyknovennaya Novaya, Okuda, Old Latin, Oldprsn, Onyx, PMingLiU, PX Fonts, Pacioli, Palace Script MT, Pandora, Parade, Parchment, Parsinevis, Parties MT, Pepita MT, Perpetua Titling MT, Peter Vanroose Script, Phaistos, Phosphor Icons, PigPen, Piltdown QT, Placard Condensed, Playbill, Pookie, Poor Richard, Posterama, Pristina, Protosem, Punk, Punk Nova, QT AgateType, QT Ancient Olive, QT Antique Post, QT Arabian, QT Arnie B, QT Artiston, Bodoni Poster, QT Cascadetype [OTF or TTF only], QT Caslan Open [OTF or TTF only], QT Caslan [OTF or TTF only], QT Casual [OTF or TTF only], QT Chancery Type [OTF or TTF only], QT Chicagoland [OTF or TTF only], QT Claytablet [OTF or TTF only], QT Cloistered Monk [OTF or TTF only], QT Coronation [OTF or TTF only], QT Deuce [OTF or TTF only], QT Doghaus [OTF or TTF only], QT Dublin Irish, QT Era Type, QT Eurotype, QT Floraline, QT Florencia, QT Fraktur, QT Frank, QT Friz Quad, QT Future Poster, QT Future, QT Garomand, QT Ghoul Face, QT Graph Lite, QT Graveure, QT Greece, QT Handwriting, QT Heidelberg Type, QT Hoboken, QT Howard Type, QT Impromptu, QT Jupiter, QT Kooper, QT Korrin, QT Lautrec Type, QT Letter Goth, QT Linoscroll, QT Linostroke, QT London Scroll, QT Magic Marker, QT Merry Script, QT Military, QT OK Corral, QT Old Goudy, QT Optimum, QT Palatine, QT Pandora, QT Paris France, QT Peignoir, QT Pristine, QT Robotic 2000, QT San Diego, QT School Century, Quire Sans, Rage Italic, Ralph Smith's Formal Script, Ransom, Rastanty Cortez, RefSpecialty, Rod, Rojud, Roman Rustic, Romande ADF, Romantik, Rothenburg Decorative, Royal Initialen, Rune, Runic, Runic MT Condensed, Ruscap, Rustic, STCaiyun, STEP, STHupo, STXingkai, STXinwei, STZhongsong, SVRsymbols, Sabon Next LT, Sagona, San Remo, Sarabian, Sauter, ScholaX, Schulausgangsschrift, Schwell, Script MT, Segoe Chess, Semaphor, Shobhika, Showcard Gothic, Signs MT, Simfon, Skak, Skeena Indigenous, Skeetch, Slabikar, Snap ITC, Source Serif Pro, Spankys Bungalow, Speak Pro, Splentinex, Sports MT, Square Capitals, Srune, StarFont, Starburst, Staves, Sticks Too, St Mary Road, Sütterlin, TeX Gyre Bonum Math, TeX Gyre DejaVu Math, TH SarabunPSK, TIPA, TM-Math fonts, TW Cal 14, TX Fonts, TXTT, Tall Paul, Tapir, Teen Spirit, Tempo Grunge, Tempora, Tempus Sans ITC, Tengwar, The Hand, The Serif Hand, Theano Old Style, Tisa Offc Serif Pro, Trade Gothic Next, Transport MT, Typicons, Typographer Caps, UM Typewriter, URW A030, URW Antiqua, URW Chancery, URW Garamond, URW Gothic, URW Palladio, URW Schoolbook L, URW-Grotesq, Ugarite, Uncial, Universa, Vacation MT, Verdana Ref, Vereinfachte Ausgangsschrift, Vicentino, Vivaldi, Vixar ASCI, Vladimir Script, Wadalab, Walbaum Display, Walbaum Heading, Walbaum Text, Wasy, Webster, Wide Latin, wncyr, Wsuipa, XCharter, Yannisgr, Yfrak, Ygoth, Yinit, Zallman Caps, IM Fell Flowers, Österreichische Schulschrift.
- Folded into an existing answer as an alias (55): IBM VGA -> VGA, Aptos Display -> Aptos, Aptos Narrow -> Aptos, Awami -> Awami Nastaliq, CM Pica -> Computer Modern, Cmgraded -> Computer Modern, Comic Neue Angular -> Comic Neue, Computer Modern Dunhill Roman -> Computer Modern, Computer Modern Funny Roman -> Computer Modern, Computer Modern Gray -> Computer Modern, Computer Modern Outline -> Computer Modern, Computer Modern Roman Fibonacci -> Computer Modern, Computer Modern Sans Serif -> Computer Modern, Computer Modern Sans Serif Outline -> Computer Modern, Computer Modern Sans Serif Quotation -> Computer Modern, Computer Modern Teletype -> Computer Modern, Computer Modern Teletype Quotation -> Computer Modern, Computer Modern Typewriter Proportional -> Computer Modern, DejaVu Sans Condensed -> DejaVu Sans, DejaVu Serif Condensed -> DejaVu Serif, Dotum & DotumChe -> Dotum, EB Garamond Decorative Initials -> EB Garamond, EB Garamond Maths -> EB Garamond, Euler VM -> AMS Euler, Footlight MT Light -> Footlight, GFS Artemisia with Euler math -> GFS Artemisia, Gelasiomath -> Gelasio, Gentium-original -> Gentium Book Plus, Gentium SIL -> Gentium Book Plus, Gentium-tug -> Gentium Book Plus, Gill Sans MT Condensed -> Gill Sans, Gill Sans Nova Cond -> Gill Sans Nova, Inconsolata Nerd Font -> Inconsolata, LH -> Computer Modern, LibertineGC -> Linux Libertine, Magra [OTF or TTF available] -> Magra, MingLiU_MSCS -> MingLiU, MingLiU_MSCS-ExtB -> MingLiU, OldStandardT1 -> Old Standard, Pagella -> TeX Gyre Pagella, Pennstander-otf -> Pennstander, Poltawski -> Poltawski Nowy, Rockwell Condensed -> Rockwell, Simplified Arabic Fixed -> Simplified Arabic, Sitka Banner -> Sitka, Sitka Display -> Sitka, Sitka Heading -> Sitka, Sitka Small -> Sitka, Sitka Subheading -> Sitka, Sitka Text -> Sitka, Noto Sans South Arabian -> Noto Sans Old South Arabian, TeX Gyre Math Schola -> Schola Math, TeX Gyre Math Termes -> Termes Math, Tw Cen MT Condensed -> Tw Cen MT, URW Arial -> Arial.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/typeface.md: 133.
- Left for you in the Inbox: 177 (177 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:12 UTC (Sonnet; its 4 unsure to Opus, which answered 4; precision check 8/10, second sample 8/9; below 90%: every accepted line reviewed (0 more, 0 more flagged); flagged (rejected): Abbie QT [OTF or TTF only] (Listed on TUG FontCatalogue, but the name carries a file-format annotation; a malformed variant of 'Abbie QT', which should be the entry.); Venturis ADF Old [OTF or TTF available] (Listed on TUG FontCatalogue, but the name carries a file-format annotation; a malformed variant of 'Venturis ADF Old', which should be the entry.); Venturis ADF Sans [OTF or TTF available] (The catalogue shows the family is real, but this entry name carries a format-availability note; it should be re-entered as 'Venturis ADF Sans'.))

- Accepted into their suggested tiers as (auto), no source names them (16): Baroque Initials, Miama Nueva, Missaali, QT Slogantype, QT Snow Caps, QT Story Time Caps, QT Techtone, QT Theatre, QT Time Outline, QT Tumbleweed, QT USA Uncial, QT Vaga Round, QT West End, Theano Modern, URW Classico, Weise QT.
- Folded into an existing answer as an alias (65): Bierstadt Display Bold -> Aptos, Bierstadt Display Regular -> Aptos, European Computer Modern Dunhill Roman -> Computer Modern, European Computer Modern Funny Roman -> Computer Modern, European Computer Modern Sans Serif -> Computer Modern, European Computer Modern Sans Serif Quotation -> Computer Modern, European Computer Modern Teletype -> Computer Modern, European Computer Modern Teletype Quotation -> Computer Modern, European Computer Modern Typewriter Proportional -> Computer Modern, European Computer Modern -> Computer Modern, New Computer Modern Roman -> Computer Modern, New Computer Modern Sans Serif -> Computer Modern, New Computer Modern Typewriter -> Computer Modern, Rockwell Nova Condensed -> Rockwell, Venturis ADF No2 [OTF or TTF available] -> Venturis ADF, Phosphate Inline -> Phosphate, Phosphate Solid -> Phosphate, Abadi MT -> Abadi, Auncial-new -> Auncial, Carolmin-t1 -> Carolmin, Dürer Informal -> Dürer, Dürer Sans Serif -> Dürer, Dürer Typewriter -> Dürer, Eiad Concrete -> Eiad, Eiad Sans Serif -> Eiad, Eiad Typewriter -> Eiad, Erewhon Math -> Erewhon, Fira Math -> Fira Sans Math, FourierNC -> Fourier, French Cursive -> Frcursive, Garamond Expert with Math Design -> Garamond Libre, Garamond Expert with NewTX Math -> Garamond Libre, Garamond-Math -> Garamond Libre, Garamondx -> Garamond Libre, Gloucester MT Extra Condensed -> Gloucester, GoSans -> Go Fonts, HGP Gothic E -> HG Gothic E, HGP Mincho E -> HG Mincho E, HGP Soei Kakugothic UB -> HG Soei Kakugothic UB, HGS Gothic E -> HG Gothic E, HGS Mincho E -> HG Mincho E, HGS Soei Kakugothic UB -> HG Soei Kakugothic UB, KP Monospaced [OTF or TTF available] -> kpfonts, KP Sans-Serif [OTF or TTF available] -> kpfonts, KP Serif [OTF or TTF available] -> kpfonts, Modern Love Caps -> Modern Love, Modern Love Grunge -> Modern Love, Niceframe-type1 -> Niceframe, PMingLiU-ExtB -> PMingLiU, Pandora Sans Serif -> Pandora, Pandora Single Pitch -> Pandora, Pandora-type1 -> Pandora, STEP Greek -> STEP, Seaford Bold -> Seaford, Seaford Bold Italic -> Seaford, Seaford Display -> Seaford, Seaford Display Italic -> Seaford, Seaford Italic -> Seaford, Seaford Regular -> Seaford, SkakNew -> Skak, Skeena Display -> Skeena, Skeena Italic -> Skeena Indigenous, Skeena Regular -> Skeena Indigenous, Sqrcaps -> Square Capitals, Trade Gothic Next Rounded -> Trade Gothic Next.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/typeface.md: 14.
- Left for you in the Inbox: 82 (82 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
