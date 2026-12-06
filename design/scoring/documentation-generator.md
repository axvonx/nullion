# Scoring: documentation-generator (Name a documentation generator)

68 answers (Bit Flip and Works on my machine left out); 3 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (3%) | 2 | 0 |
| npe | 16 (24%) | 16 | 0 |
| leak | 14 (21%) | 14 | 0 |
| race | 13 (19%) | 13 | 0 |
| heisenbug | 23 (34%) | 23 | 0 |

Same tier as today: 68/68 (100%).

## Off-by-one (2)

Javadoc 4.6 [1081c 2989q 0f 0s 91p], Doxygen 4.4 [1089c 3186q 53f 6633s 65p]

## Null pointer exception (16)

JSDoc 4.0 [471c 1745q 1f 0s 172p], Sphinx 4.0 [544c 0q 0f 0s 0p], Swagger 3.5 [0c 4499q 1f 0s 34p], MkDocs 3.1 [375c 295q 8f 22579s 130p], godoc 3.1 [0c 83q 1f 0s 13p], Docusaurus 3.0 [0c 520q 0f 0s 86p], TypeDoc 2.8 [0c 97q 1f 0s 2p], rustdoc 2.7 [0c 76q 1f 0s 32p], YARD 2.3 [0c 11q 0f 0s 0p], VitePress 2.2 [0c 33q 0f 0s 37p], ExDoc 2.2 [0c 5q 3f 1618s 4p], mdBook 2.1 [0c 3q 33f 0s 35p], NDoc 2.1 [0c 11q 0f 0s 0p], phpDocumentor 2.1 [0c 910q 2f 0s 13p], pod2man 2.0 [0c 0q 2f 0s 1p], pydoc 2.0* [153c 172q 0f 0s 9p]

## Memory leak (14)

RDoc 2.0 [49c 214q 0f 0s 0p], Scaladoc 2.0 [0c 145q 0f 0s 2p], Docsify 1.9 [0c 41q 0f 0s 5p], Redoc 1.9 [0c 93q 2f 0s 9p], pdoc 1.7 [0c 44q 9f 2527s 2p], Sandcastle 1.7 [80c 304q 2f 0s 0p], DocFX 1.6 [0c 133q 6f 4452s 3p], dartdoc 1.4 [0c 32q 0f 0s 0p], Epydoc 1.4 [0c 35q 12f 0s 1p], DocC 1.2 [0c 35q 0f 0s 1p], YUIDoc 1.2 [0c 34q 0f 0s 0p], Noweb 1.2 [0c 35q 11f 0s 17p], Groovydoc 1.0 [0c 36q 0f 0s 0p], DITA Open Toolkit 1.0 [0c 158q 5f 459s 3p]

## Race condition (13)

help2man 1.9 [0c 0q 50f 0s 3p], Dokka 1.8 [0c 14q 3f 3818s 2p], texi2html 1.6 [0c 0q 32f 0s 0p], Antora 1.5 [0c 27q 3f 0s 11p], gtk-doc 1.5 [0c 0q 45f 0s 0p], Docco 1.5 [0c 17q 1f 0s 0p], ronn 1.5 [0c 0q 26f 98s 0p], xmltoman 1.3 [0c 0q 33f 0s 0p], HeaderDoc 1.3 [41c 25q 0f 0s 2p], txt2man 1.1 [0c 0q 32f 0s 0p], DocBook XSL stylesheets 1.1 [0c 29q 43f 0s 0p], Aglio 1.1 [0c 24q 0f 0s 0p], scdoc 0.9 [0c 0q 47f 0s 4p]

## Heisenbug (23)

LDoc 1.9 [0c 0q 6f 873s 0p], Slate 1.8 [0c 0q 3f 0s 0p], Jazzy 1.7 [0c 0q 1f 0s 0p], makeinfo 1.6 [0c 0q 0f 0s 1p], Haddock 1.6 [0c 0q 2f 359s 0p], pod2html 1.6 [0c 0q 0f 0s 1p], odoc 1.5 [0c 0q 0f 0s 0p], kernel-doc 1.4 [0c 0q 0f 0s 0p], Natural Docs 1.4 [31c 0q 9f 225s 0p], EDoc 1.2 [0c 3q 0f 0s 0p], pydoctor 1.1 [0c 0q 1f 224s 0p], Doclava 1.1 [0c 0q 0f 0s 0p], Doc-O-Matic 1.0 [0c 0q 0f 0s 0p], pydoc-markdown 1.0 [0c 0q 0f 0s 0p], Sami 1.0* [0c 0q 0f 0s 0p], Pycco 1.0 [0c 0q 0f 0s 1p], ROBODoc 0.9 [47c 0q 10f 85s 0p], VBdocman 0.8 [0c 0q 0f 0s 0p], docbook2man 0.8 [0c 0q 0f 0s 0p], Widdershins 0.5 [0c 0q 0f 0s 0p], pve-doc-generator 0.4 [0c 0q 1f 0s 0p], Imagix 4D 0.4 [47c 0q 0f 0s 0p], mandown 0.0* [0c 0q 0f 0s 0p]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
