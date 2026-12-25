# Scoring: static-site-generator (Name a static site generator)

537 answers (Bit Flip and Works on my machine left out); 32 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 1 (0%) | 1 | 0 |
| npe | 14 (3%) | 14 | 0 |
| leak | 23 (4%) | 23 | 0 |
| race | 17 (3%) | 17 | 0 |
| heisenbug | 482 (90%) | 482 | 0 |

Same tier as today: 537/537 (100%).

## Off-by-one (1)

Next.js 6.0* [9298c 40766q 1f 0s 4083p]

## Null pointer exception (14)

Jekyll 4.1 [1108c 6342q 0f 0s 459p], Hugo 3.6 [1414c 1327q 0f 0s 31p], Gatsby 3.6 [309c 5966q 0f 0s 7p], MkDocs 3.0 [375c 295q 8f 22579s 130p], Astro 2.8 [0c 594q 2f 0s 79p], Docusaurus 2.6 [0c 520q 0f 0s 86p], Eleventy 2.5 [756c 272q 2f 20064s 108p], Sphinx 2.4 [0c 0q 0f 0s 0p], VuePress 2.4 [0c 245q 0f 0s 2p], Hexo 2.3 [0c 281q 1f 41782s 9p], Pelican 2.3 [0c 0q 0f 0s 0p], VitePress 2.3 [0c 33q 0f 0s 37p], Nuxt 2.2 [856c 12684q 0f 0s 336p], GitBook 2.1 [0c 179q 0f 0s 117p]

## Memory leak (23)

Zola 1.9 [0c 15q 26f 17625s 0p], Docsify 1.8 [0c 41q 0f 0s 5p], Statamic 1.8 [0c 59q 0f 0s 21p], Octopress 1.7 [0c 351q 0f 0s 2p], Gridsome 1.7 [0c 184q 0f 0s 1p], blogdown 1.6 [0c 526q 0f 0s 0p], SvelteKit 1.6 [0c 2738q 0f 0s 447p], R Markdown 1.3 [0c 10740q 12f 89s 25p], DocFX 1.3 [0c 133q 6f 4452s 3p], Publii 1.3 [0c 0q 5f 7408s 15p], Nanoc 1.3 [0c 97q 3f 2157s 2p], Jupyter Book 1.2 [0c 38q 0f 0s 6p], DocPad 1.2 [0c 254q 0f 0s 0p], Hakyll 1.2 [0c 80q 0f 0s 9p], Lektor 1.1 [0c 58q 0f 0s 4p], pkgdown 1.1 [0c 60q 0f 0s 0p], Movable Type 1.0 [0c 95q 0f 0s 8p], Metalsmith 1.0 [0c 59q 0f 0s 5p], React Static 0.9 [0c 38q 1f 10338s 0p], Org-page 0.9 [0c 0q 0f 0s 113p], iWeb 0.7 [0c 31q 0f 0s 0p], Nimrod 0.5 [0c 684q 0f 0s 0p], Zensical 0.3 [0c 0q 8f 6503s 34p]

## Race condition (17)

mdBook 1.8 [0c 3q 33f 0s 35p], Nikola 1.8 [0c 15q 10f 2747s 0p], Antora 1.5 [0c 27q 3f 0s 11p], Publish 1.5 [0c 0q 1f 4967s 0p], Ikiwiki 1.4 [0c 14q 14f 0s 2p], Sculpin 1.4 [0c 0q 1f 1481s 0p], JBake 1.1 [0c 18q 3f 0s 1p], Hyde 1.1 [0c 24q 2f 0s 0p], Primo 1.1 [0c 0q 1f 2383s 0p], StaticMatic 0.8 [0c 11q 0f 0s 0p], Routify 0.6 [0c 18q 0f 0s 4p], Scully 0.6 [0c 29q 0f 0s 0p], Cobalt 0.5 [0c 0q 6f 1539s 1p], FMPP 0.5 [0c 23q 5f 0s 0p], Wintersmith 0.4 [0c 23q 0f 0s 4p], Apache Doxia 0.4 [0c 21q 1f 0s 0p], Log4brains 0.3 [0c 0q 1f 1614s 1p]

## Heisenbug (482)

Maren 1.9 [0c 0q 0f 0s 0p], Nextra 1.9 [0c 5q 0f 0s 6p], Quartz 1.8 [0c 0q 5f 0s 0p], iles 1.8 [0c 0q 0f 0s 9p], Hepek 1.7 [0c 0q 0f 0s 0p], Antwar 1.6 [0c 0q 0f 0s 0p], Drupan 1.6 [0c 0q 0f 0s 0p], Blo 1.6 [0c 0q 0f 0s 0p], Jus 1.6 [0c 0q 0f 0s 0p], Quarto 1.6 [694c 0q 8f 0s 0p], entu-ssg 1.5 [0c 0q 0f 0s 0p], wb 1.5 [0c 0q 0f 0s 0p], Madoko 1.5 [0c 0q 0f 0s 0p], igal 1.5 [0c 0q 7f 5s 0p], onessg 1.5 [0c 0q 0f 0s 0p], Firn 1.5 [0c 0q 1f 332s 0p], Minimal 1.4 [0c 0q 0f 0s 0p], Slate 1.4 [0c 0q 3f 0s 0p], Gridea 1.3 [0c 0q 3f 0s 0p], Sapper 1.3 [0c 0q 0f 0s 0p], Docpress 1.3 [0c 0q 0f 0s 0p], React Static Site 1.3 [0c 0q 0f 0s 0p], node-jekyll 1.3 [0c 0q 0f 0s 0p], bookdown 1.3 [0c 0q 0f 0s 9p], Qgoda 1.2 [0c 1q 0f 0s 0p], org-publish 1.2 [0c 0q 0f 0s 10p], Lume 1.2 [0c 6q 3f 0s 0p], Bolt 1.2 [0c 0q 0f 0s 0p], 20ful 1.2 [0c 0q 0f 0s 0p], dssg 1.2 [0c 0q 0f 0s 0p], org-static-blog 1.2 [0c 0q 0f 0s 1p], Ago 1.2 [0c 0q 0f 0s 0p], Elsa 1.2 [0c 0q 0f 0s 0p], picossg 1.2 [0c 0q 0f 0s 1p], Poet 1.2 [0c 0q 1f 0s 0p], sessg 1.1 [0c 0q 0f 0s 0p], Bestatic 1.1 [0c 0q 0f 0s 0p], gssg 1.1 [0c 0q 2f 0s 0p], idlisite 1.1 [0c 0q 0f 0s 0p], Nico 1.1 [0c 0q 0f 0s 0p], Zine 1.1 [0c 0q 0f 0s 0p], Hasclunk 1.1 [0c 0q 0f 0s 0p], Waffel 1.1 [0c 0q 0f 0s 0p], Cactus 1.1 [0c 0q 0f 0s 0p], Bridgetown 1.1 [0c 0q 0f 0s 0p], Statue 1.1 [0c 0q 0f 0s 0p], Brunch 1.1 [0c 0q 0f 0s 0p], Yass 1.1 [15c 0q 0f 0s 0p], rawk 1.1 [0c 0q 0f 0s 0p], Pamflet 1.1 [0c 0q 0f 0s 1p], Mangony 1.1 [0c 0q 0f 0s 0p], Nog 1.0 [0c 0q 0f 0s 0p], Greenwood 1.0 [0c 0q 0f 0s 0p], Grow 1.0 [0c 0q 0f 0s 0p], pagen 1.0 [0c 0q 1f 2s 0p], Ruhoh 1.0 [0c 3q 0f 0s 0p], wmk 1.0 [0c 0q 0f 0s 0p], Distill 1.0 [0c 0q 0f 0s 0p], Blatter 1.0 [0c 0q 0f 0s 0p], Sitefi 1.0 [0c 0q 0f 0s 0p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
