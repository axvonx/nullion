# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: domain name.

## top-level-domain

373 candidates; 266 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| in | 4 | 122 | 403 | 1.00 | off-by-one | counts | npe | — |
| name ⚠ counts said off-by-one | 11 | 685 | 419 | 1.00 | leak | judge (override) | leak | — |
| to ⚠ counts said off-by-one | 3 | 51 | 410 | 0.92 | leak | judge (override) | leak | — |
| us | 2 | 90 | 274 | 0.91 | off-by-one | counts | npe | — |
| one ⚠ counts said npe | 0 | 89 | 364 | 0.79 | race | judge (override) | race | — |
| is ⚠ counts said npe | 4 | 8 | 327 | 0.78 | race | judge (override) | race | — |
| by ⚠ counts said npe | 1 | 25 | 281 | 0.75 | race | judge (override) | race | — |
| as ⚠ counts said npe | 2 | 8 | 282 | 0.71 | race | judge (override) | race | — |
| an ⚠ counts said npe | 0 | 32 | 231 | 0.67 | heisenbug | judge (override) | heisenbug | — |
| it | 1 | 6 | 209 | 0.62 | npe | counts | npe | — |
| ar ⚠ counts said npe | 2 | 1 | 266 | 0.57 | race | judge (override) | race | — |
| at | 0 | 10 | 119 | 0.53 | leak | counts | race | — |
| be | 3 | 0 | 187 | 0.52 | leak | counts | npe | — |
| top | 0 | 13 | 39 | 0.48 | leak | counts | leak | — |
| do | 0 | 4 | 45 | 0.40 | leak | counts | race | — |
| design | 0 | 2 | 74 | 0.39 | leak | counts | leak | — |
| tl | 0 | 6 | 23 | 0.38 | leak | counts | race | — |
| global | 0 | 4 | 34 | 0.38 | leak | counts | leak | — |
| online | 0 | 3 | 35 | 0.36 | leak | counts | leak | — |
| accountants | 0 | 3 | 20 | 0.33 | leak | counts | leak | — |
| store | 0 | 3 | 13 | 0.30 | race | counts | leak | — |
| re | 0 | 3 | 11 | 0.29 | race | counts | race | — |
| com ⚠ counts said race | 0 | 1 | 29 | 0.29 | off-by-one | judge (override) | off-by-one | — |
| art | 0 | 0 | 57 | 0.27 | race | counts | race | — |
| cloud | 0 | 2 | 11 | 0.26 | race | counts | leak | — |
| site | 0 | 3 | 6 | 0.25 | leak | judge | leak | — |
| post | 0 | 1 | 16 | 0.25 | race | counts | leak | — |
| ml | 0 | 1 | 15 | 0.25 | race | counts | race | — |
| no ⚠ counts said race | 0 | 0 | 33 | 0.24 | npe | judge (override) | npe | — |
| io | 2 | 0 | 3 | 0.23 | npe | judge | npe | — |
| so | 0 | 0 | 27 | 0.22 | race | counts | race | — |
| co | 0 | 2 | 5 | 0.22 | npe | judge | npe | — |
| ad | 0 | 1 | 7 | 0.20 | race | judge | race | — |
| im | 0 | 3 | 2 | 0.20 | race | judge | race | — |
| org | 1 | 0 | 4 | 0.19 | off-by-one | judge | off-by-one | — |
| ai ⚠ counts said heisenbug | 0 | 0 | 17 | 0.19 | npe | judge (override) | npe | — |
| net | 0 | 1 | 5 | 0.18 | off-by-one | judge | off-by-one | — |
| de | 0 | 2 | 2 | 0.17 | npe | judge | npe | — |
| video ⚠ counts said heisenbug | 0 | 0 | 10 | 0.16 | leak | judge (override) | leak | — |
| nl | 0 | 1 | 3 | 0.15 | npe | judge | npe | — |
| google | 0 | 0 | 9 | 0.15 | leak | judge | leak | — |
| uk | 0 | 2 | 1 | 0.14 | off-by-one | judge | off-by-one | — |
| ni | 2 | 0 | 0 | 0.14 | race | judge | race | — |
| bi | 0 | 1 | 2 | 0.13 | race | judge | race | — |
| id | 0 | 1 | 2 | 0.13 | race | judge | race | — |
| blog | 0 | 1 | 2 | 0.13 | leak | judge | leak | — |
| music | 0 | 0 | 6 | 0.13 | leak | judge | leak | — |
| ms | 0 | 0 | 5 | 0.12 | race | judge | race | — |
| ec | 0 | 1 | 1 | 0.11 | race | judge | race | — |
| gt | 0 | 1 | 1 | 0.11 | race | judge | race | — |
| my | 0 | 1 | 1 | 0.11 | race | judge | race | — |
| brussels | 0 | 1 | 1 | 0.11 | leak | judge | leak | — |
| amazon | 0 | 0 | 4 | 0.11 | leak | judge | leak | — |
| swiss | 0 | 2 | 0 | 0.10 | leak | judge | leak | — |
| ca | 0 | 0 | 3 | 0.09 | npe | judge | npe | — |
| qa | 0 | 0 | 3 | 0.09 | race | judge | race | — |
| sd | 0 | 0 | 3 | 0.09 | race | judge | race | — |
| app | 0 | 0 | 3 | 0.09 | race | judge | race | — |
| pro | 0 | 0 | 3 | 0.09 | leak | judge | leak | — |
| nf | 1 | 0 | 0 | 0.09 | race | judge | race | — |
| ag | 0 | 0 | 2 | 0.07 | race | judge | race | — |
| cs | 0 | 0 | 2 | 0.07 | heisenbug | judge | heisenbug | — |
| li | 0 | 0 | 2 | 0.07 | race | judge | race | — |
| vi | 0 | 0 | 2 | 0.07 | race | judge | race | — |
| bank | 0 | 0 | 2 | 0.07 | leak | judge | leak | — |
| jobs | 0 | 0 | 2 | 0.07 | leak | judge | leak | — |
| moe | 0 | 0 | 2 | 0.07 | leak | judge | leak | — |
| radio | 0 | 0 | 2 | 0.07 | leak | judge | leak | — |
| tech | 0 | 0 | 2 | 0.07 | leak | judge | leak | — |
| wiki | 0 | 0 | 2 | 0.07 | leak | judge | leak | — |
| es | 0 | 0 | 2 | 0.07 | npe | judge | npe | — |
| mx | 0 | 0 | 2 | 0.07 | npe | judge | npe | — |
| et | 0 | 1 | 0 | 0.06 | race | judge | race | — |
| eu | 0 | 1 | 0 | 0.06 | npe | judge | npe | — |
| jp | 0 | 1 | 0 | 0.06 | npe | judge | npe | — |
| mc | 0 | 1 | 0 | 0.06 | race | judge | race | — |
| mr | 0 | 1 | 0 | 0.06 | race | judge | race | — |
| nz | 0 | 1 | 0 | 0.06 | npe | judge | npe | — |
| ro | 0 | 1 | 0 | 0.06 | race | judge | race | — |
| arpa | 0 | 1 | 0 | 0.06 | npe | judge | npe | — |
| eus | 0 | 1 | 0 | 0.06 | leak | judge | leak | — |
| fun | 0 | 1 | 0 | 0.06 | leak | judge | leak | — |
| ae | 0 | 0 | 1 | 0.05 | race | judge | race | — |
| al | 0 | 0 | 1 | 0.05 | race | judge | race | — |
| au | 0 | 0 | 1 | 0.05 | npe | judge | npe | — |
| aw | 0 | 0 | 1 | 0.05 | race | judge | race | — |
| bn | 0 | 0 | 1 | 0.05 | race | judge | race | — |
| cd | 0 | 0 | 1 | 0.05 | race | judge | race | — |
| cf | 0 | 0 | 1 | 0.05 | race | judge | race | — |
| ck | 0 | 0 | 1 | 0.05 | leak | judge | leak | — |
| dk | 0 | 0 | 1 | 0.05 | race | judge | race | — |
| fi | 0 | 0 | 1 | 0.05 | race | judge | race | — |
| ga | 0 | 0 | 1 | 0.05 | race | judge | race | — |
| gp | 0 | 0 | 1 | 0.05 | race | judge | race | — |
| mf | 0 | 0 | 1 | 0.05 | race | judge | race | — |
| mo | 0 | 0 | 1 | 0.05 | race | judge | race | — |
| ne | 0 | 0 | 1 | 0.05 | race | judge | race | — |
| np | 0 | 0 | 1 | 0.05 | race | judge | race | — |
| ru | 0 | 0 | 1 | 0.05 | npe | judge | npe | — |
| sc | 0 | 0 | 1 | 0.05 | race | judge | race | — |
| st | 0 | 0 | 1 | 0.05 | race | judge | race | — |
| sx | 0 | 0 | 1 | 0.05 | race | judge | race | — |
| tc | 0 | 0 | 1 | 0.05 | race | judge | race | — |
| tf | 0 | 0 | 1 | 0.05 | race | judge | race | — |
| tk | 0 | 0 | 1 | 0.05 | leak | judge | leak | — |
| tp | 0 | 0 | 1 | 0.05 | bitflip | pin | heisenbug | — |
| tv | 0 | 0 | 1 | 0.05 | npe | judge | npe | — |
| va | 0 | 0 | 1 | 0.05 | race | judge | race | — |
| ye | 0 | 0 | 1 | 0.05 | race | judge | race | — |
| yu | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| bar | 0 | 0 | 1 | 0.05 | leak | judge | leak | — |
| bible | 0 | 0 | 1 | 0.05 | leak | judge | leak | — |
| brave | 0 | 0 | 1 | 0.05 | leak | judge | leak | — |
| edu | 0 | 0 | 1 | 0.05 | off-by-one | judge | off-by-one | — |
| inc | 0 | 0 | 1 | 0.05 | leak | judge | leak | — |
| shop | 0 | 0 | 1 | 0.05 | leak | judge | leak | — |
| travel | 0 | 0 | 1 | 0.05 | leak | judge | leak | — |
| sg | 0 | 0 | 1 | 0.05 | npe | judge | npe | — |
| af ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| am ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ao ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| aq ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ax ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| az ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ba ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| bb ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| bd ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| bf ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| bg ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| bh ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| bj ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| bl ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| bm ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| bo ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| bq ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| br ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| bs ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| bt ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| bw ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| bz ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| cc ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| cg ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ch ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| ci ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| cl ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| cm ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| cn ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| cr ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| cu ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| cv ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| cw ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| cx ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| cy ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| cz ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| dj ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| dm ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| dz ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ee ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| eg ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| er ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| fj ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| fk ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| fm ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| fo ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| fr ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| gd ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ge ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| gf ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| gg ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| gh ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| gi ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| gl ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| gm ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| gn ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| gq ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| gr ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| gs ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| gu ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| gw ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| gy ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| hm ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| hn ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| hr ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ht ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| hu ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| il ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| iq ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ir ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| je ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| jm ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| jo ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ke ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| kg ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| kh ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ki ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| km ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| kn ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| kp ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| kw ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ky ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| kz ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| la ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| lb ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| lc ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| lk ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| lr ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ls ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| lt ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| lu ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| lv ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ly ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ma ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| md ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| me ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| mg ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| mh ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| mk ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| mm ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| mn ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| mp ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| mq ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| mt ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| mu ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| mv ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| mw ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| mz ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| na ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| nc ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ng ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| nr ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| nu ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| om ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| pa ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| pe ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| pf ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| pg ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ph ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| pk ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| pl ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| pm ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| pn ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| pr ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ps ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| pt ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| pw ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| py ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| rs ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| rw ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| sa ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| sb ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| sh ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| si ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| sj ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| sk ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| sl ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| sm ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| sn ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| sr ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ss ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| su | 0 | 0 | 0 | 0.00 | womm | pin | heisenbug | — |
| sv ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| sy ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| sz ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| td ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| tg ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| th ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| tj ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| tm ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| tn ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| tr ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| tt ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| tz ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ua ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ug ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| um ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| uy ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| uz ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| vc ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ve ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| vg ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| vn ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| vu ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| wf ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ws ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| yt ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| zm ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| zw ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| africa ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| asia ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| biz ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| berlin ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| bzh ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| cat ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| club ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| college ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| coop ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| cymru ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| cyou ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| desi ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| dev ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| earth ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| eco ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| gal ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| gay ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| gdn ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| gent ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| gov ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| guru ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| hiv ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| info ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| int ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| istanbul ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| kaufen ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| kiwi ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| koeln ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| kosher ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| krd ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| lat ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| lgbt ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| med ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| meow ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| mil ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| mobi ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| monster ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| museum ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| nagoya ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| nato ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ngo ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ong ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| nrw ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| nyc ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ovh ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| paris ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| pharmacy ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| realtor ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| rio ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| rip ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ruhr ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| saarland ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| scot ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| sexy ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| stockholm ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| sucks ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| tel ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| tokyo ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| wales ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| wien ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| wtf ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| xxx ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| xyz ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| yokohama ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| zip ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| рф ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| рус ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| мон ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| бг ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| бел ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| мкд ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| срб ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| укр ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| қаз ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| հայ ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ac ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| hk ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| ie ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| kr ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| se ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| tw ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| za ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| zr ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| aero ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| irish ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| frl ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): ai (counts said heisenbug, now npe), an (counts said npe, now heisenbug), ar (counts said npe, now race), as (counts said npe, now race), by (counts said npe, now race), is (counts said npe, now race), to (counts said off-by-one, now leak), com (counts said race, now off-by-one), name (counts said off-by-one, now leak), one (counts said npe, now race), video (counts said heisenbug, now leak), no (counts said race, now npe)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none


## Precision sample

20/20 sampled answers are members (100%); 20/20 also have an acceptable tier. Not members: none.

## top-level-domain
_Name a top-level domain_

Works on my machine:
- [ ] su
- [ ] arpa
- [ ] yu
- [ ] other: 

Bit Flip:
- [ ] an
- [ ] cs
- [ ] tp
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 20 |
| harvest | done | 0 |
| filter | done | 67 |
| compare | done | 0 |
| escalate | done | 14 |
| merge | done | 10 |
| aliases | done | 80 |
| recall | done | 44 |
| links | done | 0 |
| precision | done | 11 |
| search | done | 0 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-01 03:11 UTC (Sonnet; precision check 5/5)

- Accepted into their suggested tiers as (auto), no source names them (5): frl, 한국, مصر, 台灣, ישראל.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/top-level-domain.md: 1.
- Left for you in the Inbox: 0 (0 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-04 05:18 UTC (Sonnet; precision check 4/4)

- Accepted into their suggested tiers as (auto), no source names them (4): .ninja, .mov, .horse, .pizza.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/top-level-domain.md: 0.
- Left for you in the Inbox: 0 (0 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 05:34 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (756): .aarp, .abb, .aol, .abbvie, .abbott, .academy, .accenture, .aetna, .agakhan, .agilent, .airbus, .allstate, .alsace, .alstom, .aws, .americanexpress, .amica, .amsterdam, Audi, AXA, BBC, BMW, Barcelona, Barclays, Bloomberg, .boston, .bridgestone, .bugatti, .cbs, .cern, .canon, .catholic, .chanel, .chrome, Dell, Dubai, .ferrari, .football, .gmbh, .gucci, .hsbc, .hamburg, .hitachi, .homegoods, .homesense, .honda, .honeywell, .hkt, .hughes, .hyatt, .hyundai, .ibm, Lamborghini, Lexus, Lidl, MTN, Madrid, Marriott, Mattel, McKinsey, Melbourne, MetLife, Mini, Mitsubishi, Monash, Moscow, Netflix, Neustar, Niconico, Nike, Nikon, Nissan, Nokia, Office, Okinawa, Omega, Oracle, Orange, Origins, Osaka, PCCW, Panasonic, philips, quebec, ricoh, bosch, rogers, .seat, .sfr, .sncf, .samsung, .sandvik, .sanofi, .shell, Suzuki, Taipei, Tatar, .toyota, .tirol, .ubs, .volvo, .walmart, Xbox, Zurich, AAA, Abarth, ABC, Abogado, Abu Dhabi, Accountant, .actor, .adac, .adult, .afamilycompany, .afl, .agency, .aig, .airforce, .airtel, .akdn, .alfaromeo, .ally, americanfamily, apartments, apple, arab, aramco, archi, army, associates, athleta, attorney, auction, audio, auspost, author, auto, autos, avianca, azure, baby, band, barclaycard, barefoot, bargains, baseball, basketball, bauhaus, bayern, bbva, bcg, beats, beauty, beer, bentley, best, bet, bharti, bid, bike, bingo, bio, black, blackfriday, .bnpparibas, .boats, .boehringer, .bond, .boo, .book, .booking, .boots, .bostik, .bot, .boutique, .box, .bradesco, broker, brother, budapest, build, builders, business, buy, buzz, bv, cab, cafe, cal, call, calvinklein, cam, camera, camp, cancerresearch, capetown, capital, car, .care, .career, .careers, .cars, .cartier, .casa, .case, .caseih, .cash, .casino, .catering, .cbre, .center, .ceo, .channel, .charity, .chase, .chat, .cheap, .chintai, .christmas, .church, .circle, .cisco, .citi, .city, .claims, .cleaning, .click, .clinic, .clothing, .coach, .codes, .coffee, .cologne, .comcast, .commbank, .community, .company, .compare, .computer, .condos, .construction, .consulting, .contact, .contractors, .cooking, .cookingchannel, .cool, .corsica, .country, .coupon, .coupons, .cpa, .creditunion, .cricket, .crown, .cruise, .dad, .dance, .data, .date, .dating, .day, .dclk, .deal, .dealer, .deals, .degree, .delivery, .deloitte, .delta, .democrat, .dental, .dentist, .dhl, .diamonds, .diet, .digital, .direct, .directory, .discount, .discover, .dish, .diy, .docs, .doctor, .dodge, .dog, .doha, .domains, .download, .drive, .eat, .edeka, .email, .energy, .engineer, .engineering, .enterprises, .equipment, .esq, .estate, .events, .exchange, .expert, .express, .faith, .family, .fan, .farm, .farmers, .fashion, .fedex, .feedback, .fiat, .fidelity, .film, .finance, .financial, .fire, .firestone, .fishing, .fit, .fitness, .flickr, .flights, florist, flowers, flsmidth, foo, food, ford, forsale, forum, foundation, fox, free, fresenius, frontier, fujitsu, fujixerox, fund, .futbol, .fyi, .gallery, .game, .games, .gap, .garden, .genting, .gift, .gifts, .gives, .giving, .glass, .globo, .gold, .golf, .goo, .graphics, .gratis, .green, .grocery, .group, .guardian, .guide, .guitars, .hair, .haus, .health, .healthcare, .helsinki, .here, .hockey, .holdings, .holiday, .homes, .hospital, .host, .hosting, .hot, .hoteles, .hotels, .house, .how, .htc, .icbc, .ice, .icu, .immo, .immobilien, .industries, .infiniti, .ing, .ink, .institute, .insurance, .intuit, .investments, .ipiranga, .ismaili, .ist, .itau, .itv, jaguar, jetzt, jewelry, jio, joburg, joy, juegos, kerryhotels, .kerrylogistics, .kerryproperties, .kim, .kindle, .kitchen, .kpmg, .kred, .kyoto, .latino, .law, .lawyer, .lds, .lease, .leclerc, .legal, .lego, .life, .lifestyle, .lighting, .lilly, .limited, .limo, .lincoln, .linde, .link, .live, .llc, .locker, .loft, .lol, .london, .lotte, .love, .ltd, .luxe, .luxury, .maison, .makeup, .management, .market, .marketing, .mba, .mcd, .media, .meet, .meme, .men, .menu, .merck, .merckmsd, .miami, .microsoft, .mit, .mlb, .mls, .mobile, .moda, .moi, .mom, .money, .mortgage, .moto, .motorcycles, .movie, .movistar, .msd, .nationwide, .navy, .nba, .nec, network, new, news, nextdirect, nexus, nfl, nissay, norton, now, ntt, obi, observer, ooo, open, organic, otsuka, .party, .pfizer, .phd, .photo, .photography, .photos, .pics, .pictures, .pink, .plumbing, .plus, .poker, .porn, .press, .prime, .productions, .progressive, .promo, .properties, .property, .prudential, .pub, .qpon, .quest, .qvc, .racing, .raid, .realty, .recipes, .red, .redumbrella, .rehab, .reise, .reisen, .reit, .reliance, .ren, .rent, .rentals, .republican, .rest, .restaurant, .review, .reviews, .rich, .rmit, .rocks, .rodeo, .room, .rugby, .run, sakura, sale, salon, samsclub, sandvikcoromant, sarl, saxo, sbi, sbs, sca, schaeffler, schmidt, scholarships, school, schule, schwarz, .search, .security, .seek, .services, .sex, .sharp, .shaw, .shoes, .shopping, .show, .singles, .ski, .smart, .smile, .soccer, .software, .solar, .solutions, .song, .sony, .soy, .spa, .space, .sport, .spot, .spreadbetting, .staples, .star, .storage, .stream, .studio, .study, .style, .supplies, .support, .surf, .sydney, .systems, .talk, .tattoo, .tax, .taxi, .team, .technology, .tennis, .theater, .theatre, .tickets, .tienda, .tiffany, .tips, .tires, .tjmaxx, .tkmaxx, .today, .tools, .toray, .total, tours, town, toys, trade, trading, training, travelchannel, travelers, trust, trv, tube, tui, tunes, tushu, tvs, uconnect, unicom, university, uno, uol, ups, vacations, .vegas, .ventures, .versicherung, .viajes, .viking, .villas, .vin, .vip, .virgin, .vision, .vistaprint, .vlaanderen, .vodka, .volkswagen, .vote, .voto, .voyage, .vuelos, .wang, .watch, .watches, .weather, .web, .webcam, .weber, .website, .wedding, .weir, .williamhill, .win, .windows, .wine, .wolterskluwer, .work, .works, .world, .wtc, .微博, .xerox, .xfinity, .xin, .移动, .中国联通, .淡马锡, .アマゾン, .삼성, .工行, .中信, .谷歌, .亚马逊, .ارامكو, .اتصالات, .グーグル, .yachts, .yamaxun, .yodobashi, .yoga, .zone, Frogans, Mango, Maserati, Mobily, Motorola, able, aco, active, ads, alibaba, alipay, allfinanz, audible, baidu, banamex, bananarepublic, bbt, cfd, fast, ferrero, fido, final, firmdale, fish, ifm, jeep, jot, lixil, pay, phone, physio, piaget, pictet, report, rocher, rsvp, rwe, ryukyu, safe, sap, sas, save, scb, ubank, vet, visa, vista, viva, vivo, xn--kcrx77d1x4a, xn--w4rs40l, yandex, yun, zero.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/top-level-domain.md: 1.
- Left for you in the Inbox: 17 (12 unsure, 0 titles to name, 5 clash with a tiered name).

### 2026-12-07 11:53 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (153): .whoswho, wanggou, .lupin, .mtr, NRA, PwC, Dunlop, pramerica, redstone, .travelersinsurance, .vermögensberater, .vermögensberatung, .कॉम, .佛山, .慈善, .集团, .在线, موقع, বাংলা, 公益, 公司, 香格里拉, 网站, 我爱你, московский, католик, онлайн, сайт, קום, அமைப்பு, орг, नेट, ストア, 商标, 商城, дети, ポイント, كوم, 中文网, xn--fzys8d69uvgm, .购物, .クラウド, .संगठन, .网络, .ком, .手机, .بازار, .موبايلي, .ابوظبي, .كاثوليك, .매장, .政府, .شبكة, .بيتك, .عرب, .机构, .みんな, .世界, .网址, .닷넷, xn--w4r85el8fhu5dnra, 广东, भारत, δοκιμή, ελ, ευ, ею, испытание, москва, .परीक्षा, .भारतम्, .ভারত, .ভাৰত, .ਭਾਰਤ, .ભારત, .ଭାରତ, .இந்தியா, .இலங்கை, .சிங்கப்பூர், .பரிட்சை, .భారత్, .ಭಾರತ, .ഭാരതം, .ලංකා, .คอม, .ไทย, .ລາວ, טעסט, آزمایشی, إختبار, الاردن, البحرين, الجزائر, السعودية, العليان, المغرب, امارات, ایران, بارت, بھارت, تونس, سودان, سورية, عراق, عمان, فلسطين, قطر, مليسيا, موريتانيا, همراه, پاکستان, ڀارت, セール, テスト, ファッション, 中国, 中國, 企业, 健康, 八卦, 商店, 嘉里, 嘉里大酒店, 大众汽车, 大拿, 天主教, 娱乐, .家電, .手表, .招聘, .政务, .新加坡, .新闻, .时尚, .書籍, .测试, .測試, .游戏, .澳門, .点看, .珠宝, .组织机构, 网店, 联通, 诺基亚, 通販, 電訊盈科, 飞利浦, 食品, 餐厅, 香港, 닷컴, 테스트.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/top-level-domain.md: 7.
- Left for you in the Inbox: 16 (11 unsure, 0 titles to name, 5 clash with a tiered name).

### 2026-12-07 20:32 UTC (Sonnet; precision check 5/5)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/top-level-domain.md: 0.
- Left for you in the Inbox: 22 (17 unsure, 0 titles to name, 5 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 01:47 UTC (Sonnet; its 13 unsure to Opus, which answered 7; precision check 7/7)

- Accepted into their suggested tiers as (auto), no source names them (2): .コム, .信息.
- Folded into an existing answer as an alias (4): .bangla -> .বাংলা, .shabaka -> .شبكة, AlSaudiah -> .السعودية, Emarat -> .امارات.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/top-level-domain.md: 4.
- Left for you in the Inbox: 12 (7 unsure, 0 proposed aliases, 0 titles to name, 5 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 06:05 UTC (Sonnet; its 2 unsure to Opus, which answered 2; precision check 5/5)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/top-level-domain.md: 1.
- Left for you in the Inbox: 12 (7 unsure, 0 proposed aliases, 0 titles to name, 5 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-23 01:06 UTC (Sonnet; its 19 unsure to Opus, which answered 18; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (284): .furniture, .mcdonalds, PamperedChef, Spiegel, Toshiba, Xperia, .EMERSON, .aeg, .africamagic, .aigo, .amex, .amfam, .analytics, .android, .anquan, .anz, .aquarelle, .arte, .asda, .bcn, .bestbuy, .bing, .blanco, .blockbuster, .blue, .bms, .bnl, .bofa, .bom, .broadway, .capitalone, .caravan, .cards, .cba, .cbn, .ceb, .cfa, .chloe, .chrysler, .cipriani, .citadel, .citic, .cityeats, .clinique, .clubmed, .comsec, .courses, .credit, .creditcard, .crs, .cruises, .csc, .cuisinella, .dabur, .doosan, .dot, .dtv, .duck, .dupont, .durban, .dvag, .epost, .epson, .ericsson, .etisalat, .eurovision, .everbank, .fairwinds, .fans, .flir, .fly, .foodnetwork, .forex, .frontdoor, .ftr, .gallo, .gallup, .gbiz, .gea, .george, .ggee, .glade, .gle, .gmo, .goldpoint, .goodhands, .goodyear, .goog, .gop, .gotv, .grainger, .hangout, .hbo, .hdfc, .hdfcbank, .help, .hgtv, .hiphop, .hisamitsu, .homedepot, .ieee, .ikano, .imamat, .insure, .intel, .iselect, .iveco, .iwc, .jcb, .jcp, .jlc, .jll, .jmp, .jnj, .jpmorgan, .jprs, .juniper, .kddi, .kfh, .kia, .kids, .kinder, .komatsu, KPN, Kuok Group, KYKNET, La Caixa, Ladbrokes, La Mer, Lancaster, Lancia, Lancôme, Land, Land Rover, LANXESS, LaSalle, La Trobe, LeFrak, Liaison, Life Insurance, like, Lipsy, living, LLP, loan, loans, Locus, Lotto, .lpl, LPL Financial, LTDA, Lundbeck, Macy's, MAIF, MAN, Map, Markets, Marshalls, Memorial, MEO, Mint, MMA, .mnet, Montblanc, Mopar, Mormon, .mtpc, MultiChoice, Mutual, Mutuelle, .mzansimagic, .nab, .nadex, .naspers, .natura, .netbank, .newholland, .next, .nhk, .nico, .nowruz, .nowtv, .off, .olayan, .olayangroup, .oldnavy, .ollo, .onl, .onyourside, .orientexpress, .ott, .page, .panerai, .pars, .partners, .parts, .passagens, .payu, .pet, .pin, .ping, .pioneer, .place, .play, .playstation, .pnc, .pohl, .politie, .praxi, .prod, .prof, .protection, .pru, .read, .realestate, .repair, .rexroth, .richardli, .rightathome, .ril, .safety, .sapo, .science, .scjohnson, .scor, .secure, .select, .sener, .ses, .seven, .sew, .shangrila, .shia, .shiksha, .shouji, .showtime, .shriram, .silk, .sina, .skin, .sky, .sling, .social, .softbank, .sohu, .srl, .srt, .stada, .starhub, .statebank, .statefarm, .statoil, .stc, .stcgroup, .supersport, .supply, .surgery, .swatch, .swiftcover, .symantec, .tab, .taobao, .target, .tatamotors, .tci, .tdk, .telecity, .telefonica, .tmall, .vanguard, .voting, .winners, .woodside, .xihuan, .you, .zappos, .zara, .zippo, .zuerich, .გე, xn--3oq18vl8pn36a, xn--jlq61u9w7b, xn--kpu716f, xn--pbt977c.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/top-level-domain.md: 0.
- Left for you in the Inbox: 14 (9 unsure, 0 proposed aliases, 0 titles to name, 5 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:15 UTC (Sonnet; its 0 unsure to Opus, which answered 0; precision check 5/5)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/top-level-domain.md: 0.
- Left for you in the Inbox: 14 (9 unsure, 0 proposed aliases, 0 titles to name, 5 clash with a tiered name, 0 the matcher can't key: none).

## Pipeline report

Generated 2026-12-07 12:41 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `approved`: approval is the owner's call.

**INCOMPLETE RUN: stage aliases failed: `/opt/homebrew/opt/python@3.15/bin/python3.15 -I /Users/axvon/nullion/scripts/bank/alias-pass.py top-level-domain` exited 1: top-level-domain: FAILED: haiku failed after 2 attempts: ValueError: alias keys not entry names exactly as listed: ['.ntt']**

Needs a human look:
- scripts/bank/plans/top-level-domain.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine are PRELIMINARY (tp; su): the owner confirms or swaps them (reasons and contenders in the report)
- scripts/bank/obvious-draft/top-level-domain.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 374, pass B kept 371 of 815 harvested lines |
| obvious coverage | PASS | 25/25 obvious answers accepted |
| head recall | PASS | 62/67 real probe answers playable (93%); 0 Inbox-only, 5 added to the Inbox; misses: 한국, مصر, 台湾, ישראל (design/recall/top-level-domain-probe.md) |
| link coverage | WARN | 15/1137 answers have an article (13 found now) (1%); score.py looks up the rest itself |
| precision | PASS | 20/20 sampled answers are members (100%), 20/20 with acceptable tier |
| answer count | PASS | 1290 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | common-password: 131/1290 (10%) already score there, e.g. in, com, au, ca, cn |
| picks (owner) | PASS | 1 Bit Flip, 1 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 6 | 6 |
| Works on my machine | 1 | 0 |
| Null pointer exception | 56 | 56 |
| Memory leak | 119 | 119 |
| Race condition | 395 | 395 |
| Heisenbug | 712 | 712 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 16.

Source gaps (report only, adopting a source is the owner's call): 6 listed answers the bank lacks; 9 proposed sources exist (design/source-audit/top-level-domain.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: tp**: East Timor's former ccTLD, delegated in the 1990s and removed from the root zone in 2015, so almost nobody would type it.
- **Works on my machine: su** (?): The USSR's country-code TLD was never retired and still resolves, a famous oddity for anyone who knows a dead state's domain is alive.

Contenders:

- Bit Flip: an: Netherlands Antilles' retired ccTLD, removed in 2010, real and verifiable but still a bit too familiar to the scope's examples.
- Bit Flip: cs: Serbia and Montenegro's retired ccTLD, removed in 2006, exotic and verifiable but already named in the scope's heisenbug examples.
- Works on my machine: arpa: The infrastructure TLD for Internet naming and protocol, a well-known technical trivia item but less of a story than .su.
- Works on my machine: yu: Yugoslavia's retired ccTLD, removed in 2010, a cult-trivia name with a story, though fewer people would reach for it than .su.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## top-level-domain
_Name a top-level domain_

Works on my machine:
- [ ] su
- [ ] arpa
- [ ] yu
- [ ] other: 

Bit Flip:
- [ ] an
- [ ] cs
- [ ] tp
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 20 |
| harvest | done | 0 |
| filter | done | 67 |
| compare | done | 0 |
| escalate | done | 14 |
| merge | done | 10 |
| aliases | failed | 2881 |
| recall | done | 44 |
| links | pending |  |
| precision | done | 11 |
| search | pending |  |
| report | done | 0 |
