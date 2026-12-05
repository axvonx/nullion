# Scoring: documentation-generator (Name a documentation generator)

68 answers (Bit Flip and Works on my machine left out); 3 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (3%) | 2 | 0 |
| npe | 16 (24%) | 16 | 0 |
| leak | 14 (21%) | 14 | 0 |
| race | 13 (19%) | 13 | 0 |
| heisenbug | 23 (34%) | 23 | 0 |

Same tier as today: 68/68 (100%).

## Off-by-one (2)

Javadoc 4.6 [1081c 2989q 0f 0s], Doxygen 4.4 [1089c 3186q 53f 6633s]

## Null pointer exception (16)

JSDoc 4.0 [471c 1745q 1f 0s], Sphinx 4.0 [544c 0q 0f 0s], Swagger 3.5 [0c 4499q 1f 0s], MkDocs 3.1 [375c 295q 8f 22579s], godoc 3.1 [0c 83q 1f 0s], Docusaurus 3.0 [0c 520q 0f 0s], TypeDoc 2.8 [0c 97q 1f 0s], rustdoc 2.7 [0c 76q 1f 0s], YARD 2.3 [0c 11q 0f 0s], VitePress 2.2 [0c 33q 0f 0s], ExDoc 2.2 [0c 5q 3f 1618s], mdBook 2.1 [0c 3q 33f 0s], NDoc 2.1 [0c 11q 0f 0s], phpDocumentor 2.1 [0c 910q 2f 0s], pod2man 2.0 [0c 0q 2f 0s], pydoc 2.0* [153c 172q 0f 0s]

## Memory leak (14)

RDoc 2.0 [49c 214q 0f 0s], Scaladoc 2.0 [0c 145q 0f 0s], Docsify 1.9 [0c 41q 0f 0s], Redoc 1.9 [0c 93q 2f 0s], pdoc 1.7 [0c 44q 9f 2527s], Sandcastle 1.7 [80c 304q 2f 0s], DocFX 1.6 [0c 133q 6f 4452s], dartdoc 1.4 [0c 32q 0f 0s], Epydoc 1.4 [0c 35q 12f 0s], DocC 1.2 [0c 35q 0f 0s], YUIDoc 1.2 [0c 34q 0f 0s], Noweb 1.2 [0c 35q 11f 0s], Groovydoc 1.0 [0c 36q 0f 0s], DITA Open Toolkit 1.0 [0c 158q 5f 459s]

## Race condition (13)

help2man 1.9 [0c 0q 50f 0s], Dokka 1.8 [0c 14q 3f 3818s], texi2html 1.6 [0c 0q 32f 0s], Antora 1.5 [0c 27q 3f 0s], gtk-doc 1.5 [0c 0q 45f 0s], Docco 1.5 [0c 17q 1f 0s], ronn 1.5 [0c 0q 26f 98s], xmltoman 1.3 [0c 0q 33f 0s], HeaderDoc 1.3 [41c 25q 0f 0s], txt2man 1.1 [0c 0q 32f 0s], DocBook XSL stylesheets 1.1 [0c 29q 43f 0s], Aglio 1.1 [0c 24q 0f 0s], scdoc 0.9 [0c 0q 47f 0s]

## Heisenbug (23)

LDoc 1.9 [0c 0q 6f 873s], Slate 1.8 [0c 0q 3f 0s], Jazzy 1.7 [0c 0q 1f 0s], makeinfo 1.6 [0c 0q 0f 0s], Haddock 1.6 [0c 0q 2f 359s], pod2html 1.6 [0c 0q 0f 0s], odoc 1.5 [0c 0q 0f 0s], kernel-doc 1.4 [0c 0q 0f 0s], Natural Docs 1.4 [31c 0q 9f 225s], EDoc 1.2 [0c 3q 0f 0s], pydoctor 1.1 [0c 0q 1f 224s], Doclava 1.1 [0c 0q 0f 0s], Doc-O-Matic 1.0 [0c 0q 0f 0s], pydoc-markdown 1.0 [0c 0q 0f 0s], Sami 1.0* [0c 0q 0f 0s], Pycco 1.0 [0c 0q 0f 0s], ROBODoc 0.9 [47c 0q 10f 85s], VBdocman 0.8 [0c 0q 0f 0s], docbook2man 0.8 [0c 0q 0f 0s], Widdershins 0.5 [0c 0q 0f 0s], pve-doc-generator 0.4 [0c 0q 1f 0s], Imagix 4D 0.4 [47c 0q 0f 0s], mandown 0.0* [0c 0q 0f 0s]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]
