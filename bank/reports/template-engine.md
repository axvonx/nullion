# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: template.

## template-engine

31 candidates; 15 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Velocity | 0 | 3 | 48 | 0.80 | npe | counts | npe | — |
| doT ⚠ counts said npe | 0 | 1 | 22 | 0.80 | heisenbug | judge (override) | heisenbug | — |
| Jinja | 0 | 1 | 2 | 0.67 | off-by-one | judge | off-by-one | — |
| Handlebars | 0 | 1 | 1 | 0.57 | off-by-one | judge | off-by-one | — |
| Dust | 0 | 1 | 1 | 0.57 | heisenbug | judge | heisenbug | — |
| Template Toolkit | 0 | 4 | 0 | 0.40 | race | judge | race | — |
| xtemplate | 0 | 1 | 0 | 0.40 | heisenbug | judge | heisenbug | — |
| eco | 0 | 0 | 4 | 0.40 | heisenbug | judge | heisenbug | — |
| Mako | 0 | 0 | 2 | 0.27 | leak | judge | leak | — |
| EJS | 0 | 0 | 2 | 0.27 | race | judge | race | — |
| Haml | 0 | 0 | 2 | 0.27 | womm | pin | race | — |
| swig | 0 | 0 | 2 | 0.27 | heisenbug | judge | heisenbug | — |
| Mustache | 0 | 0 | 1 | 0.17 | off-by-one | judge | off-by-one | — |
| Tera | 0 | 0 | 1 | 0.17 | leak | judge | leak | — |
| Smarty | 0 | 0 | 0 | 0.00 | womm | pin | npe | — |
| Genshi | 0 | 0 | 0 | 0.00 | womm | pin | leak | — |
| Twig ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Thymeleaf ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Razor ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Pug ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Nunjucks ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Cheetah ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Jakarta Server Pages ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Open Power Template ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Template Attribute Language ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| WebMacro | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| ERuby ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FreeMarker ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Hogan ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| hmpl ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| marko ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): doT (counts said npe, now heisenbug)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## template-engine
_Name a template engine_

Works on my machine:
- [ ] Pug
- [ ] Haml
- [ ] Genshi
- [ ] Mustache
- [ ] Handlebars
- [ ] Smarty
- [ ] other: 

Bit Flip:
- [ ] Template Attribute Language
- [ ] Text Template Transformation Toolkit
- [ ] Open Power Template
- [ ] doT
- [ ] WebMacro
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 19 |
| harvest | done | 12 |
| filter | done | 35 |
| compare | done | 0 |
| escalate | done | 12 |
| merge | done | 5 |
| obvious | done | 15 |
| recall | failed | 59 |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

## Precision sample

20/20 sampled answers are members (100%); 20/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-11-29 07:42 UTC by scripts/bank/pipeline.py. Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/template-engine.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine PINNED BY AN LLM (WebMacro; Genshi, Haml, Smarty): the owner vets them
- scripts/bank/obvious-draft/template-engine.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 32, pass B kept 27 of 910 harvested lines |
| obvious coverage | PASS | 10/10 obvious answers accepted |
| head recall | PASS | 58/59 real probe answers playable (98%); 0 Inbox-only, 1 added to the Inbox; misses: Tornado templates (design/recall/template-engine-probe.md) |
| duplicates | WARN | 1 likely duplicate pairs: 'Erubis' duplicates 'Erubi' |
| link coverage | WARN | 27/68 answers have a verified link (40%); prompt link no |
| precision | PASS | 20/20 sampled answers are members (100%), 20/20 with acceptable tier |
| answer count | PASS | 68 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 4 | 4 |
| Works on my machine | 3 | 0 |
| Null pointer exception | 7 | 7 |
| Memory leak | 11 | 11 |
| Race condition | 11 | 11 |
| Heisenbug | 31 | 31 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 1.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## template-engine
_Name a template engine_

Works on my machine:
- [ ] Pug
- [ ] Haml
- [ ] Genshi
- [ ] Mustache
- [ ] Handlebars
- [ ] Smarty
- [ ] other: 

Bit Flip:
- [ ] Template Attribute Language
- [ ] Text Template Transformation Toolkit
- [ ] Open Power Template
- [ ] doT
- [ ] WebMacro
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 19 |
| harvest | done | 12 |
| filter | done | 35 |
| compare | done | 0 |
| escalate | done | 12 |
| merge | done | 5 |
| obvious | done | 15 |
| recall | done | 7 |
| dupes | done | 0 |
| links | done | 21 |
| precision | done | 27 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-01 03:14 UTC (Sonnet; precision check 0/1; flagged (stayed in the Inbox): Tornado templates (No source line supports it, so it rests on memory. Tornado's template module is real, but the answer is named after the web framework that ships it, and the scope excludes frameworks, keeping only the engine's own name. Race fits a specialist answer.))

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/template-engine.md: 0.
- Left for you in the Inbox: 1 (1 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-04 05:18 UTC (Sonnet; precision check 1/2; flagged (stayed in the Inbox): Stencil (No source line and no evidence of a template engine by this name. The Wikipedia hit is a namesake, and Stencil.js is a web-component compiler, which is out of scope as a build tool. Tier is moot.))

- Accepted into their suggested tiers as (auto), no source names them (1): Emblem.js.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/template-engine.md: 0.
- Left for you in the Inbox: 2 (2 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 02:21 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (32): Tornado templates, Stencil, art-template, Beard, CTPP, Carbone, Chevron, DotLiquid, Dwoo, ECT, Epsilon Generation Language, Fenom, GoRazor, Hamlit, Kajiki, Kid, Maud, Nevow, Qentem, RainTPL, RazorLight, Rocker, rust-mustache, Savant, Scalate, Scriban, Soy, Stubble, TinyButStrong, Trimou, Volt, Whisker.
- Folded into an existing answer as an alias (17): Django -> Django templates, GRMustache.swift -> Mustache, Handlebars-rust -> Handlebars, Handlebars.Net -> Handlebars, Handlebars.java -> Handlebars, Handlebars.scala -> Handlebars, JMustache -> Mustache, Jinja2Cpp -> Jinja, Laravel Blade -> Blade, liquid-rust -> Liquid, LiquidJS -> Liquid, Mustache.go -> Mustache, Mustache.java -> Mustache, Mustache.php -> Mustache, Pug4J -> Pug, Twig.js -> Twig, Velocity.js -> Velocity.
- Rejected to design/inbox-rejected/template-engine.md: 1.
- Left for you in the Inbox: 6 (6 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 05:22 UTC (Sonnet; precision check 6/6)

- Accepted into their suggested tiers as (auto), no source names them (6): Consolidate.js, Fluid, JStachio, Hepek, Hero, Raymond.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/template-engine.md: 2.
- Left for you in the Inbox: 2 (2 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 14:47 UTC (Sonnet; precision check 2/2)

- Accepted into their suggested tiers as (auto), no source names them (2): lua-resty-template, mstch.
- Folded into an existing answer as an alias (2): Blade One -> Blade, Apache FreeMarker -> FreeMarker.
- Rejected to design/inbox-rejected/template-engine.md: 3.
- Left for you in the Inbox: 4 (4 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:32 UTC (Sonnet; precision check 6/6)

- Accepted into their suggested tiers as (auto), no source names them (6): PHP Text Template, XSP, Facelets, JsRender, Markaby, Spyce.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/template-engine.md: 1.
- Left for you in the Inbox: 2 (2 unsure, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 02:54 UTC (Sonnet; its 1 unsure to Opus, which answered 1; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): Barber.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/template-engine.md: 1.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 06:03 UTC (Sonnet; its 4 unsure to Opus, which answered 4; precision check 8/10, second sample 10/10; flagged (stayed in the Inbox): ECR (ECR is a disambiguation page and I know of no template engine by this name. It is probably a confusion with ERB or EJS.); Heist (I know of no template engine named Heist, and there is no evidence it exists.))

- Accepted into their suggested tiers as (auto), no source names them (23): Antlers, Beetl, Chunk Templates, ClearSilver, Djula, Edge, Ginger, HTML::Mason, Hamlet, Hastache, Jade4j, Leaf, Mojo::Template, PHPTAL, Petal, Plim, Ramhorn, Rythm, Sailfish, Shpaml, templ, Text::Xslate, Underscore.js templates.
- Folded into an existing answer as an alias (1): Kainjow Mustache -> Mustache.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/template-engine.md: 0.
- Left for you in the Inbox: 2 (2 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-23 03:58 UTC (Sonnet; its 3 unsure to Opus, which answered 2; precision check 9/10; flagged (stayed in the Inbox): ECR (No source; I know of no template engine named ECR. Crystal has ECR (Embedded Crystal), but the evidence is only an unrelated disambiguation page and a model guess. Crystal's ECR is real, though, so it is a real embedded-code engine.))

- Accepted into their suggested tiers as (auto), no source names them (26): Heist, Ace, Airspeed, Amber, CL-EMB, Cosmo, Enlive, ErlyDTL, HEEx, Horrorshow, Jamon, Jtwig, NHaml, NVelocity, Nustache, Qute, Rinja, Ructe, Spark View Engine, Template::Alloy, Template::Tiny, Text::MicroTemplate, Yarte, bbmustache, fasttemplate, upon.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/template-engine.md: 1.
- Left for you in the Inbox: 3 (3 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:22 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (1): Spark -> Spark View Engine.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/template-engine.md: 1.
- Left for you in the Inbox: 1 (1 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
