# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: webcomic, comic.

## webcomic

278 candidates; 272 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Questionable Content | 0 | 0 | 1 | 0.40 | off-by-one | judge | off-by-one | — |
| User Friendly | 0 | 0 | 1 | 0.40 | leak | judge | leak | — |
| Minus | 0 | 0 | 1 | 0.40 | heisenbug | judge | heisenbug | — |
| Real Life | 0 | 0 | 1 | 0.40 | race | judge | race | — |
| Pixel | 0 | 3 | 8 | 0.40 | heisenbug | judge | heisenbug | — |
| xkcd ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| Penny Arcade ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| Homestuck ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| Dinosaur Comics ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| Cyanide and Happiness ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Order of the Stick ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Ctrl+Alt+Del ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Megatokyo ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| PvP ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Girl Genius ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Atomic Robo ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| The Perry Bible Fellowship ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Gunnerkrigg Court ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Achewood ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Sinfest ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Dresden Codak ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Hark! A Vagrant ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Erfworld ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Oglaf ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Schlock Mercenary ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Wondermark ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Toothpaste for Dinner ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| The Adventures of Dr. McNinja ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| A Softer World ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Nimona ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Kill Six Billion Demons ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Strong Female Protagonist ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| SuperMutant Magic Academy ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Sarah's Scribbles ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Terminal Lance ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Bad Machinery ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Check, Please! ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Cursed Princess Club ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| UnOrdinary ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Finnish Nightmares ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Angry Little Girls ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Kevin and Kell ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Diesel Sweeties ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Goblins ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Argon Zark! ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bob the Angry Flower ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Explodingdog ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Doctor Fun | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| Narbonic ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Sabrina Online ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Scary Go Round ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Sheldon ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Unshelved ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| The Joy of Tech ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Digger ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| FreakAngels ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Girls With Slingshots ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Savage Chickens ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Ozy and Millie ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Buck Godot ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Get Your War On ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Breaking Cat News ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Cucumber Quest ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Battlepug ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bad Reporter ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Templar, Arizona ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Sleepless Domain ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Taproot ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Ava's Demon ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| PhD Comics ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Sluggy Freelance ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Least I Could Do ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Hyperbole and a Half ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Saturday Morning Breakfast Cereal ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Axe Cop ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Tower of God ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Solo Leveling ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Lore Olympus ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| True Beauty ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Lookism ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| 8-Bit Theater ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Awkward Zombie ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Brawl in the Family ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Garfield Minus Garfield ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Goats ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Gunshow ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Jesus and Mo ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Lackadaisy ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Looking for Group ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Married to the Sea ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Octopus Pie ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Polandball ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Yehuda Moon and the Kickstand Cyclery ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Zen Pencils ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Existential Comics ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Unsounded ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Paranatural ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Eleceed ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Omniscient Reader's Viewpoint ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Cheese in the Trap ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Along with the Gods ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Astounding Space Thrills ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Barkeater Lake ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bob and George ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Boots and Pup ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Boy on a Stick and Slither ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Broken Saints ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Buttercup Festival ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Casey and Andy ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Day by Day ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dueling Analogs ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Eben 07 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Fetus-X ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GU Comics ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Inverloch ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Jane's World ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Johnny Wander ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Lethargic Lad ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Little Dee ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Loxie & Zoot ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Makeshift Miracle ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Multiplex ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ménage à 3 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Nothing Nice to Say ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Oh My Gods! ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PS238 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Pictures for Sad Children ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Pokey the Penguin ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Red String ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sandra and Woo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Shooting War ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Shutterbug Follies ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Skin Horse ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sokora Refugees ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Spamusement! ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Subnormality ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Surviving the World ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| The Black Cherry Bombshells ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| The Dreamland Chronicles ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| The PC Weenies ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| The Phoenix Requiem ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Theater Hopper ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Van Von Hunter ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Wally and Osborne ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| What the Duck ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| White Ninja ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Pepper&Carrot ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Whomp! ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Zahra's Paradise ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Qahera ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tahilalats ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Si Juki ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bugcat Capoo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sweet Home ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| The Gamer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Castle Swimmer ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Agents of the Realm ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| The Oatmeal ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| One-Punch Man ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Noblesse ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Hetalia: Axis Powers ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Space Boy ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Demonology 101 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dicebox ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Guilded Age ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Monster Pulse ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Nowhere Girl ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Polymer City Chronicles ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Skin Deep ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| No Rest for the Wicked ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ugly Hill ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| When I Am King ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Platinum Grit ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sosiaalisesti rajoittuneet ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Salamander Dream ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| All Saints Street ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Laugh-Out-Loud Cats ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| New Adventures of Queen Victoria ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Planet Karen ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PartiallyClips ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mom's Cancer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| The Awkward Yeti ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Jellaby ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Nodwick ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Henchgirl ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dandadan ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Spy × Family ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Kaiju No. 8 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Wotakoi: Love Is Hard for Otaku ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Chiikawa ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| On a Sunbeam ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Witch Creek Road ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Namesake ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mob Psycho 100 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| MS Paint Adventures ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Copper ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Red Meat ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| The Beginning After the End ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Who Made Me a Princess ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Stand Still, Stay Silent ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Misaeng ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| A Lesson Is Learned but the Damage Is Irreversible ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| A Modest Destiny ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Afghanis-tan ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bobbins ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bruno ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| El Listo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Elsie Hooper ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Fission Chicken ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Fuzzy Knights ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Galaxion ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Girly ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Gods of Arr-Kelaan ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| High Moon ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Hitlercito ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ma vie est tout à fait fascinante ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Pibgorn ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Raruto ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sanitary Panels ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sin Titulo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Snafu Comics ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sugarshock! ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| The Meek ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| The Ongoing Adventures of Rocket Llama ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Town Called Dobson ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| XDragoon ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Witchy ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Hexie Farm ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Release that Witch ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Under One Person ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Spiritpact ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Why Raeliana Ended Up at the Duke's Mansion ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Villains Are Destined to Die ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| The Greatest Estate Developer ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Return of the Blossoming Blade ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Shadowbinders ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Third Shift Society ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tiger, Tiger ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Welcome to Convenience Store ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Nano List ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Never Satisfied ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Live with Yourself! ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Let's Play ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| JL8 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Seasons of Blossom ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Unnie, I Like You! ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Suitor Armor ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Morgana and Oz ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| O Human Star ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sunstone ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Wind Breaker ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| The Fox Sister ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Working Daze ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Where the Buffalo Roam ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dr. Frost ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| The Really Heavy Greatcoat ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Gosu ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Death-Day ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| All of Us Are Dead ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| The Pain – When Will It End? ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Arbit Choudhury ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Combo Rangers ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Slow Wave ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bucko ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Erma ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Heterogenia Linguistico ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Hooky ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Irina: The Vampire Cosmonaut ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kindergarten Wars ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Motherlover ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Rain ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Vampire Cheerleaders ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Widdershins ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Wumo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Orange Marmalade ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Outrage ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Fangs ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| The Boxer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): none

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none


## Precision sample

20/20 sampled answers are members (100%); 19/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-12-06 01:55 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/webcomic.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine are PRELIMINARY (Doctor Fun; no Works on my machine): the owner confirms or swaps them (reasons and contenders in the report)
- scripts/bank/obvious-draft/webcomic.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 460, pass B kept 340 of 3192 harvested lines |
| obvious coverage | PASS | 30/30 obvious answers accepted |
| head recall | PASS | head 7/8 well-known probe answers playable (88%, bar 80% for claude-sonnet-5-5); all depths 63/77 (82%); 0 Inbox-only, 14 added to the Inbox; misses: Applegeeks, Mac Hall, Little Gamers, Chainsawsuit, Shortpacked!, El Goonish Shive, Rice Boy, Buttersafe, Poorly Drawn Lines, Cat and Girl, CommitStrip, Bug Martini ... (design/recall/webcomic-probe.md) |
| link coverage | PASS | 236/270 answers have an article (236 found now) (87%); score.py looks up the rest itself |
| precision | PASS | 20/20 sampled answers are members (100%), 19/20 with acceptable tier |
| answer count | PASS | 270 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | no existing category shares 10% of its answers |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 5 | 5 |
| Works on my machine | 0 | 0 |
| Null pointer exception | 13 | 13 |
| Memory leak | 27 | 27 |
| Race condition | 85 | 85 |
| Heisenbug | 139 | 139 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 25.

Source gaps (report only, adopting a source is the owner's call): 14 listed answers the bank lacks; 17 proposed sources exist (design/source-audit/webcomic.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: Doctor Fun**: first: Doctor Fun, launched by David Farley in September 1993, is widely cited as the first comic published on the World Wide Web.
- **Works on my machine: none**: The famous in-joke webcomics (Garfield Minus Garfield, Axe Cop, Polandball) are either widely known sincere answers or have a doubtful web-first status. The deep cuts like Achewood are already on the typical-answer list, so typing them signals little.

Contenders:

- Bit Flip: Axe Cop: oddity: Axe Cop was written by 5-year-old Malachai Nicolle and drawn by his adult brother Ethan Nicolle, then adapted into an animated series on Fox's Animation Domination High-Def.
- Bit Flip: Argon Zark!: first: Argon Zark!, started in 1995, was one of the first comics built for the web, using hyperlinks and animated GIFs in its pages.
- Works on my machine: Achewood: Comic nerds name it as the cult favourite, thanks to Ray and Roast Beef and the Great Outdoor Fight, but it is on the typical-answer list, so it may be too widely known to signal anything.
- Works on my machine: Polandball: Players bring up this country-stereotype meme comic as a joke pick, though it is a meme more than a classic webcomic.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## webcomic
_Name a webcomic_

Works on my machine:
- [ ] Achewood
- [ ] Dresden Codak
- [ ] Toothpaste for Dinner
- [ ] Sinfest
- [ ] Axe Cop
- [ ] Hark! A Vagrant
- [ ] The Perry Bible Fellowship
- [ ] Garfield Minus Garfield
- [ ] Polandball
- [ ] Diesel Sweeties
- [ ] Goblins
- [ ] other: 

Bit Flip:
- [ ] Argon Zark!
- [ ] Bob the Angry Flower
- [ ] Explodingdog
- [ ] A Softer World
- [ ] Narbonic
- [ ] A Lesson Is Learned but the Damage Is Irreversible
- [ ] Get Your War On
- [ ] Doctor Fun
- [ ] Axe Cop
- [ ] Sosiaalisesti rajoittuneet
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 14 |
| harvest | done | 0 |
| filter | done | 82 |
| compare | done | 0 |
| escalate | done | 79 |
| merge | done | 32 |
| aliases | done | 45 |
| recall | done | 100 |
| links | done | 0 |
| precision | done | 8 |
| search | done | 2 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 15:05 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (21): Red Meat, Girly, Hitlercito, Hexie Farm, Death-Day, Pixel, Rain, Wumo, Applegeeks, Mac Hall, Little Gamers, Chainsawsuit, Shortpacked!, El Goonish Shive, Rice Boy, Buttersafe, Poorly Drawn Lines, Cat and Girl, CommitStrip, Bug Martini, Penny and Aggie.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/webcomic.md: 3.
- Left for you in the Inbox: 1 (1 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-25 12:31 UTC (Sonnet; its 4 unsure to Opus, which answered 4; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (53): Help Desk, Adventures of God, Alice and the Nightmare, Bastard, Bonkers World, Bouletcorp, Boyfriends, Carry On, Dan and Mab's Furry Adventures, Daughter of the Lilies, Extra Fabulous Comics, False Knees, Fowl Language, Fox Spirit Matchmaker, Freefall, Hardcore Leveling Warrior, Hell's Paradise: Jigokuraku, Housepets!, I Love Yoo, Les Autres Gens, Loading Artist, Lumine, Mage & Demon Queen, Malvados, Midnight Poppy Land, MonkeyUser, Mr. Lovenstein, Nichtlustig, Not Invented Here, Owlturd, Peter & Company, Pizzacake, Prequel, Purple Hyacinth, Rakshasa Street, Recovery of an MMO Junkie, Safely Endangered, Savestate, Silver Guardian, Siren's Lament, Strange Planet, SubZero, The Breaker: Eternal Force, The God of High School, The Outcast, Their Story, Tomo-chan Is a Girl!, TwoKinds, Um Sábado Qualquer, War and Peas, Wilde Life, Work Chronicles, turnoff.us.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/webcomic.md: 2.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
