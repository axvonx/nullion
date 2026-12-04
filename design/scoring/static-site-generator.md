# Scoring: static-site-generator (Name a static site generator)

370 answers (Bit Flip and Works on my machine left out); 23 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 1 (0%) | 1 | 0 |
| npe | 14 (4%) | 14 | 0 |
| leak | 23 (6%) | 22 | 0 |
| race | 15 (4%) | 15 | 0 |
| heisenbug | 317 (86%) | 318 | 0 |

Same tier as today: 368/370 (99%).

## Off-by-one (1)

Next.js 6.0* [9298c 40766q 1f 0s]

## Null pointer exception (14)

Jekyll 4.1 [1108c 6342q 0f 0s], Hugo 3.6 [1414c 1327q 0f 0s], Gatsby 3.6 [309c 5966q 0f 0s], MkDocs 3.0 [375c 295q 8f 22579s], Astro 2.8 [0c 594q 2f 0s], Docusaurus 2.6 [0c 520q 0f 0s], Eleventy 2.5 [756c 272q 2f 20064s], Sphinx 2.4 [0c 0q 0f 0s], VuePress 2.4 [0c 245q 0f 0s], Hexo 2.3 [0c 281q 1f 41782s], Pelican 2.3 [0c 0q 0f 0s], VitePress 2.3 [0c 33q 0f 0s], Nuxt 2.2 [856c 12684q 0f 0s], GitBook 2.1 [0c 179q 0f 0s]

## Memory leak (23)

Zola 1.9 [0c 15q 26f 17625s], Docsify 1.8 [0c 41q 0f 0s], Statamic 1.8 [0c 59q 0f 0s], Octopress 1.7 [0c 351q 0f 0s], Gridsome 1.7 [0c 184q 0f 0s], blogdown 1.6 [0c 526q 0f 0s], SvelteKit 1.6 [0c 2738q 0f 0s], R Markdown 1.3 [0c 10740q 12f 89s], DocFX 1.3 [0c 133q 6f 4452s], Publii 1.3 [0c 0q 5f 7408s], Nanoc 1.3 [0c 97q 3f 2157s], bookdown 1.3 [0c 1038q 0f 0s], Jupyter Book 1.2 [0c 38q 0f 0s], DocPad 1.2 [0c 254q 0f 0s], Hakyll 1.2 [0c 80q 0f 0s], Lektor 1.1 [0c 58q 0f 0s], Metalsmith 1.0 [0c 59q 0f 0s], Jigsaw 0.9 [0c 519q 0f 0s], Analog 0.9 [0c 36q 15f 0s], React Static 0.9 [0c 38q 1f 10338s], Tags 0.6 [0c 11836q 3f 0s], Lego 0.4 [0c 245q 17f 0s], Blackhole 0.3 [0c 33q 2f 0s]

## Race condition (15)

mdBook 1.8 [0c 3q 33f 0s], Nikola 1.8 [0c 15q 10f 2747s], Antora 1.5 [0c 27q 3f 0s], Publish 1.5 [0c 0q 1f 4967s], Ikiwiki 1.4 [0c 14q 14f 0s], Sculpin 1.4 [0c 0q 1f 1481s], JBake 1.1 [0c 18q 3f 0s], Cactus 1.1 [0c 24q 0f 0s], Hyde 1.1 [0c 24q 2f 0s], Primo 1.1 [0c 0q 1f 2383s], Routify 0.6 [0c 18q 0f 0s], Scully 0.6 [0c 29q 0f 0s], Cobalt 0.5 [0c 0q 6f 1539s], Wintersmith 0.4 [0c 23q 0f 0s], Log4brains 0.3 [0c 0q 1f 1614s]

## Heisenbug (317)

iles 1.8 [0c 0q 0f 0s], Hepek 1.7 [0c 0q 0f 0s], Antwar 1.6 [0c 0q 0f 0s], Drupan 1.6 [0c 0q 0f 0s], Blo 1.6 [0c 0q 0f 0s], Jus 1.6 [0c 0q 0f 0s], Quarto 1.6 [694c 0q 8f 0s], entu-ssg 1.5 [0c 0q 0f 0s], wb 1.5 [0c 0q 0f 0s], Madoko 1.5 [0c 0q 0f 0s], onessg 1.5 [0c 0q 0f 0s], Minimal 1.4 [0c 0q 0f 0s], Slate 1.4 [0c 0q 3f 0s], Gridea 1.3 [0c 0q 3f 0s], Sapper 1.3 [0c 0q 0f 0s], Docpress 1.3 [0c 0q 0f 0s], Qgoda 1.2 [0c 1q 0f 0s], Lume 1.2 [0c 6q 3f 0s], Bolt 1.2 [0c 0q 0f 0s], 20ful 1.2 [0c 0q 0f 0s], dssg 1.2 [0c 0q 0f 0s], Ago 1.2 [0c 0q 0f 0s], Elsa 1.2 [0c 0q 0f 0s], picossg 1.2 [0c 0q 0f 0s], Poet 1.2 [0c 0q 1f 0s], Bestatic 1.1 [0c 0q 0f 0s], gssg 1.1 [0c 0q 2f 0s], idlisite 1.1 [0c 0q 0f 0s], Hasclunk 1.1 [0c 0q 0f 0s], Waffel 1.1 [0c 0q 0f 0s], Bridgetown 1.1 [0c 0q 0f 0s], Statue 1.1 [0c 0q 0f 0s], Brunch 1.1 [0c 0q 0f 0s], Yass 1.1 [15c 0q 0f 0s], Mangony 1.1 [0c 0q 0f 0s], Greenwood 1.0 [0c 0q 0f 0s], Grow 1.0 [0c 0q 0f 0s], Ruhoh 1.0 [0c 3q 0f 0s], wmk 1.0 [0c 0q 0f 0s], Sitefi 1.0 [0c 0q 0f 0s], Bake 1.0 [0c 0q 3f 0s], Baker 1.0 [0c 0q 1f 0s], Docnado 1.0 [0c 0q 0f 0s], Lerret 1.0 [0c 0q 0f 0s], Rspress 1.0* [0c 0q 0f 0s], Cryogen 1.0 [0c 0q 0f 0s], Teedoc 1.0 [0c 0q 0f 0s], Sitio 1.0 [0c 0q 0f 0s], Abell 1.0 [0c 0q 0f 0s], Expose 1.0 [0c 0q 2f 0s], Stacy 1.0 [0c 0q 0f 0s], Statie 0.9 [0c 0q 0f 0s], Roots 0.9 [0c 0q 0f 0s], Webby 0.9 [0c 0q 1f 0s], Yellow 0.9 [0c 0q 0f 0s], Frog 0.9 [0c 0q 0f 0s], Styx 0.9 [0c 0q 4f 232s], MarkBind 0.9 [0c 0q 0f 0s], Middleman 0.9 [0c 0q 1f 0s], Blogofile 0.9 [0c 0q 1f 0s] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]
