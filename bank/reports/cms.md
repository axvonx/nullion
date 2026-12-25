# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: CMS, content management system, website builder, blog.

## cms

151 candidates; 124 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Contentful ⚠ counts said off-by-one | 2 | 429 | 266 | 1.00 | leak | judge (override) | leak | — |
| Webs ⚠ counts said off-by-one | 2 | 157 | 176 | 1.00 | race | judge (override) | race | — |
| Micro.blog ⚠ counts said npe | 0 | 422 | 125 | 0.77 | heisenbug | judge (override) | heisenbug | — |
| Known ⚠ counts said npe | 2 | 0 | 182 | 0.60 | heisenbug | judge (override) | heisenbug | — |
| Blogger | 0 | 41 | 35 | 0.57 | npe | counts | npe | — |
| Discourse | 0 | 20 | 15 | 0.45 | leak | counts | leak | — |
| Medium | 0 | 4 | 54 | 0.44 | leak | counts | npe | — |
| WordPress ⚠ counts said leak | 0 | 8 | 13 | 0.38 | off-by-one | judge (override) | off-by-one | — |
| Drupal | 0 | 9 | 6 | 0.33 | off-by-one | judge | off-by-one | — |
| Tumblr | 0 | 4 | 7 | 0.29 | npe | judge | npe | — |
| DNN | 0 | 0 | 28 | 0.26 | race | counts | race | — |
| Episerver | 0 | 3 | 6 | 0.26 | race | judge | race | — |
| Joomla | 0 | 2 | 4 | 0.21 | off-by-one | judge | off-by-one | — |
| Orchard Project | 0 | 1 | 6 | 0.21 | heisenbug | judge | heisenbug | — |
| October CMS | 0 | 5 | 1 | 0.20 | race | judge | race | — |
| Vanilla Forums | 0 | 0 | 11 | 0.19 | heisenbug | counts | race | — |
| LiveJournal | 0 | 0 | 5 | 0.14 | npe | judge | npe | — |
| Apache Roller | 0 | 0 | 4 | 0.12 | heisenbug | judge | heisenbug | — |
| TYPO3 | 0 | 1 | 1 | 0.11 | leak | judge | leak | — |
| Ghost | 0 | 0 | 2 | 0.08 | npe | judge | npe | — |
| Sanity | 0 | 0 | 2 | 0.08 | race | judge | race | — |
| Tripod | 0 | 0 | 2 | 0.08 | race | judge | race | — |
| Bricolage | 0 | 1 | 0 | 0.05 | heisenbug | judge | heisenbug | — |
| Django CMS | 0 | 1 | 0 | 0.05 | race | judge | race | — |
| Omeka | 0 | 1 | 0 | 0.05 | heisenbug | judge | heisenbug | — |
| Plone | 0 | 1 | 0 | 0.05 | leak | judge | leak | — |
| Serendipity | 0 | 1 | 0 | 0.05 | race | judge | race | — |
| Sitecore | 0 | 1 | 0 | 0.05 | race | judge | race | — |
| Backdrop CMS | 0 | 0 | 1 | 0.05 | race | judge | race | — |
| Slash | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| Subtext | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| Alchemy CMS ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Ametys CMS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ArsDigita Community System ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| b2evolution ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BEdita ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Big Medium ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Blosxom | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| Bolt ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| C1 CMS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CMS Made Simple ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| CMSimple ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Composr CMS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Concrete CMS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ContentBox Modular CMS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| dotCMS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dotclear ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dreamwidth ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| eZ Publish ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Enonic XP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ExpressionEngine ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Geeklog ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GetSimple CMS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Grav ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Greymatter ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ImpressCMS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ImpressPages ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ibexa DXP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Jamroom ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kentico ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| LifeType ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Liferay ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| MODX ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Magento ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Magnolia ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mambo ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Mediasurface ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Midgard ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MojoPortal ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Movable Type ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Newscoop ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Nucleus CMS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Novius OS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| OpenCms ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| osCommerce ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Overblog ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PHP-Fusion ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PHP-Nuke ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Phire CMS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Pimcore ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Pixie ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Pressbooks ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| PrestaShop ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ProcessWire ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Radio UserLand ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SPIP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Silex ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Silverstripe CMS ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| StoryServer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Textpattern ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Tistory ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Typepad ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| UCoz ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Umbraco ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Wagtail ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| WebGUI ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| WebMaker CMS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Webnode ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Wix ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| XOOPS ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Zen Cart ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Zesty.io ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Flarum ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| MyBB ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| phpBB ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Phorum ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Simple Machines Forum ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| vBulletin ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| XenForo ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| FUDforum ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Beehive Forum ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Discuz! ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ikonboard ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Invision Community ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| WooCommerce ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| OpenCart ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Shopware ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Spree Commerce ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Jimdo ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Weebly ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Webflow ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Moonfruit ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Yola ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Breezi ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Google Sites ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Google Page Creator ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SiteW ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TOWeb ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PageCloud ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Adobe Muse ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Microweber ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TeamSite ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Microsoft Content Management Server ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| OU Campus ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Censhare ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cloud CMS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Telligent Community ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Squarespace ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| VirtueMart ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| EZGenerator ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NetObjects Fusion ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Jadu ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Shopify ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Craft CMS ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Strapi ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| commercetools ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tiki Wiki CMS Groupware ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GeoCities ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Plumi ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ariadne ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Armstrong ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): Contentful (counts said off-by-one, now leak), Known (counts said npe, now heisenbug), WordPress (counts said leak, now off-by-one), Micro.blog (counts said npe, now heisenbug), Webs (counts said off-by-one, now race)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## cms
_Name a CMS or website builder_

Works on my machine:
- [ ] Joomla
- [ ] Textpattern
- [ ] Movable Type
- [ ] Grav
- [ ] Ghost
- [ ] other: 

Bit Flip:
- [ ] Greymatter
- [ ] Blosxom
- [ ] Radio UserLand
- [ ] ArsDigita Community System
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 7 |
| harvest | done | 0 |
| filter | done | 51 |
| compare | done | 0 |
| escalate | done | 11 |
| merge | done | 12 |
| aliases | done | 45 |
| recall | failed | 71 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## cms
_Name a CMS or website builder_

Works on my machine:
- [ ] Joomla
- [ ] Textpattern
- [ ] Movable Type
- [ ] Grav
- [ ] Ghost
- [ ] other: 

Bit Flip:
- [ ] Greymatter
- [ ] Blosxom
- [ ] Radio UserLand
- [ ] ArsDigita Community System
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 7 |
| harvest | done | 0 |
| filter | done | 51 |
| compare | done | 0 |
| escalate | done | 11 |
| merge | done | 12 |
| aliases | done | 45 |
| recall | failed | 4 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## cms
_Name a CMS or website builder_

Works on my machine:
- [ ] Joomla
- [ ] Textpattern
- [ ] Movable Type
- [ ] Grav
- [ ] Ghost
- [ ] other: 

Bit Flip:
- [ ] Greymatter
- [ ] Blosxom
- [ ] Radio UserLand
- [ ] ArsDigita Community System
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 7 |
| harvest | done | 0 |
| filter | done | 51 |
| compare | done | 0 |
| escalate | done | 11 |
| merge | done | 12 |
| aliases | done | 45 |
| recall | failed | 35 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## cms
_Name a CMS or website builder_

Works on my machine:
- [ ] Joomla
- [ ] Textpattern
- [ ] Movable Type
- [ ] Grav
- [ ] Ghost
- [ ] other: 

Bit Flip:
- [ ] Greymatter
- [ ] Blosxom
- [ ] Radio UserLand
- [ ] ArsDigita Community System
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 7 |
| harvest | done | 0 |
| filter | done | 51 |
| compare | done | 0 |
| escalate | done | 11 |
| merge | done | 12 |
| aliases | done | 45 |
| recall | done | 28 |
| links | done | 0 |
| precision | done | 8 |
| search | done | 3 |
| report | running |  |

## Precision sample

20/20 sampled answers are members (100%); 18/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-12-03 00:36 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/cms.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine are PRELIMINARY (Blosxom; no Works on my machine): the owner confirms or swaps them (reasons and contenders in the report)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 141, pass B kept 145 of 1189 harvested lines |
| obvious coverage | PASS | 23/23 obvious answers accepted |
| head recall | PASS | head 18/19 well-known probe answers playable (95%, bar 80% for claude-sonnet-5-5); all depths 45/60 (75%); 15 Inbox-only, 0 added to the Inbox; misses: Kirby, Statamic, ClassicPress, Directus, Payload, Storyblok, Prismic, Habari, Framer, Duda, Carrd, NodeBB ... (design/recall/cms-probe.md) |
| link coverage | PASS | 124/157 answers have an article (0 found now) (79%); score.py looks up the rest itself |
| precision | PASS | 20/20 sampled answers are members (100%), 18/20 with acceptable tier |
| answer count | PASS | 157 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | no existing category shares 10% of its answers |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 5 | 5 |
| Works on my machine | 0 | 0 |
| Null pointer exception | 13 | 13 |
| Memory leak | 17 | 17 |
| Race condition | 40 | 40 |
| Heisenbug | 81 | 81 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 47.

Source gaps (report only, adopting a source is the owner's call): 15 listed answers the bank lacks; 9 proposed sources exist (design/source-audit/cms.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: Blosxom**: Rael Dornfest's tiny single-file Perl blog engine kept posts as plain text files with no database, and almost nobody would type it, though it is real and well documented.
- **Works on my machine: none**: No candidate passes all three tests: Joomla, Movable Type, Ghost and Grav are sincere answers any tech-literate player knows, Textpattern is only a mid-depth favourite with no in-joke reputation, and the rest are simply obscure.

Contenders:

- Bit Flip: Greymatter: Noah Grey's 2000 blog engine powered early weblogs and is real and verifiable, but old-web bloggers might still recall it.
- Bit Flip: ArsDigita Community System: The dot-com-era open-source toolkit written in Tcl for AOLserver is genuinely exotic, but it is less clearly a CMS than the others.
- Bit Flip: Radio UserLand: Dave Winer's early desktop-based blogging tool is a real historical oddity few would type, though it is slightly more remembered among blogging historians.
- Works on my machine: PHP-Nuke: Old-web veterans bring it up for its infamous string of security holes, but many tech-literate players would type it sincerely, so it only nearly passes.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## cms
_Name a CMS or website builder_

Works on my machine:
- [ ] Joomla
- [ ] Textpattern
- [ ] Movable Type
- [ ] Grav
- [ ] Ghost
- [ ] other: 

Bit Flip:
- [ ] Greymatter
- [ ] Blosxom
- [ ] Radio UserLand
- [ ] ArsDigita Community System
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 7 |
| harvest | done | 0 |
| filter | done | 51 |
| compare | done | 0 |
| escalate | done | 11 |
| merge | done | 12 |
| aliases | done | 45 |
| recall | done | 5 |
| links | done | 0 |
| precision | done | 0 |
| search | done | 0 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 05:21 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (59): Kirby, Statamic, Contao, Mezzanine, ClassicPress, Directus, Payload, Storyblok, Prismic, Hygraph, Cockpit, KeystoneJS, Decap CMS, TinaCMS, ButterCMS, Contentstack, DatoCMS, Agility CMS, Typo, Habari, WriteFreely, Duda, Carrd, Framer, Tilda, Strikingly, Site123, Zyro, Saleor, Medusa, Sylius, Ecwid, Volusion, NodeBB, UBB.threads, Acquia, Hippo CMS, Jahia, Crafter CMS, Brightspot, SDL Tridion, Read the Docs, GitBook, Adobe Business Catalyst, Alfresco, Sling CMS, Bloomreach Experience Manager, CoreMedia Content Cloud, Exponent CMS, Midgard CMS, Netlify CMS, Nuxeo EP, OpenText TeamSite, OpenWGA, Oracle Content Management, Sellerdeck, Sitefinity, Zotonic, phpWebLog.
- Folded into an existing answer as an alias (1): Episerver CMS -> Episerver.
- Rejected to design/inbox-rejected/cms.md: 0.
- Left for you in the Inbox: 13 (13 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 14:17 UTC (Sonnet; precision check 6/6)

- Accepted into their suggested tiers as (auto), no source names them (6): Alfresco Community Edition, SharePoint, Blox CMS, LiveStreet CMS, ILCH CMS, Neos.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/cms.md: 1.
- Left for you in the Inbox: 13 (13 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:27 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (15): Microsoft SharePoint, LiveStreet, Business Catalyst, Diaryland, FatWire, iWeb, Nuxeo, Posterous, Readymag, Squidoo, Viaweb, Vox, WebPlus, Windows Live Spaces, XMLNuke.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/cms.md: 2.
- Left for you in the Inbox: 17 (17 unsure, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 02:08 UTC (Sonnet; its 16 unsure to Opus, which answered 14; precision check 6/9; flagged (stayed in the Inbox): ReadMe (No evidence it exists as a CMS; ReadMe (readme.com) is an API documentation platform, and the Wikipedia hit is README the file. Out as a documentation publisher/generic term.); Helpjuice (Knowledge-base SaaS, not a CMS or site builder; no source line supports it.); Mintlify (Documentation platform, kept from memory with no source line; docs generator is out of scope, and existence as a CMS is unsupported.))

- Accepted into their suggested tiers as (auto), no source names them (6): Traction TeamPage, Vialect, HUBzero, Maneno, Microsoft FrontPage, MindTouch.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/cms.md: 6.
- Left for you in the Inbox: 5 (5 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-23 03:40 UTC (Sonnet; its 256 unsure to Opus, which answered 254; precision check 9/10; flagged (stayed in the Inbox): Mintlify (Mintlify is a documentation platform (docs hosting/generator), listed by w3techs, but scope puts documentation generators out; though knowledge-base publishers like GitBook are listed as sub-kind, so borderline. Real product, hosted docs builder with web editor; accept as knowledge-base publisher.))

- Accepted into their suggested tiers as (auto), no source names them (693): 1C-Bitrix, Automad, Bear Blog, Big Cartel, Bludit, Builder.io, CS-Cart, Chyrp Lite, Circle, CloudCannon, Cosmic, Crownpeak, DedeCMS, EC-CUBE, Ektron, EmpireCMS, FirstSpirit, FlatPress, Flotiq, HTMLy, Halo, Hashnode, Homestead, Ingeniux CMS, Instapage, Keystatic, Kontent.ai, Leadpages, Mataroa, Mobirise, NetCat, PHPCMS, Percussion CMS, Pico, Plume, REDAXO, RedDot, Shift4Shop, Softr, Squidex, Svbtle, Sveltia CMS, Typecho, Typedream, UMI.CMS, Umso, Unbounce, Website Toolbox, WonderCMS, Xanga, XpressEngine, Yahoo! SiteBuilder, Z-BlogPHP, a-blog cms, baserCMS, microCMS, 123webshop, AVCMS, AbanteCart, Abicart, AdVantShop, Alboom ProSite, Alterian, Amiro.CMS, Anchor CMS, Apache Lenya, Aphix WebShop, Apostrophe, Apptegy, Arc XP, Arcadina, Ard Software, Argoweb, Artiphp, Artlogic, Aryanic, Atex MyType, Atilekt.NET, Atomer, Atypon Experience Platform, Auctores CMS, AxCMS.net, B12, BASE, BaseKit, Bcart, BentoBox, Beseller, BigTeams, bitweaver, Blastness, BlogEngine.NET, BlogFa, Blogg.se, BlueVoda, Bonda, BraDyCMS, Bridgeline Unbound, Brivity, BrowserCMS, Bubble, Builderall, Bumpa, CCV Shop, CM News, CMS.S3, CSZ CMS, Cafe24, Canva Website Builder, Cardápio Web, Cargo, Cart.com Online Store, Cartana, Cartum, Catalis, Cendyn CMS, CentralApp, Centralpoint, Chameleon CMS, Church Love, Chyrp, Cinc, CivicEngage, Clickeshop, CloudCart, Cloudrexx, Clupik, Cmsbox, Coaster CMS, Color Me Shop, Comitium, CommonSpot, Condeon, Contenido, Contens, Contensis, ContentXXL, Contentteller, Converty, CoreMedia, CorePublish CMS, Cotonti, Craftum, Creatium, CreativeCMS, Creem CMS, Croogo, CustomPublish, DIAFAN.CMS, Daisy, Danneo, DataLife Engine, Dealer Spike, Dealer.com, DealerOn, Dealerfire, Destoon, DigiFi, Dimofinf CMS, Dorik, DouPHP, Dourtal, Dragonfly CMS, Dropify, Dynamicweb, E-monsite, E37 Triton, EGOCMS, Easyweb, EditMaker, Edlio, Eleanor CMS, Emlog, Empretienda, Enduro.js, Enonic CMS, Enterrom, Eplica, Eshop‑rychle, Esprit Portal, Ewisoft Website Builder, FC2, FMG Suite, FairMate CMS, Fanke, Finalsite, Fiona CMS, Fission CMS, Flazio, FlexCMP, Flexbe, FlipBuilder, FluxBB, Flynax, Fo.ru, Foco Multimidia, FoodAmigos, Foodhub, Foorweb, Forbin PageBuilder, Fork CMS, Forosh Gostar, Fortune3, Fourthwall, Foxbright CMS, Freeway, FromTheRestaurant, Futureshop, GCMS Ajax CMS, GEM2GO, GOSS Content, GOViS, GXportal, Gloo, Gmenu, Go3Technology, Godomall, Goldfish, Gomag, GoodWeb, Government Site Builder, Graffiti CMS, GreatPages, Gruvi, GuestCentric, GuppY, Hatena Blog, Hero Foodie, Hoopstr, HostCMS, Hotelier CMS, HubSpot CMS, Hubt, I'm Web, IM Creator, IONOS MyWebsite, IPS Community Suite, Icordis CMS, IdeaSoft, IdoSell, ImageCMS, Imatrix, ImmoXXL, Imperia, ImpressPages CMS, Indexhibit, Infomaniak Site Creator, InkSoft, InstantCMS, InterRed, InteractRV, Internetkonzepte CMS, Intershop, Isotools Studio, IziSpot, Jalios, Jibres, Jieqi CMS, Jolojo, Jonah Systems, JouwWeb, Jumpseller, JustSystems Homepage Builder, Kajabi, Kenesis, Kenlo Imob, Kernel Video Sharing, KetShopweb, KimsQ, KingEshop, Kliqqi, Koken, Konimbo, Kooboo, Kooomo, Kopage, Kotisivukone, Kreatio CMS, Kryptronic, Kuick, LEAP, LPMotor, LPgenerator, LV Engine, Ladipage, Lauyan TOWeb, LEPTON CMS, LiBe CMS, Lightfunnels, Lined CMS, Linx, Litium, Live CMS, LiveEdit, LiveRez, Livedoor Blog, LnwShop, LocomotiveCMS, Lofty, LogiVert, Lovable, Luxury Presence, MANA Portal, Maakum, Mabisy, MadeForMed, Mailchimp Website Builder, MakeShop, MakeShop Korea, MakeWebEasy, Mango Blog, MaxSite CMS, Medios CMS, Melody, MemberGate, Menufy, MetInfo, Metro Publisher, Midasto, Mijnwebwinkel, Milestone CMS, Modern Campus Omni CMS, Modix, Monspark, Monstra, Motive, MotoCMS, Moya, Mr CMS, Mubashier, Mura CMS, Méthode, N2 CMS, NB Shop, NQcontent, NVDCMS, Namo WebEditor, NationBuilder, Navigate CMS, NetPlanet iCMS, Nethouse, News Studio, Newtenberg Engine, Next Generation CMS, Nicepage, Ning, NukeViet, Nuvemshop, OkayCMS, Oncord, One.com Website Builder, Onepage, Onepager, Onyx, Open Journal Systems, OpenACS CMS, OpenCities, Opennemas, Orbiz digiTrade, OrthodoxWS, Oxatis, PEIQ, PHPMyWind, PHPShop, PHPVibe, PageBreeze, Pagekit, Pangea CMS, PbootCMS, PencilBlue, Perch, Persina, PhotoDeck, PhotoShelter Beam, Pinegrow, Piranha CMS, PivotX, Pixieset, Pixpa, Plesk SiteBuilder, Pluck, Podia, PortUNA.cms, Portal Site Builder, Portfoliobox, Posthaven, Powergap, Praedium, Procurios, Profitroom Websites, Prontus, Public CMS, Public4u, Publishrr, PyroCMS, Quick 'n Easy Web Builder, Quick Homepage Maker, QuickSilk, RCMS, RapidWeaver, Ready Pro, Readyplanet, Real Geeks, RebelMouse, Redicom Prolepse, Restaumatic, Revize eGov CMS, Rhymix, Ring Publishing, Roadiz, RocketCake, Rozblog, SLAED, SUMOshop, SX CMS, Sabadkharid, SageFrame, Salla, Sandoba, Sandvox, Saprenco Website Builder, Sazito, SchoolSitePro, Scrivito, SeeCMS, Selly, Sense/Net, Setup.ru, Shop-Express, ShopCity, ShopEx, ShopFA, ShopFactory, ShopOS, ShopRoller, ShopSite, Shopage, Shoper, Shoplazza, Shopline, Shoprenter, Shoptec, ShoutCMS, ShuipFCMS, Sierra Interactive, Silva, Silvrback, SimDif, Simpleview, Siquando, Site Elements, Site.pro, SiteEdit, SiteExecutive, SiteFusion, SiteGrinder, SiteKreator, SitePad, SiteSpinner, Sitejet, Sitely, SiteVision, Sitezoogle, SitioSimple, Sitoper, Sky-Shop, SnapPages, SoSimple, Soholaunch, Solo Build It!, SoloDev CMS, SpringBuilder, Squiz Matrix, Stacey, StoreX, Storeep, Straightsell, Subrion CMS, Sulu, Sun-shop, SunLight CMS, SupeSite, Symphony CMS, SysCom, TWT Publisher, Taberna, Tangora Web CMS, Tendenci, TerminalFour, Thelia, ThinkCMF, Thinkindot, Thirty Bees, Tienda Negocio, TieredWorks, Titan CMS, Titanka CMS, TomatoCart, Topchef, Tremonia DXP, Trilogi, Truppo, Turbify Stores, Twilight CMS, Tymbrel, Typesetter CMS, UNAS, Ucraft, Ujione, Ultimize CMS, Unicorn Platform, Utabweb, VerseOne CMS, Verskis, Versoly, ViaShopModa, Vigbo, Virtu, Visual Page, Visualsoft, Vivvo, Voog, WBCE CMS, WEXBO, WMaker, WYSIWYG Web Builder, Web Page Maker, Web Presence Builder, Web Studio, Web.de SiteBuilder, WebAPP, WebAcappella, WebBoss, WebCreator, WebExpert, WebFronts, WebHare CMS, WebSee CMS, WebSelf, WebSite Tonight, WebSite X5, WebStarts, WebWeaver, Webcake, Weblication, Weblium, Webmotors Sites, WebsPlanet, Websale, Website World Website Builder, WebsiteBaker, Webtrade Siternity, Webydo, Webzi, Wenetic, Wfolio, WheelCMS, WideRange Galleries, Wifeo, Winter CMS, WiziShop, Woost, Wuilt, X-Cart, Xanario, Xara Web Designer, XynX, Yampi, Yclas, Yektaweb, Yo!Kart, YouCan, YoudianCMS, Yourdailydrive, ZMS, Zenfolio, Zeta Producer, Zing, Zinnia, abe, Acoustic Content, agitcms, airshipcms, alinea, Amplience, any-json-cms, apirocket, Apito, ApostropheCMS, appernetic, artgen, Atomic Server, Aventum, Blogody, Bloomreach, Bowtie, brain-GeoCMS, Brill, Burdy, Caisy, CMSWorks, Contember, Contenta, Contento, Contentrain, Cosmic JS, Crystallize, Daptin, Dialoguewise, doc2.site, Dossier, e+ CMS, e107, eFlorist, eGO Real Estate, ePages, ePublishing Systems, Editlayer, ekmPowershop, elcomCMS, ezEIP, fCMS, Flamelink, Flextype, flycode, Fridge, Frontaid, garchicms, GatherContent, Gentics Mesh, GitCMS, Gridly, Hashbrown, Headly, i-Box Portal Builder, i-SITE, iClicks, iHouseweb, iKISS, iMod CMS, iMotor, iPlasmaCMS2, iTopPlus CMS, iWink CMS, ikas, inCMS, ionas, iwms, JekyllPad, jsHarmony CMS, LeadCMS, Lexas CMS, Manifest, MyFactory, newICTea CMS, NodeWrite, onpublix, openElement, Orchard Core, pH7 Builder, Pages CMS, phpWCMS, pixelesq, Plasmic, plenti, pmkin, Ponzu, PragmaMX, Prepr, Prose.io, Quintype, React Bricks, redFACT, Rooftop CMS, sNews, Siteleaf, sitepins, Slicknode, spearly, spinal, suncel, Superdesk, TakeShape, terminuscms, tritan-cms, troglio, typewriter, Umbraco HeartCore, Unite CMS, usecue-cms, wBuy, webEdition, Webiny.
- Folded into an existing answer as an alias (1): Sites -> Google Sites.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/cms.md: 9.
- Left for you in the Inbox: 7 (7 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-24 17:33 UTC (Sonnet; its 3 unsure to Opus, which answered 3; precision check 9/10; flagged (stayed in the Inbox): Pika (Unsure pika.page exists as a site builder; the Wikipedia Pika is an animal, and the name is ambiguous with Pika AI video. Not confident it is real.))

- Accepted into their suggested tiers as (auto), no source names them (9): Blocs, Camaleon CMS, Datenstrom Yellow, Durable, Gnuboard, Sellfy, Super, Twill, Typemill.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/cms.md: 0.
- Left for you in the Inbox: 8 (8 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:18 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/cms.md: 4.
- Left for you in the Inbox: 4 (4 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
