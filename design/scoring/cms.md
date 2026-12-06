# Scoring: cms (Name a CMS or website builder)

156 answers (Bit Flip and Works on my machine left out); 4 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (1%) | 2 | 0 |
| npe | 18 (12%) | 18 | 0 |
| leak | 45 (29%) | 45 | 0 |
| race | 8 (5%) | 8 | 0 |
| heisenbug | 83 (53%) | 83 | 0 |

Same tier as today: 156/156 (100%).

## Off-by-one (2)

WordPress 5.8 [18472c 192711q 12f 0s], Wix 4.7 [19622c 792q 0f 0s]

## Null pointer exception (18)

Shopify 4.2 [23939c 8993q 1f 786s], Squarespace 4.2 [5025c 828q 0f 0s], Webflow 3.1 [1691c 276q 0f 0s], Drupal 3.1 [5300c 0q 13f 0s], Blogger 3.0* [6707c 2930q 0f 0s], Joomla 2.7 [3109c 15286q 6f 5173s], Weebly 2.7 [1406c 174q 0f 0s], Contentful 2.7 [763c 0q 0f 0s], Substack 2.5 [31304c 0q 0f 0s], Google Sites 2.5 [5653c 751q 0f 0s], Ghost 2.4 [1385c 0q 3f 0s], Magento 2.4 [2117c 38008q 1f 0s], WooCommerce 2.2 [1094c 33117q 0f 0s], Strapi 2.2 [0c 2848q 0f 0s], BigCommerce 2.0 [0c 1677q 0f 0s], Tumblr 2.0* [29814c 2061q 1f 0s], OpenCart 2.0 [123c 5334q 1f 0s], PrestaShop 1.9 [476c 5899q 4f 9273s]^

## Memory leak (45)

django CMS 1.9 [187c 1477q 0f 0s], Sitecore 1.8 [849c 6468q 0f 0s], vBulletin 1.8 [10428c 465q 0f 0s], GeoCities 1.8 [7977c 0q 0f 0s], Umbraco 1.8 [680c 4491q 0f 0s], phpBB 1.6 [2123c 594q 5f 0s], Craft CMS 1.6 [0c 240q 0f 0s], TYPO3 1.6 [865c 9622q 4f 0s], Adobe Experience Manager 1.5 [480c 5051q 0f 0s], Shopware 1.4 [247c 1500q 0f 0s], XenForo 1.4 [915c 130q 0f 0s], Movable Type 1.4 [281c 95q 0f 0s], osCommerce 1.4 [116c 352q 0f 0s], MyBB 1.4 [485c 212q 3f 0s], Grav 1.4 [354c 210q 2f 0s], MODX 1.4 [208c 1048q 0f 0s], Vanilla Forums 1.4 [190c 40q 1f 0s], Plone 1.3 [381c 2909q 2f 0s], October CMS 1.3 [126c 1600q 1f 0s], Kentico 1.3 [111c 1769q 0f 0s], Invision Community 1.2 [478c 51q 0f 0s], Liferay 1.2 [424c 6514q 1f 0s], Zen Cart 1.2 [87c 282q 0f 0s], DNN 1.2 [454c 3537q 0f 0s], ProcessWire 1.1 [115c 56q 0f 0s], Concrete CMS 1.1 [198c 584q 0f 0s], Bolt 1.1 [437c 314q 0f 0s], Orchard Project 1.1 [90c 2956q 3f 0s], Episerver 1.1 [311c 741q 0f 0s], Pimcore 1.0 [947c 362q 0f 0s], OpenCms 1.0 [109c 148q 0f 0s], Silverstripe CMS 1.0 [201c 2296q 0f 0s], ExpressionEngine 1.0 [71c 1262q 0f 0s], Flarum 1.0 [221c 12q 1f 16442s], dotCMS 1.0 [88c 102q 0f 0s], VirtueMart 1.0 [17c 714q 0f 0s], Medium 1.0* [7450c 55q 0f 0s], eZ Publish 1.0 [238c 205q 0f 0s], commercetools 0.8 [355c 84q 0f 0s], CMS Made Simple 0.8 [119c 84q 0f 0s], TeamSite 0.8 [81c 67q 0f 0s], ImpressPages 0.7 [12c 152q 0f 0s], Alchemy CMS 0.6 [36c 35q 0f 0s], C1 CMS 0.6 [12c 252q 0f 0s], Ibexa DXP 0.6 [105c 44q 0f 0s]

## Race condition (8)

Discourse 1.8 [1813c 0q 2f 0s], LiveJournal 1.5 [4878c 0q 0f 0s], SPIP 1.1 [1263c 17q 0f 0s], Textpattern 1.0 [58c 19q 0f 0s], Simple Machines Forum 1.0 [405c 20q 0f 0s], Omeka 0.8 [336c 22q 0f 0s], Telligent Community 0.7 [15c 22q 0f 0s], MojoPortal 0.6 [16c 14q 0f 0s]

## Heisenbug (83)

Sanity 1.8 [0c 0q 2f 0s], Wagtail 1.6 [306c 0q 0f 0s], Webnode 1.5 [124c 0q 0f 0s], Jimdo 1.4 [318c 0q 0f 0s], Tripod 1.3 [1271c 0q 0f 0s], Discuz! 1.3 [379c 0q 0f 0s], UCoz 1.2 [147c 0q 0f 0s], Pressbooks 1.2 [0c 0q 0f 0s], Webs 1.2 [393c 0q 0f 0s], Adobe Muse 1.2 [342c 0q 0f 0s], Tistory 1.1 [136c 0q 0f 0s], Spree Commerce 1.1 [91c 0q 0f 0s], PHP-Nuke 1.1 [854c 0q 0f 0s], Typepad 1.1 [316c 6q 0f 0s], Mambo 1.1 [230c 0q 0f 0s], Dreamwidth 1.1 [850c 0q 0f 0s], Micro.blog 1.1 [274c 0q 1f 0s], Known 1.1 [16c 0q 0f 0s], XOOPS 1.0 [249c 0q 3f 0s], Notion 1.0* [0c 0q 0f 0s], Overblog 1.0 [30c 0q 0f 0s], Yola 1.0 [257c 0q 0f 0s], OU Campus 1.0 [39c 0q 0f 0s], GetSimple CMS 0.9 [51c 0q 0f 0s], PageCloud 0.9 [18c 0q 0f 0s], Moonfruit 0.9 [85c 0q 0f 0s], Backdrop CMS 0.9 [113c 0q 1f 0s], PHP-Fusion 0.9 [140c 0q 0f 0s], Magnolia 0.9 [261c 0q 1f 0s], SiteW 0.8 [294c 0q 0f 0s], Cloud CMS 0.8 [53c 0q 0f 0s], CMSimple 0.8 [37c 0q 2f 0s], Nucleus CMS 0.8 [15c 0q 0f 0s], Big Medium 0.8 [0c 0q 0f 0s], Dotclear 0.8 [44c 0q 4f 0s], ContentBox Modular CMS 0.8 [0c 0q 0f 0s], Enonic XP 0.8 [21c 0q 1f 0s], Microweber 0.8 [10c 0q 0f 0s], Composr CMS 0.8 [0c 0q 0f 0s], Zesty.io 0.8 [31c 0q 0f 0s], FUDforum 0.7 [577c 0q 0f 0s], Ametys CMS 0.7 [11c 0q 0f 0s], Slash 0.7 [99c 0q 1f 0s], Tiki Wiki CMS Groupware 0.7 [1105c 0q 2f 225s], EZGenerator 0.7 [163c 0q 0f 0s], Phorum 0.7 [81c 0q 1f 0s], Jamroom 0.7 [10c 0q 0f 0s], NetObjects Fusion 0.7 [148c 0q 0f 0s], b2evolution 0.7 [75c 1q 0f 0s], Oracle WebCenter 0.7 [70c 0q 0f 0s], Censhare 0.6 [62c 0q 0f 0s], LifeType 0.6 [15c 0q 0f 0s], Google Page Creator 0.6 [125c 0q 0f 0s], Greymatter 0.6 [94c 0q 0f 0s], Serendipity 0.6 [62c 0q 2f 0s], Pixie 0.6 [0c 0q 4f 0s], Bricolage 0.6 [30c 0q 0f 0s], ImpressCMS 0.6 [0c 0q 0f 0s], Geeklog 0.6 [128c 0q 0f 0s], Midgard 0.6 [54c 0q 0f 0s] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]
