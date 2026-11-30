# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: font, typeface.

## typeface

496 candidates; 459 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| System ⚠ counts said off-by-one | 1 | 59 | 154 | 0.93 | heisenbug | judge (override) | heisenbug | — |
| Manuale ⚠ counts said npe | 3 | 1 | 54 | 0.85 | heisenbug | judge (override) | heisenbug | — |
| Network ⚠ counts said npe | 0 | 65 | 149 | 0.80 | heisenbug | judge (override) | heisenbug | — |
| Eras | 0 | 2 | 8 | 0.62 | race | judge | race | — |
| Signal ⚠ counts said leak | 0 | 1 | 11 | 0.50 | heisenbug | judge (override) | heisenbug | — |
| Imprint | 0 | 2 | 1 | 0.47 | race | judge | race | — |
| Matrix | 0 | 1 | 5 | 0.43 | heisenbug | judge | heisenbug | — |
| Sans Forgetica | 0 | 2 | 0 | 0.40 | race | judge | race | — |
| Syntax | 2 | 0 | 6 | 0.39 | heisenbug | judge | heisenbug | — |
| Industria | 1 | 1 | 0 | 0.38 | heisenbug | judge | heisenbug | — |
| City | 0 | 1 | 2 | 0.36 | heisenbug | judge | heisenbug | — |
| Terminal | 0 | 1 | 1 | 0.32 | heisenbug | judge | heisenbug | — |
| Stencil | 0 | 1 | 1 | 0.32 | race | judge | race | — |
| Fixed | 0 | 0 | 18 | 0.29 | race | counts | heisenbug | — |
| Computer Modern | 0 | 1 | 0 | 0.25 | leak | judge | leak | — |
| Hershey | 0 | 1 | 0 | 0.25 | race | judge | race | — |
| Balloon | 0 | 1 | 0 | 0.25 | heisenbug | judge | heisenbug | — |
| Domine | 0 | 0 | 10 | 0.24 | race | counts | race | — |
| Century | 0 | 0 | 10 | 0.24 | race | counts | race | — |
| OCR-A | 0 | 0 | 8 | 0.22 | race | judge | race | — |
| Tempo | 9 | 0 | 0 | 0.20 | heisenbug | judge | heisenbug | — |
| Forte | 2 | 0 | 0 | 0.20 | race | judge | race | — |
| Transport | 0 | 0 | 6 | 0.19 | race | judge | race | — |
| Lexicon | 0 | 0 | 4 | 0.16 | race | judge | race | — |
| Filosofia | 1 | 0 | 0 | 0.13 | heisenbug | judge | heisenbug | — |
| Unica | 1 | 0 | 0 | 0.13 | heisenbug | judge | heisenbug | — |
| DejaVu | 1 | 0 | 0 | 0.13 | leak | judge | leak | — |
| Noto Sans | 1 | 0 | 0 | 0.13 | npe | judge | npe | — |
| Droid | 0 | 0 | 2 | 0.11 | race | judge | race | — |
| Stone | 0 | 0 | 2 | 0.11 | heisenbug | judge | heisenbug | — |
| Alexa | 0 | 0 | 2 | 0.11 | race | judge | race | — |
| Mistral | 0 | 0 | 2 | 0.11 | race | judge | race | — |
| New York | 0 | 0 | 1 | 0.07 | race | judge | race | — |
| Aster | 0 | 0 | 1 | 0.07 | heisenbug | judge | heisenbug | — |
| Clarendon | 0 | 0 | 1 | 0.07 | heisenbug | judge | heisenbug | — |
| Calibri | 0 | 0 | 1 | 0.07 | leak | judge | leak | — |
| Tahoma | 0 | 0 | 1 | 0.07 | npe | judge | npe | — |
| Venus | 0 | 0 | 1 | 0.07 | heisenbug | judge | heisenbug | — |
| Tower | 0 | 0 | 1 | 0.07 | heisenbug | judge | heisenbug | — |
| Alike | 0 | 0 | 1 | 0.07 | heisenbug | judge | heisenbug | — |
| Angkor | 0 | 0 | 1 | 0.07 | heisenbug | judge | heisenbug | — |
| Arial Unicode MS ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Baskerville ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Caslon ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Didot ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Franklin Gothic ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Gilbert ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Johnston ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Sabon ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Trajan ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Cambria ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Source Sans ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Source Serif ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Source Han Sans ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| IBM Plex ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Bitstream Vera ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Lucida Grande ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Lucida Sans Unicode ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| OCR-B ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Highway Gothic ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Rail Alphabet ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ebrima ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Tiresias ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Requiem ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Trafikkalfabetet ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Nokia Pure ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Sweden Sans ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Wonton ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Font Awesome ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Amaranth ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Anaheim ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cuprum ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Exo ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Macondo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mansalva ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cormorant ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Andika ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Alice ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Antic ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Chivo ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Archivo Black ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Cabin Condensed ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Courgette ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Gudea ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| League Gothic ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Gabarito ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 0xProto ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Iosevka Term ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Inconsolata Go ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Inconsolata LGC ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Cherry Cream Soda ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Crafty Girls ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Crushed ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Nimbus Sans ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Nimbus Mono L ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Code2000 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Charis SIL ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Doulos SIL ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Gentium ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Libertinus ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Linux Libertine ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Junicode ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Scheherazade New ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Arno ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Cartier ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Clearview ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Esseltub ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Miller ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| News Gothic ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Neutraface ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| New Gulim ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Bell Gothic ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Bell Centennial ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Benton Sans ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Bookerly ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Breeze Sans ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Brusseline ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Chalipa ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ilica ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kiran ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kochi ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mandatory ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Michelangelus ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Nyala ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Retina ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Solare ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Surveyor ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tratex ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tuladha Jejeg ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| VAG Rounded ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| WenQuanYi ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Yale ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Zilla Slab ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Walbaum ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Adobe Jenson ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Austria ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Alphabetum ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Aurora ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bulmer ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Dubai ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| EasyReading ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Futuracha Pro ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Guardian Egyptian ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ITC Anna ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ITC Avant Garde ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Hoefler Text ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Alexandria ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Algerian ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Allegro ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| American Typewriter ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Artcraft ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Athelas ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Athens ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Auriol ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bell ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Bernhard Modern ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bitstream Charter ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Bookman ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Caledonia ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Calisto MT ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Caslon Antique ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Catull ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Centaur ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Cheltenham ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Cholla Slab ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Clearface ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cloister ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cochin ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Concrete Roman ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Constantia ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Copperplate Gothic ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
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
| Friz Quadrata ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Galliard ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Golden Type ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Goudy Old Style ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Granjon ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Hess Old Style ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Hightower Text ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ITC Benguiat ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Iowan Old Style ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Janson ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Joanna ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Jomolhari ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kennerley Old Style ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Koch-Antiqua ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Korinna ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Literaturnaya ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Minion ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Monticello ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mrs Eaves ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Méridien ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NPS Rawlinson Roadway ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Nilland ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Nimbus Roman No. 9 L ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Perpetua ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Plantin ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Romain du Roi ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Scotch Roman ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Serifa ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Skeleton Antique ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Solus ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Source Han Serif ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Stempel Schneidler ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Trinité ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Triplex ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Trump Mediaeval ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Utopia ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Veronese ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Warnock ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bembo ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Agency FB ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Akzidenz-Grotesk ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Andalé Mono ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Andalé Sans ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Antique Olive ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Aptos ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Architype Albers ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Architype Bayer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Architype Renner ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Architype Schwitters ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Architype Van Doesburg ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Architype van der Leck ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Avenir ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Bank Gothic ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bauhaus ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Bernhard Gothic ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Berthold Block ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bliss ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Braggadocio ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Brandon Grotesque ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Britannic ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Candara ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Caractères ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Carter Sans ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Caslon Egyptian ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Century Gothic ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Charcoal ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Charlotte Sans ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Chicago ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Compacta ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Coolvetica ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Corbel ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| DIN 1451 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Dyslexie ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| E-Ukraine ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Eagle ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ecofont ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Erbar ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Espy Sans ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Euphemia ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Eurocrat ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Eurostile ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Everson Mono ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| FE-Schrift ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| FF DIN ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| FF Dax ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FF Kievit ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FF Meta ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| FF Scala Sans ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| FS Me ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Fira ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Folio ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Frutiger ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Gautami ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Geneva ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Gotham ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Goudy Sans ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Granby ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Graphik ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Gridnik ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Haettenschweiler ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Handel Gothic ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Hobo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HyperFont ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ITC Kahana ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Interstate ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Kabel ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Klavika ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Letter Gothic ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Lithos ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Lucida ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Luxi ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Lydian ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Malgun Gothic ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Manoptica ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Meiryo ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Metro ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Microgramma ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Microsoft Sans Serif ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Microsoft YaHei ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Monotype Grotesque ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Montserrat ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Motorway ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Myriad ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| NR Brunel ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| National Trust ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Neo Sans ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Neuzeit S ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Nirmala UI ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Nobel ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Nordstern ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Normal-Grotesk ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Optima ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Panno ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Parisine ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Passata ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Permanent Headline ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Podium Sans ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PragmataPro ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Prestige Elite ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Prison Gothic ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Radiant ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Red Circle ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Rotis ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| SNV ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SST ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Semplicità ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Seravek ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Skia ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Spartan ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Stereofidelic ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Stroudley ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tasse ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Template Gothic ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tern ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Thesis ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Toronto Subway ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Trade Gothic ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Trebuchet MS ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Twentieth Century ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| URW Grotesk ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ubuntu Titling ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Umbra ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Univers ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Vercetti Regular ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Verdana ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| Whitney ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Fixedsys ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Fodor ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| New Alphabet ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AMS Euler ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Ad Lib ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Albertus ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Amelia ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Andreas ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Arnold Böcklin ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Astur ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Banco ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Brush Script ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Choc ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Choco Cooky ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Civilité ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Cooper Black ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Coronet ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Curlz ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Cézanne ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Dead History ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Delphian ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dom Casual ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Exocet ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| FIG Script ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Fette Fraktur ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Fletcher ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Freestyle Script ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Gabriola ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Gravura ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Grecs du roi ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Harlow ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ITC Kristen ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ITC Zapf Chancery ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Jokerman ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Kaufmann ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kuenstler Script ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Lo-Type ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Neuland ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Ondine ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Peignot ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Poetica ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Sarir Script ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Solidaryca ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ugly Gerry ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Vaybertaytsh ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Wiesbaden Swing ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Willow ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Windsor ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Zapfino ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Zapf Dingbats ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Bastard ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Breitkopf Fraktur ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Schwabacher ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tannenberg ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Wallau ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Westminster ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Compatil ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Diotima ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Generis ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Memphis ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Beton ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Archer ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Karnak ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Souvenir ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Slate ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Simplified Arabic ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Traditional Arabic ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Malabar ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Sylfaen ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Microsoft JhengHei ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| MS Serif ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Gruppo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Martel ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Cairo ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Glegoo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Hanalei ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| iA Writer Mono ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| FreeFont ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Antykwa Półtawskiego ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Asana-Math ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bitstream Cyberbit ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Gorton ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ISO 2033 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Liberation Sans ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| XITS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Zawgyi ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ABeeZee ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Abel ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Abhaya Libre ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Aboreto ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Adamina ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Advent Pro ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Agbalumo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Almendra ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Antonio ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Arbutus ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Arsenal ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ASAP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Baloo 2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Barlow Condensed ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Big Shoulders ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Black Ops One ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Calistoga ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Caprasimo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Caveat Brush ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Chakra Petch ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cinzel Decorative ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Delius ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dosis ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Doto ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dynalight ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Eater ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Economica ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Electrolize ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Epilogue ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Faculty Glyphic ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Fjalla One ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Gluten ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Graduate ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Handlee ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Hennypenny ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Indie Flower ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Italianno ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Jua ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kumbh Sans ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Lemonada ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| McLaren ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Megrim ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Merienda ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Metamorphous ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Milonga ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Miniver ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bungee Shade ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Annotation Mono ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| iA Writer ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Belwe ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ITC Officina ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Universal Typeface Experiment ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Marlett ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Apple Symbols ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| PT Fonts ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Taigi Unicode ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Broadway ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Jim Crow ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Andy ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ashley Script ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| POP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Etaoin shrdlu ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): Network (counts said npe, now heisenbug), Manuale (counts said npe, now heisenbug), System (counts said off-by-one, now heisenbug), Signal (counts said leak, now heisenbug)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: 3270, abril fatface, aclonica, adwaita mono, agave, alegreya, alegreya sans, alfa slab one, amatic sc, amiri, anonymous pro, anton, apple color emoji, archivo, arial, arimo, arvo, atkinson hyperlegible, atkinson hyperlegible mono, audiowide, aurulent sans mono, azeret mono, bangers, barlow, batang, bebas neue, big blue terminal, bitter, bodoni, bodoni moda, boogaloo, bungee, cabin, caladea, calligraffitti, cantarell, cardo, carlito, cascadia code, caveat, chewy, chivo mono, cinzel, code new roman, comfortaa, comic neue, comic sans, comic shanns mono, coming soon, commit mono, consolas, cormorant garamond, courier new, courier prime, cousine, creepster, crimson pro, cutive mono, d2coding, daddy time mono, dancing script, dejavu sans, dejavu sans mono, departure mono, dm mono, dm sans, dm serif display, dotum, droid sans mono, eb garamond, envy code r, exo 2, fantasque sans mono, fira code, fira mono, fira sans, fontdiner swanky, fragment mono, fraktur, frank ruhl libre, fraunces, fredoka, futura, geist, geist mono, gelasio, gentium plus, georgia, gfs didot, gill sans, go mono, gohu, google sans, google sans code, gothic a1, gulim, hack, hanken grotesk, hanuman, hasklig, heavy data, heebo, helvetica, hermit, hind, homemade apple, ibarra real nova, ibm plex mono, ibm plex sans, ibm plex serif, impact, inconsolata, instrument sans, instrument serif, intel one mono, inter, inter tight, iosevka, irish grover, jetbrains mono, josefin sans, jost, just another hand, kalam, kanit, karla, kode mono, kosugi, kosugi maru, kranky, lato, ledger, lekton, lemon, lexend, liberation mono, libre baskerville, libre franklin, lilex, literata, lobster, lora, luckiest guy, lusitana, m plus, maiden orange, manrope, marcellus, martian mono, menlo, merriweather, meslo, metal, michroma, monaco, monaspace, monofur, monoid, mononoki, montez, mountains of christmas, open dyslexic, open sans, overpass, palatino, papyrus, permanent marker, profont, proggyclean, rancho, recursive, redressed, roboto, roboto mono, roboto slab, rochester, rock salt, rockwell, san francisco, satisfy, schoolbell, segoe ui, share tech mono, slackey, smokum, source code pro, space mono, special elite, sunshiney, symbol, syncopate, terminus, times new roman, tinos, ubuntu, ubuntu mono, ubuntu sans, ultra, unkempt, victor mono, walter turncoat, webdings, wingdings, yellowtail, zed mono

## typeface
_Name a font or typeface_

Works on my machine:
- [ ] other: 

Bit Flip:
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 34 |
| harvest | done | 11 |
| filter | done | 91 |
| compare | done | 0 |
| escalate | done | 116 |
| merge | done | 11 |
| aliases | done | 25 |
| recall | failed | 4 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## typeface
_Name a font or typeface_

Works on my machine:
- [ ] other: 

Bit Flip:
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 34 |
| harvest | done | 11 |
| filter | done | 91 |
| compare | done | 0 |
| escalate | done | 116 |
| merge | done | 11 |
| aliases | done | 25 |
| recall | failed | 3 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## Precision sample

20/20 sampled answers are members (100%); 19/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-11-30 03:06 UTC by scripts/bank/pipeline.py. Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/typeface.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 542, pass B kept 615 of 2369 harvested lines |
| obvious coverage | PASS | 31/31 obvious answers accepted; skipped: Ubuntu (its names match 2 different answers) |
| head recall | PASS | 67/78 real probe answers playable (86%); 11 Inbox-only, 0 added to the Inbox; misses: Berkeley Mono, Input Mono, Old English Text, Pinyon Script, Great Vibes, Snell Roundhand, Caflisch Script, VGA, Tamsyn, Unscii, Px437 (design/recall/typeface-probe.md) |
| link coverage | PASS | 446/686 answers have an article (446 found now) (65%); score.py looks up the rest itself |
| precision | PASS | 20/20 sampled answers are members (100%), 19/20 with acceptable tier |
| answer count | PASS | 686 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip and 0 to 2 Works on my machine: choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 10 | 10 |
| Works on my machine | 0 | 0 |
| Null pointer exception | 33 | 33 |
| Memory leak | 35 | 35 |
| Race condition | 267 | 267 |
| Heisenbug | 340 | 340 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 32.

Source gaps (report only, adopting a source is the owner's call): 11 listed answers the bank lacks; 12 proposed sources exist (design/source-audit/typeface.md).

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## typeface
_Name a font or typeface_

Works on my machine:
- [ ] other: 

Bit Flip:
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 34 |
| harvest | done | 11 |
| filter | done | 91 |
| compare | done | 0 |
| escalate | done | 116 |
| merge | done | 11 |
| aliases | done | 25 |
| recall | done | 3 |
| links | done | 0 |
| precision | done | 17 |
| search | done | 81 |
| report | running |  |
