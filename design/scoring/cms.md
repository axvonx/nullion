# Scoring: cms (Name a CMS or website builder)

156 answers (Bit Flip and Works on my machine left out); 4 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (1%) | 2 | 0 |
| npe | 18 (12%) | 18 | 0 |
| leak | 47 (30%) | 45 | 0 |
| race | 11 (7%) | 8 | 0 |
| heisenbug | 78 (50%) | 83 | 0 |

Same tier as today: 150/156 (96%).

## Off-by-one (2)

WordPress 5.8 [18472c 192711q 12f 0s 4183p], Wix 4.7 [19622c 792q 0f 0s 15p]

## Null pointer exception (18)

Shopify 4.2 [23939c 8993q 1f 786s 1832p], Squarespace 4.2 [5025c 828q 0f 0s 463p], Webflow 3.1 [1691c 276q 0f 0s 236p], Drupal 3.1 [5300c 0q 13f 0s 0p], Blogger 3.0* [6707c 2930q 0f 0s 1380p], Joomla 2.7 [3109c 15286q 6f 5173s 61p], Weebly 2.7 [1406c 174q 0f 0s 58p], Contentful 2.7 [763c 0q 0f 0s 0p], Substack 2.5 [31304c 0q 0f 0s 8084p], Google Sites 2.5 [5653c 751q 0f 0s 64p], Ghost 2.4 [1385c 0q 3f 0s 0p], Magento 2.4 [2117c 38008q 1f 0s 66p], WooCommerce 2.2 [1094c 33117q 0f 0s 180p], Strapi 2.2 [0c 2848q 0f 0s 48p], BigCommerce 2.0 [0c 1677q 0f 0s 18p], Tumblr 2.0* [29814c 2061q 1f 0s 512p], OpenCart 2.0 [123c 5334q 1f 0s 5p], PrestaShop 1.9 [476c 5899q 4f 9273s 15p]^

## Memory leak (47)

django CMS 1.9 [187c 1477q 0f 0s 7p], Sitecore 1.8 [849c 6468q 0f 0s 9p], vBulletin 1.8 [10428c 465q 0f 0s 78p], GeoCities 1.8 [7977c 0q 0f 0s 452p], Umbraco 1.8 [680c 4491q 0f 0s 9p], phpBB 1.6 [2123c 594q 5f 0s 287p], Craft CMS 1.6 [0c 240q 0f 0s 11p], TYPO3 1.6 [865c 9622q 4f 0s 8p], Adobe Experience Manager 1.5 [480c 5051q 0f 0s 0p], LiveJournal 1.5 [4878c 0q 0f 0s 162p], Shopware 1.4 [247c 1500q 0f 0s 3p], XenForo 1.4 [915c 130q 0f 0s 26p], Movable Type 1.4 [281c 95q 0f 0s 0p], osCommerce 1.4 [116c 352q 0f 0s 0p], MyBB 1.4 [485c 212q 3f 0s 11p], Grav 1.4 [354c 210q 2f 0s 2p], MODX 1.4 [208c 1048q 0f 0s 6p], Vanilla Forums 1.4 [190c 40q 1f 0s 1p], Plone 1.3 [381c 2909q 2f 0s 16p], October CMS 1.3 [126c 1600q 1f 0s 2p], Kentico 1.3 [111c 1769q 0f 0s 2p], Invision Community 1.2 [478c 51q 0f 0s 3p], Liferay 1.2 [424c 6514q 1f 0s 4p], Zen Cart 1.2 [87c 282q 0f 0s 2p], DNN 1.2 [454c 3537q 0f 0s 1p], ProcessWire 1.1 [115c 56q 0f 0s 12p], Dreamwidth 1.1 [850c 0q 0f 0s 106p], Concrete CMS 1.1 [198c 584q 0f 0s 1p], Bolt 1.1 [437c 314q 0f 0s 0p], Orchard Project 1.1 [90c 2956q 3f 0s 1p], Episerver 1.1 [311c 741q 0f 0s 5p], Pimcore 1.0 [947c 362q 0f 0s 1p], OpenCms 1.0 [109c 148q 0f 0s 0p], Silverstripe CMS 1.0 [201c 2296q 0f 0s 1p], ExpressionEngine 1.0 [71c 1262q 0f 0s 2p], Flarum 1.0 [221c 12q 1f 16442s 21p], dotCMS 1.0 [88c 102q 0f 0s 0p], VirtueMart 1.0 [17c 714q 0f 0s 1p], Medium 1.0* [7450c 55q 0f 0s 4231p], eZ Publish 1.0 [238c 205q 0f 0s 3p], commercetools 0.8 [355c 84q 0f 0s 5p], CMS Made Simple 0.8 [119c 84q 0f 0s 0p], TeamSite 0.8 [81c 67q 0f 0s 0p], ImpressPages 0.7 [12c 152q 0f 0s 0p], Alchemy CMS 0.6 [36c 35q 0f 0s 0p], C1 CMS 0.6 [12c 252q 0f 0s 0p], Ibexa DXP 0.6 [105c 44q 0f 0s 1p]

## Race condition (11)

Discourse 1.8 [1813c 0q 2f 0s 0p], Sanity 1.8 [0c 0q 2f 0s 45p], Pressbooks 1.2 [0c 0q 0f 0s 31p], Typepad 1.1 [316c 6q 0f 0s 70p], SPIP 1.1 [1263c 17q 0f 0s 0p], Micro.blog 1.1 [274c 0q 1f 0s 33p], Textpattern 1.0 [58c 19q 0f 0s 10p], Simple Machines Forum 1.0 [405c 20q 0f 0s 3p], Omeka 0.8 [336c 22q 0f 0s 5p], Telligent Community 0.7 [15c 22q 0f 0s 0p], MojoPortal 0.6 [16c 14q 0f 0s 0p]

## Heisenbug (78)

Wagtail 1.6 [306c 0q 0f 0s 0p], Webnode 1.5 [124c 0q 0f 0s 1p], Jimdo 1.4 [318c 0q 0f 0s 3p], Tripod 1.3 [1271c 0q 0f 0s 0p], Discuz! 1.3 [379c 0q 0f 0s 2p], UCoz 1.2 [147c 0q 0f 0s 1p], Webs 1.2 [393c 0q 0f 0s 3p], Adobe Muse 1.2 [342c 0q 0f 0s 0p], Tistory 1.1 [136c 0q 0f 0s 3p], Spree Commerce 1.1 [91c 0q 0f 0s 0p], PHP-Nuke 1.1 [854c 0q 0f 0s 10p], Mambo 1.1 [230c 0q 0f 0s 0p], Known 1.1 [16c 0q 0f 0s 0p], XOOPS 1.0 [249c 0q 3f 0s 1p], Notion 1.0* [0c 0q 0f 0s 0p], Overblog 1.0 [30c 0q 0f 0s 0p], Yola 1.0 [257c 0q 0f 0s 0p], OU Campus 1.0 [39c 0q 0f 0s 0p], GetSimple CMS 0.9 [51c 0q 0f 0s 0p], PageCloud 0.9 [18c 0q 0f 0s 0p], Moonfruit 0.9 [85c 0q 0f 0s 0p], Backdrop CMS 0.9 [113c 0q 1f 0s 2p], PHP-Fusion 0.9 [140c 0q 0f 0s 1p], Magnolia 0.9 [261c 0q 1f 0s 0p], SiteW 0.8 [294c 0q 0f 0s 0p], Cloud CMS 0.8 [53c 0q 0f 0s 0p], CMSimple 0.8 [37c 0q 2f 0s 3p], Nucleus CMS 0.8 [15c 0q 0f 0s 0p], Big Medium 0.8 [0c 0q 0f 0s 0p], Dotclear 0.8 [44c 0q 4f 0s 1p], ContentBox Modular CMS 0.8 [0c 0q 0f 0s 0p], Enonic XP 0.8 [21c 0q 1f 0s 0p], Microweber 0.8 [10c 0q 0f 0s 0p], Composr CMS 0.8 [0c 0q 0f 0s 1p], Zesty.io 0.8 [31c 0q 0f 0s 0p], FUDforum 0.7 [577c 0q 0f 0s 1p], Ametys CMS 0.7 [11c 0q 0f 0s 0p], Slash 0.7 [99c 0q 1f 0s 2p], Tiki Wiki CMS Groupware 0.7 [1105c 0q 2f 225s 1p], EZGenerator 0.7 [163c 0q 0f 0s 0p], Phorum 0.7 [81c 0q 1f 0s 0p], Jamroom 0.7 [10c 0q 0f 0s 1p], NetObjects Fusion 0.7 [148c 0q 0f 0s 0p], b2evolution 0.7 [75c 1q 0f 0s 1p], Oracle WebCenter 0.7 [70c 0q 0f 0s 0p], Censhare 0.6 [62c 0q 0f 0s 0p], LifeType 0.6 [15c 0q 0f 0s 0p], Google Page Creator 0.6 [125c 0q 0f 0s 0p], Greymatter 0.6 [94c 0q 0f 0s 0p], Serendipity 0.6 [62c 0q 2f 0s 0p], Pixie 0.6 [0c 0q 4f 0s 0p], Bricolage 0.6 [30c 0q 0f 0s 0p], ImpressCMS 0.6 [0c 0q 0f 0s 0p], Geeklog 0.6 [128c 0q 0f 0s 2p], Midgard 0.6 [54c 0q 0f 0s 0p], WebMaker CMS 0.6 [0c 0q 0f 0s 0p], Subtext 0.5 [0c 0q 0f 0s 0p], TOWeb 0.5 [38c 0q 0f 0s 0p], Newscoop 0.5 [0c 3q 0f 0s 0p], Beehive Forum 0.5 [239c 0q 3f 0s 0p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
