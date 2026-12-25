# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: mobile game, Android, iOS, iPhone, Java ME.

## mobile-game

1000 candidates; 947 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| One ⚠ counts said off-by-one | 315 | 2547 | 13570 | 1.00 | heisenbug | judge (override) | heisenbug | — |
| Threes ⚠ counts said off-by-one | 5 | 23 | 2078 | 0.98 | leak | judge (override) | leak | — |
| Prune ⚠ counts said npe | 0 | 8 | 141 | 0.75 | heisenbug | judge (override) | heisenbug | — |
| Cars ⚠ counts said npe | 0 | 6 | 96 | 0.68 | race | judge (override) | race | — |
| Surviv.io ⚠ counts said npe | 0 | 6 | 39 | 0.62 | race | judge (override) | race | — |
| Pokémon Go | 0 | 8 | 5 | 0.53 | off-by-one | judge | off-by-one | — |
| DomiNations | 0 | 1 | 269 | 0.53 | leak | counts | race | — |
| Collapse! | 2 | 0 | 173 | 0.48 | leak | counts | race | — |
| Retry ⚠ counts said leak | 7 | 0 | 26 | 0.44 | heisenbug | judge (override) | heisenbug | — |
| Agar.io | 0 | 4 | 3 | 0.39 | npe | judge | npe | — |
| Bounce | 6 | 0 | 12 | 0.38 | leak | counts | leak | — |
| Snakes | 0 | 4 | 1 | 0.34 | race | judge | race | — |
| Snake | 0 | 4 | 1 | 0.34 | off-by-one | judge | off-by-one | — |
| The Sims 3 ⚠ counts said race | 0 | 0 | 59 | 0.29 | npe | judge (override) | npe | — |
| Hackers | 0 | 1 | 9 | 0.29 | heisenbug | judge | heisenbug | — |
| Flight Control | 0 | 1 | 6 | 0.27 | race | judge | race | — |
| Angry Birds | 0 | 2 | 1 | 0.25 | off-by-one | judge | off-by-one | — |
| Akinator ⚠ counts said race | 0 | 0 | 28 | 0.24 | npe | judge (override) | npe | — |
| Minecraft ⚠ counts said heisenbug | 0 | 0 | 18 | 0.21 | off-by-one | judge (override) | off-by-one | — |
| 60 Seconds! | 1 | 0 | 5 | 0.20 | race | judge | race | — |
| QuizUp | 0 | 1 | 1 | 0.18 | race | judge | race | — |
| Tetris | 0 | 1 | 1 | 0.18 | npe | judge | npe | — |
| Worms | 0 | 1 | 1 | 0.18 | leak | judge | leak | — |
| Valorant Mobile | 1 | 0 | 2 | 0.15 | leak | judge | leak | — |
| Uno | 0 | 0 | 6 | 0.14 | npe | judge | npe | — |
| Final Fantasy | 0 | 1 | 0 | 0.13 | leak | judge | leak | — |
| Icebreaker: A Viking Voyage | 0 | 1 | 0 | 0.13 | heisenbug | judge | heisenbug | — |
| Final Fantasy Brave Exvius | 0 | 1 | 0 | 0.13 | race | judge | race | — |
| Slither.io | 0 | 1 | 0 | 0.13 | npe | judge | npe | — |
| Mr Love: Queen's Choice | 0 | 1 | 0 | 0.13 | heisenbug | judge | heisenbug | — |
| Candy Crush Saga | 0 | 0 | 4 | 0.11 | off-by-one | judge | off-by-one | — |
| Osu! | 0 | 0 | 4 | 0.11 | leak | judge | leak | — |
| Reset Generation | 2 | 0 | 0 | 0.11 | heisenbug | judge | heisenbug | — |
| 4 Pics 1 Word | 0 | 0 | 3 | 0.10 | npe | judge | npe | — |
| Monopoly | 0 | 0 | 2 | 0.08 | npe | judge | npe | — |
| Strata | 0 | 0 | 2 | 0.08 | heisenbug | judge | heisenbug | — |
| The Sims 2 | 0 | 0 | 2 | 0.08 | leak | judge | leak | — |
| Blocksworld | 0 | 0 | 2 | 0.08 | heisenbug | judge | heisenbug | — |
| Dead Space | 1 | 0 | 0 | 0.07 | race | judge | race | — |
| Zombies!!! | 1 | 0 | 0 | 0.07 | heisenbug | judge | heisenbug | — |
| Flow Free | 0 | 0 | 1 | 0.05 | leak | judge | leak | — |
| Fragger | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| Platypus | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| Lemmings | 0 | 0 | 1 | 0.05 | leak | judge | leak | — |
| Space Impact | 0 | 0 | 1 | 0.05 | leak | judge | leak | — |
| Call of Duty | 0 | 0 | 1 | 0.05 | npe | judge | npe | — |
| Prey | 0 | 0 | 1 | 0.05 | race | judge | race | — |
| Baba Is You | 0 | 0 | 1 | 0.05 | leak | judge | leak | — |
| Dead Effect | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| Diep.io | 0 | 0 | 1 | 0.05 | race | judge | race | — |
| Fire Emblem Heroes | 0 | 0 | 1 | 0.05 | leak | judge | leak | — |
| Ingress | 0 | 0 | 1 | 0.05 | leak | judge | leak | — |
| The Idolmaster Million Live! | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| Among Us | 0 | 0 | 1 | 0.05 | off-by-one | judge | off-by-one | — |
| Honor of Kings | 0 | 0 | 1 | 0.05 | leak | judge | leak | — |
| Flappy Bird | 0 | 0 | 1 | 0.05 | off-by-one | judge | off-by-one | — |
| Turf | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| Eternal | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| Sheltered | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| Cocoon | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| 3D Brick Breaker Revolution ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Age of Empires: Castle Siege ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Akane the Kunoichi ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Alien Hive ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Amazing Alex ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Amazing Princess Sarah ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Angry Birds Epic ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Angry Birds Go! ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Angry Birds Rio ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Angry Birds Seasons ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Angry Birds Space ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Angry Birds Star Wars ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Angry Birds Star Wars II ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Angry Birds Stella ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Angry Birds Transformers ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Ascend: Hand of Kul ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Asphalt 5 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Asphalt 7: Heat ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Asphalt 8: Airborne ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Asphalt Overdrive ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Asphalt Xtreme ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Assassin's Creed: Altaïr's Chronicles ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Babel Rising ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Bad Piggies ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Badland ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Battleloot Adventure ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bee Leader ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bejeweled ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Bejeweled 3 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Boulder Dash-XL ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Brain Exercise with Dr. Kawashima ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Brave Frontier ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Brick Breaker ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Brothers: A Tale of Two Sons ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Cabals: Magic & Battle Cards ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CarneyVale: Showtime ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Castlevania Puzzle: Encore of the Night ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Chameleon Run ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Chicken Invaders ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Civilization Revolution ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Coin Master ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Contre Jour ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Cooking Fever ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Crimsonland ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Cro-Mag Rally ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Crossy Road ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Cut the Rope ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Dark Lands ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Darklings ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dead Trigger 2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Doodle God ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Doodle Jump ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Dragon Mania Legends ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Droplitz ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DuckTales: Remastered ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Dungeon Hunter 5 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Earthworm Jim ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Enigmo ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Expeditions: Conquistador ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Fairway Solitaire ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Family Guy: The Quest for Stuff ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Farm Frenzy ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Farmville 2: Country Escape ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Fast & Furious 6 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Feed Me Oil ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Final Fantasy III ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Fishdom ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Five Nights at Freddy's ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Frogger ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Frozen Bubble ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Fruit Ninja ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Full House Poker ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GT Racing 2: The Real Car Experience ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Galaga Legions DX ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Galaxy Trucker ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Game Dev Story ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Gangstar ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| GeoDefense ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GeoDefense Swarm ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Geometry Dash ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Gerbil Physics ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Godville ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Gradius II ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Grand Theft Auto: San Andreas ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Gravity Guy ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Halo: Spartan Assault ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Halo: Spartan Strike ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Hill Climb Racing ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Hitman Go ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Hugo Troll Race ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| I Love Katamari ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| I Maed a Gam3 w1th Z0mb1es 1n It!!!1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ilomilo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Imperia Online ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Infinite Flight ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Jack Lumber ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Jetpack Joyride ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Kaptain Brawe: A Brawe New World ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kinectimals ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| King of Dragon Pass ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| King's Bounty: Legions ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Land Air Sea Warfare ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Lara Croft Go ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Lara Croft: Relic Run ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Lego Legacy: Heroes Unboxed ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Leo's Fortune ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Looney Tunes Dash ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Lost Echo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ludo King ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Majesty: The Fantasy Kingdom Sim ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mass Effect Infiltrator ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Mega Dead Pixel ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mega Run ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Minesweeper ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Solitaire ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Microsoft Ultimate Word Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mirror's Edge ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Modern Combat 5: Blackout ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Modern Combat 4: Zero Hour ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Monument Valley ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Ms. Splosion Man ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| My Little Pony: Magic Princess ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| My Talking Tom ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| N.O.V.A. 3 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| NBA Jam ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Need for Speed: Hot Pursuit ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Need for Speed: Undercover ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Nemo's Reef ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Node.Hack ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Order & Chaos 2: Redemption ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Order & Chaos Online ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Pac-Man ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Pac-Man Championship Edition DX ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Piano Tiles ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Pixel Gun 3D ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Plague Inc. ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Plants vs. Zombies ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Pocket God ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Pocket Tanks ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Pro Evolution Soccer 2012 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Puzzle Quest 2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Real Racing 2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Reaper: Tale of a Pale Swordsman ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Rocket Riot ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Rune Legend ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Rush Royale ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Ruzzle ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Siberian Strike ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sid Meier's Pirates! ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Six-Guns ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Skulls of the Shogun ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Slotomania ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Smash Champs ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Snake Rewind ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Snap Attack ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sniper Fury ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Sonic Dash ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Sonic the Hedgehog 4: Episode I ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Sonic the Hedgehog 4: Episode II ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Spectral Souls: Resurrection of the Ethereal Empires ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Spider-Man Unlimited ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Spider-Man: Toxic City ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Spy Mouse ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Star Wars Commander ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Star Wars: Tiny Death Star ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Subway Surfers ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| Survivalcraft ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Swing Copters ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Techno Kitten Adventure ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Temple Run ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| Temple Run 2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Terraria ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Tetris Blitz ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| The Amazing Spider-Man ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| The Clockwork Man ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| The Last Door ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| The Lords of Midnight ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| The Moron Test ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| The Oregon Trail ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| The Sims FreePlay ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| The Sims Medieval ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| The Witcher Battle Arena ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tiki Towers ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Time Viking!!!!!AndSpaceRaptor ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tiny Troopers ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Toki Tori ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Tom Clancy's Splinter Cell: Conviction ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Toy Defense ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Toy Soldiers: Cold War ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Trivia Crack ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| TurnOn ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Unkilled ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Warspear Online ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Where's My Perry? ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Where's My Water? ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Word Brain ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Wordfeud ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Words with Friends ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| World Cricket Championship ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Zaz ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Zuma's Revenge! ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Zynga Poker ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Age of Empires II ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Aquastax ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Asphalt 3: Street Rules ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Asphalt 4: Elite Racing ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Asphalt 6: Adrenaline ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Asphalt: Urban GT ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Asphalt: Urban GT 2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Avatar: The Game ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Barbarian: The Ultimate Warrior ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bejeweled Twist ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Biniax ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bionic Commando Rearmed ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bionicle Heroes ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Block Breaker Deluxe ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Bomb Jack ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Bookworm ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| BotFighters ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Brothers in Arms: Art of War ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Burning Tires 3D ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cake Mania ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| California Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Castle of Magic ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Castlevania: Order of Shadows ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Championship Manager 2010 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Chuck Norris: Bring On the Pain ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Chuzzle ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Colin McRae Rally 2005 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Colin McRae: Dirt ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Command & Conquer 3: Tiberium Wars ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Crazy Penguin Catapult ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Critter Crunch ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cubis 2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Diamond Rush ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Diner Dash: Flo on the Go ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Donald Trump's Real Estate Tycoon ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Doom II RPG ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Doom RPG ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Driver: L.A. Undercover ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Driver: San Francisco ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Ducati Extreme ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Empire Earth ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| FIFA 06 ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| FIFA 07 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| FIFA 08 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| FIFA 09 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| FIFA 10 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| FIFA 11 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| FIFA 12 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| FIFA 13 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Fast Five ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Feeding Frenzy ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Ferrari GT 3: World Track ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Final Fight ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Galaxy on Fire 2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Gangstar: Miami Vindication ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Gish ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| God of War: Betrayal ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Goody ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Guitar Hero Mobile ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Guitar Rock Tour ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Guitar Rock Tour 2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Happy Feet ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Hero of Sparta ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Honeycomb Beat ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Hugo: Black Diamond Fever ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Hugo: The Evil Mirror ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IHRA Drag Racing ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Jawbreaker ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Jet Set Radio ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Juiced: Eliminator ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Lego Batman: The Videogame ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Lego Star Wars II: The Original Trilogy ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Lemony Snicket's A Series of Unfortunate Events ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Luxor ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Magnetic Joe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Marble Madness ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Metal Gear Acid ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Metal Gear Acid 2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Miami Nights: Singles in the City ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Monty Python's Cow Tossing ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ms. Pac-Man ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Need for Speed: Shift ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| New York Nights 2: Friends For Life ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Night at the Museum: Battle of the Smithsonian ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Pac-Man Championship Edition ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Pac-Man Plus ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Paris Nights ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Peggle ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Postal Babes ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Prince of Persia ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Prism: Light the Way ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Q*bert ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Race Driver: Grid ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ratchet & Clank: Going Mobile ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ridge Racer ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Ridge Racer Drift ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SWAT Elite Troops ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Saints Row 2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Samurai Romanesque ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Shrek Forever After ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SimCity ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Snood 2: On Vacation ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sonic & Sega All-Stars Racing ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Sonic Advance ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Sonic Jump ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Sonic Runners Adventure ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Splatterhouse ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Star Wars: The Force Unleashed ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Street Fighter Alpha ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Street Fighter II ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Super Bomberman ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Texas Hold'em King ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| The Elder Scrolls Travels ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| The Legend of Spyro: The Eternal Night ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tomb Raider: Anniversary ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Tony Hawk's Underground ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Top Trumps: Doctor Who ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Topolon ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ultimate Mortal Kombat 3 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Wallace & Gromit: The Curse of the Were-Rabbit ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Wolfenstein RPG ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Worms Golf ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Zuma ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Age of Empires III ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Ashen ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bejeweled 2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Boom Blox ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Brain Challenge ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Crash Bandicoot Nitro Kart 3D ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Crash Nitro Kart ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Creebies ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dance Fabulous ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dirk Dagger and the Fallen Idol ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FIFA Football 2004 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| FIFA Football 2005 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Ferrari GT: Evolution ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Flashback ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| GLtron ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Glimmerati ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| High Seize ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Karnaaj Rally ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Marcel Desailly Pro Soccer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Metal Gear Solid Mobile ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Midnight Pool ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Mile High Pinball ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Monopoly Here and Now ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| MotoGP: Ultimate Racing Technology ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| NCAA Football 2004 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Operation Shadow ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Pandemonium! ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Pathway to Glory ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Pathway to Glory: Ikusa Islands ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Petz ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Pocket Kingdom: Own the World ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Qwak ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Rayman 3: Hoodlum Havoc ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Red Faction ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Requiem of Hell ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Resident Evil: Degeneration ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Rifts: Promise of Power ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SSX Out of Bounds ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sega Rally Championship ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Spider-Man 2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Spore Origins ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Star Wars: Episode III – Revenge of the Sith ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Stormlord ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| System Rush ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| The Adventures of Tintin: The Secret of the Unicorn ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| The Elder Scrolls Travels: Shadowkey ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| The King of Fighters EX2: Howling Blood ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| The Settlers IV ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| The Sims Bustin' Out ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Tiger Woods PGA Tour 2004 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tom Clancy's Splinter Cell ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Tom Clancy's Splinter Cell: Chaos Theory ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Tomb Raider ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Tomb Raider: Underworld ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Tony Hawk's Pro Skater ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Transformers: Dark of the Moon ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| V-Rally ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Virtua Tennis ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| WWE Aftershock ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Warhammer 40,000: Glory in Death ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| World Series of Poker: Pro Challenge ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Worms World Party ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| X-Men Legends ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| X-Men Legends II: Rise of Apocalypse ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Xanadu Next ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Snake II ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Snakes Subsonic ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Driver 3 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Tiger Woods PGA Tour 2005 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| UEFA Euro 2004 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 1000 Heroz ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Angry Birds 2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Angry Birds Action! ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Angry Birds Blast ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Angry Birds Evolution ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Angry Birds Fight! ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Angry Birds Friends ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Angry Birds Island ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Angry Birds Journey ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Angry Birds Pop! ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Angry Birds Reloaded ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ant Raid ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Antimatter Dimensions ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Azkend ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Azkend 2: The World Beneath ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Badland 2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Battle Bay ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Best Fiends ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Boom Beach ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Brawl Stars ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Clash Royale ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Clash of Clans ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| Crayon Physics Deluxe ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Critical Ops ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| de Blob ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Death Rally ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Distraint ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DrawRace ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DrawRace 2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Everdale ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Furmins ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Habbo ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Hay Day ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Hungribles ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IAssociate ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Jolly Jam ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Juice Cubes ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Jydge ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Knights of Pen & Paper 2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Legend of Grimrock ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Love Rocks Starring Shakira ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Max Payne ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Merge Mansion ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Minigore ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Monster Trucks Nitro ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Need for Speed: Carbon ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Neon Chrome ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Nibblers ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Nutty Fluffies Rollercoaster ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Oceanhorn 2: Knights of the Lost Realm ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Oceanhorn: Monster of Uncharted Seas ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Pako 2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Pako Caravan ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Plunder Pirates ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Rimelands: Hammer of Thor ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Shadow Cities ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sky Punks ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sonic Rumble ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Soosiz ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| South Park 10: The Game ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| South Park: Phone Destroyer ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Squad Busters ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Swordigo ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| The Croods ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| The Walking Dead: No Man's Land ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Tiny Thief ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tower Bloxx ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Trials Frontier ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Turbo Dismount ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Word Monsters ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Zen Bound ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bejeweled Blitz ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Bejeweled Stars ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Big Buck Hunter ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Deus Ex Go ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Deus Ex: The Fall ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| F1 2009 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| F1 2011 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Medieval II: Total War ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| One Piece Bounty Rush ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| One Piece Treasure Cruise ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Rome: Total War ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Rome: Total War: Alexander ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Rome: Total War: Barbarian Invasion ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| The Sims 2: Castaway ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| The Sims Mobile ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Total War Battles: Shogun ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| WWE 2K ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| WWE Immortals ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| WWE SuperCard ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| AFK Journey ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Ace Racer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Action Taimanin ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AdVenture Capitalist ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Aglet ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Aion 2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Airport City ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Alchemy Stars ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Animal Crossing: Pocket Camp ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Another Eden ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Apex Legends Mobile ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Asphalt Legends ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Azur Lane ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| BanG Dream! Girls Band Party! ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Batman: Arkham Origins ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Beecarbonize ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bingo Blitz ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Bit City ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bleach: Brave Souls ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Blendoku ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Blitz Brigade ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Blue Archive ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Blue Protocol: Star Resonance ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Boyfriend Maker | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| Bravely Default: Brilliant Lights ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Brawlhalla ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Britney Spears: American Dream ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Brothers in Arms 2: Global Front ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bungo and Alchemist ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CSR Classics ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CSR Racing ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Call of Duty: Mobile ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Call of Duty: Warzone Mobile ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| CardMon Hero ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Catalyst Black ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Chess with Friends ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Choices: Stories You Play ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Clay Jam ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Clicker Heroes ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Command & Conquer: Rivals ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Cookie Run ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Cookie Run: Kingdom ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Covet Fashion ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Crazy Taxi: City Rush ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Crush Crush ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cyber Hunter ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cytus ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| D4DJ ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dan the Man ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Danganronpa: Unlimited Battle ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Deemo ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Delta Force ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Destiny: Rising ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Disgaea RPG ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Disney Speedstorm ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Dissidia Duellum Final Fantasy ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dissidia Final Fantasy Opera Omnia ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dota Underlords ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Dragalia Lost ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Dragon City ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Dragon Coins ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dragon Quest Champions ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dragon Quest Walk ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Duet Night Abyss ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dungeon Defenders ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Dungeon Keeper ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Eggy Party ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Emperors SaGa ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Empires & Allies ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Fallout Shelter ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| FarmVille ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Final Fantasy Agito ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Final Fantasy All the Bravest ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Final Fantasy Awakening ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Final Fantasy Grandmasters ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Final Fantasy Record Keeper ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Final Fantasy VII: Ever Crisis ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Final Fantasy XV: A New Empire ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Fire Emblem Shadows ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Fortnite ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| Futurama: Worlds of Tomorrow ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Gakuen Idolmaster ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Game of Thrones: Kingsroad ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Game of War: Fire Age ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Gangstar Vegas ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Genshin Impact ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Girls' Frontline ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Girls' Frontline 2: Exilium ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Girls' Frontline: Neural Cloud ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Goddess of Victory: Nikke ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Godus ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Goose Goose Duck ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Growtopia ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Guardian Cross ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Gwent: The Witcher Card Game ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Harry Potter: Hogwarts Mystery ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Harry Potter: Wizards Unite ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Hatsune Miku: Colorful Stage! ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Hearthstone ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Heroes of Dragon Age ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Highrise ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Hit It Rich! ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Honkai Impact 3rd ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Honkai: Star Rail ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Hortensia Saga ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Hugo Retro Mania ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Indestructible ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Infinity Nikki ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Iron Man 3: The Official Game ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Jelly Splash ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| JoJo's Bizarre Adventure: Diamond Records ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| JoJo's Pitter Patter Pop! ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Jurassic Park Builder ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Kantai Collection ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Kards ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Katamari Amore ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kemono Friends ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kim Kardashian: Hollywood ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| King Arthur: Legends Rise ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| King of Crabs ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| King's Raid ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kingdom Conquest ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kingdom Conquest II ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kingdom Rush ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Kingdoms of Camelot ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Knighthood ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Last Period ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| League of Legends: Wild Rift ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Leap Day ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Legends of Runeterra ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Lego Tower ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Let's Hunt Monsters ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Letterpress ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Little Tail Story ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Lost in Harmony ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Love Live! Hasunosora Girls' High School Idol Club ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Love Live! School Idol Festival ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Love and Deepspace ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Madden NFL Mobile ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Magic Duels ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Magic: The Gathering Arena ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Mahjong Soul ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| MapleStory ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Mario Kart Tour ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Marvel Avengers Academy ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Marvel Snap ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Mekorama ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Merc Storia ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Middle Manager of Justice ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Million Arthur ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Minecraft Earth ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Minions Paradise ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mobile Legends: Bang Bang ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Mobile Strike ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Monolisk ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Monster Hunter Now ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Monster Strike ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Munzee ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Neko Atsume ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Neverness to Everness ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ni no Kuni: Cross Worlds ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Nier Reincarnation ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Octopath Traveler: Champions of the Continent ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Once Human ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Overkill 2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PUBG Mobile ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| Paradise Island ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Parallel Kingdom ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Path to Nowhere ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Pearl's Peril ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Persona 5: The Phantom X ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| PewDiePie's Tuber Simulator ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Phoenix 2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Pikmin Bloom ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| PinOut ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Plants vs. Zombies 2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Pocket Mortys ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Pokémon Café ReMix ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Pokémon Duel ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Pokémon Friends ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Pokémon Masters EX ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Pokémon Quest ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Pokémon Shuffle ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Pokémon Trading Card Game Pocket ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Pokémon Unite ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Pokémon: Magikarp Jump ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Princess Connect! Re:Dive ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Prodigy Math Game ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Punishing: Gray Raven ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Quiz RPG: The World of Mystic Wiz ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Raid: Shadow Legends | 0 | 0 | 0 | 0.00 | womm | pin | npe | — |
| Raven 2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Real Racing 3 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Rec Room ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Rocket League Sideswipe ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| RollerCoaster Tycoon 4 Mobile ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Rules of Survival ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Sega Heroes ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Seven Knights ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Shachibato! President, It's Time for Battle! ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Shadow Era ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Shadow Fight 2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Shadowverse ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Shining Nikki ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sky: Children of the Light ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Smash Hit ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| SolForge ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sonic Boom Dash ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Sonic Forces: Speed Battle ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Sonic Runners ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Star Ocean: Anamnesis ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Stella Sora ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Stronghold Kingdoms ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Super Mario Run ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Sword Art Online: Integral Factor ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tales of Phantasia ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Teamfight Tactics ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Tears of Themis ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Terminator Genisys: Future War ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| The Battle Cats ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| The Blockheads ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| The Drowning ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| The Elder Scrolls: Blades ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| The Elder Scrolls: Legends ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| The Girl in Twilight ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| The Idolmaster Cinderella Girls ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| The Idolmaster Cinderella Girls: Starlight Stage ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| The Idolmaster SideM ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| The Simpsons: Tapped Out ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| The Walking Dead: Survivors ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| The Witcher: Monster Slayer ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| The X-Files: Deep State ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tokyo 7th Sisters ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tokyo Afterschool Summoners ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tomb Raider Reloaded ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Top Eleven Football Manager ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Touhou LostWord ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Touken Ranbu ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Tower of Fantasy ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Township ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Trickcal: Chibi Go ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Triple Town ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Ultima Forever: Quest for the Avatar ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Uncharted: Fortune Hunter ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Usagi Shima ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| VRChat ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| VS. Racing 2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Vainglory ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Viridi ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| War Commander: Rogue Assault ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| War Thunder Mobile ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| War of the Visions: Final Fantasy Brave Exvius ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Warframe ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Warhammer Quest ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Where Winds Meet ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| White Cat Project ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Word Streak with Friends ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| World of Tanks Blitz ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| World of Warships Blitz ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Wuthering Waves ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Yu-Gi-Oh! Duel Links ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Yu-Gi-Oh! Master Duel ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Zenless Zone Zero ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Zenonia 3 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Zombie Cafe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 2006 FIFA World Cup ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| 2010 FIFA World Cup South Africa ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| GeoGuessr ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Magic Chess: Go Go ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NBA 2K ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| New State Mobile ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ScarFall - The Royale Combat ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ark: Survival Evolved ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Dadish ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dead by Daylight Mobile ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Metal Slug 3 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Need for Speed: Underground ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Old School RuneScape ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Prince of Persia: The Sands of Time ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Pure Chess ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Skullgirls ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Stickman Soccer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Club Penguin ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Cozy Grove ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Dream Daddy: A Dad Dating Simulator ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Hello Kitty Island Adventure ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Stardew Valley ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| The Elder Scrolls IV: Oblivion ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Youtubers Life ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Age of Zombies ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Alien: Isolation ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Another World ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Ao Oni ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Baldi's Basics in Education and Learning ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Bendy and the Ink Machine ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Cataclysm: Dark Days Ahead ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Don't Starve ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Endling: Extinction is Forever ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Fall Guys ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| FAU-G ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Final Fantasy VII: The First Soldier ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Five Nights at Freddy's 2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Five Nights at Freddy's 3 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Five Nights at Freddy's 4 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Five Nights at Freddy's: Help Wanted ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Five Nights at Freddy's: Sister Location ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Free Fire ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Friday the 13th: Killer Puzzle ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Frostpunk: Beyond the Ice ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Hole.io ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Identity V ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Indus Battle Royale ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Into the Dead ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| LifeAfter ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Metal Gear ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Minecraft: Story Mode ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| NEO Scavenger ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Naraka: Bladepoint Mobile ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| One Hour One Life ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Organ Trail ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Radiation Island ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Resident Evil 2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Resident Evil 4 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Return to Mysterious Island ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Snaky Cat ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Subnautica ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Subnautica: Below Zero ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| This War of Mine ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Trap Adventure 2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Undawn ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| White Day: A Labyrinth Named School ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Zombie Highway ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ZombsRoyale.io ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| BTS World ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Balatro ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Call of Duty 4: Modern Warfare ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cannon Fodder ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Death Stranding ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Golden Axe ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Grand Theft Auto III ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Grand Theft Auto: Vice City ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Hades ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Hitman: World of Assassination ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Lego Builder's Journey ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Life Is Strange ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Mega Man ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Out Run ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Rainbow Islands ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Resident Evil Village ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Return to Monkey Island ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Sensible Soccer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sonic the Hedgehog ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Sonic the Hedgehog 2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Star Wars: Knights of the Old Republic ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| The Lord of the Rings: The Two Towers ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| The Secret of Monkey Island ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Vampire Survivors ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Roblox ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Pou ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| 8 Ball Pool ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| My Talking Angela ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Zombie Tsunami ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Sniper 3D ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Worms Zone.io ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| My Talking Tom 2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Minion Rush ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Magic Tiles 3 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Talking Tom Gold Run ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Dr. Driving ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tiles Hop: EDM Rush ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Traffic Rider ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Candy Crush Soda Saga ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| My Talking Tom Friends ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Hitman Sniper ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Stickman Legends ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Shadow of Death: Dark Knight ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Evertale ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Shadow Knight: Ninja Fighting ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Live or Die: Survival ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| True Skate ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| League of Stickman ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RFS - Real Flight Simulator ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bloons TD 6 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Empire Warrior: Tower Defense ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Zombie Age 3 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mini World ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Dragon Ball Z: Dokkan Battle ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Helix Jump ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Gardenscapes ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Homescapes ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Knives Out ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| QQ Speed Mobile ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Rise Up ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| War Robots ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Ice Age Village ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tiao Yi Tiao ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Drag Racing ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Junior Three Kingdoms ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Love Nikki-Dress Up Queen ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Disney Tsum Tsum ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Puzzle & Dragons ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Marvel: Avengers Alliance ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Fate/Grand Order ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Gods of Boom ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LINE Rangers ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Gekido Advance: Kintaro's Revenge ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Furry Legends ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| F1 Race Stars ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Virtua Cop ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Xyanide ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Army Attack ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dysmantle ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Fester Mudd: Curse of the Gold ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Pixel Piracy ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tesla vs Lovecraft ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Wreckfest ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Zombie Lane ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Empire: Total War ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| F1 2016 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Icewind Dale ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Black Desert Mobile ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Ragnarok M: Eternal Love ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Shenmue City ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Vikings: War of Clans ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| CrossFire ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Auto Chess ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Exiles of Embermark ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tom Clancy's Rainbow Six: Vegas ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Alien Breed ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Street Fighter X Tekken ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| The Lord of the Rings: The Return of the King ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Crossout Mobile ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Desperate Housewives: The Game ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Island Saver ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Lady Popular ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Maguss ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Omega Strikers ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Pokémon TCG Online ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Pretty Pet Salon ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Rise of Mana ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Disney Dreamlight Valley ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Garou: Mark of the Wolves ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Risk of Rain ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Out There ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Survival Island 3 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| The Survivalists ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Quake ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Final Fantasy XIV Mobile ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| The Godfather ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cattails ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Metal Gear 2: Solid Snake ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Resident Evil 3 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Cult of the Lamb ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Death's Door ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Manic Miner ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): Akinator (counts said race, now npe), Minecraft (counts said heisenbug, now off-by-one), Prune (counts said npe, now heisenbug), The Sims 3 (counts said race, now npe), Threes (counts said off-by-one, now leak), Cars (counts said npe, now race), One (counts said off-by-one, now heisenbug), Retry (counts said leak, now heisenbug), Surviv.io (counts said npe, now race)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## mobile-game
_Name a game that was released for phones (feature phone, iOS or Android), including ports_

Works on my machine:
- [ ] Space Impact
- [ ] Snake II
- [ ] Bounce
- [ ] Doodle Jump
- [ ] Raid: Shadow Legends
- [ ] Ingress
- [ ] Neko Atsume
- [ ] Vainglory
- [ ] Flappy Bird
- [ ] Pou
- [ ] Geometry Dash
- [ ] Agar.io
- [ ] other: 

Bit Flip:
- [ ] BotFighters
- [ ] Monty Python's Cow Tossing
- [ ] Tower Bloxx
- [ ] Samurai Romanesque
- [ ] Snakes Subsonic
- [ ] Munzee
- [ ] Boyfriend Maker
- [ ] Britney Spears: American Dream
- [ ] King of Crabs
- [ ] Tiao Yi Tiao
- [ ] Metal Gear
- [ ] The Elder Scrolls IV: Oblivion
- [ ] The Lords of Midnight
- [ ] Metal Gear 2: Solid Snake
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 45 |
| harvest | done | 0 |
| filter | done | 147 |
| compare | done | 0 |
| escalate | done | 58 |
| merge | done | 45 |
| aliases | done | 155 |
| recall | failed | 101 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## Precision sample

19/20 sampled answers are members (95%); 17/20 also have an acceptable tier. Not members: Final Fantasy XIV Mobile (Evidence only quotes FFXIV (PC/console); the Tencent/Lightspeed mobile version is not clearly released and no source shows it. Unsure it exists as a public release.).

## Pipeline report

Generated 2026-12-25 11:58 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/mobile-game.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- 11 aliases claimed by two candidates were kept on one only: FIFA 07 (of FIFA 06, kept by FIFA 07); FIFA 08 (of FIFA 06, kept by FIFA 08); FIFA 09 (of FIFA 06, kept by FIFA 09); FIFA 10 (of FIFA 06, kept by FIFA 10); FIFA 11 (of FIFA 06, kept by FIFA 11); FIFA 12 (of FIFA 06, kept by FIFA 12); FIFA 13 (of FIFA 06, kept by FIFA 13); FIFA Football 2004 (of FIFA 06, kept by FIFA Football 2004)
- Bit Flip / Works on my machine are PRELIMINARY (Boyfriend Maker; Raid: Shadow Legends): the owner confirms or swaps them (reasons and contenders in the report)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 1098, pass B kept 1118 of 3759 harvested lines |
| obvious coverage | PASS | 30/30 obvious answers accepted; skipped: Temple Run (its names match 2 different answers) |
| head recall | PASS | head 53/66 well-known probe answers playable (80%, bar 80% for claude-sonnet-5-5); all depths 86/122 (70%); 36 Inbox-only, 0 added to the Inbox; misses: Rapid Roll, Snake Xenzia, Pairs, Bantumi, Link5, Snake III, Gravity Defied, Ancient Empires, Great Big War Game, Bubble Bash, Tiny Wings, Infinity Blade ... (design/recall/mobile-game-probe.md) |
| link coverage | PASS | 706/1003 answers have an article (706 found now) (70%); score.py looks up the rest itself |
| precision | PASS | 19/20 sampled answers are members (95%), 17/20 with acceptable tier |
| answer count | PASS | 1003 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | no existing category shares 10% of its answers |
| picks (owner) | PASS | 1 Bit Flip, 1 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |
| source kinds the card promises | PASS | every promised kind has a source, or the card promises none |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 12 | 12 |
| Works on my machine | 1 | 0 |
| Null pointer exception | 53 | 53 |
| Memory leak | 126 | 126 |
| Race condition | 374 | 374 |
| Heisenbug | 436 | 436 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 36.

Source gaps (report only, adopting a source is the owner's call): 36 listed answers the bank lacks; 15 proposed sources exist (design/source-audit/mobile-game.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: Boyfriend Maker**: cautionary: Apple pulled this dating sim, rated for ages 4 and up, from the App Store in 2012 after its chatbot boyfriend sent players sexual and otherwise disturbing replies.
- **Works on my machine: Raid: Shadow Legends** (joke): Players type it with a grin because its relentless YouTuber sponsorships are a meme, so the game can ask how much they were paid to say it.

Contenders:

- Bit Flip: BotFighters: first: Launched in Sweden by It's Alive in 2001, it is widely cited as the first commercial location-based mobile game, with players shooting each other's robots by text message based on their phones' real-world positions.
- Bit Flip: Samurai Romanesque: first: Released in Japan for i-mode phones in the early 2000s, it was one of the earliest massively multiplayer games for mobile phones and fed real weather data into its game world.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## mobile-game
_Name a game that was released for phones (feature phone, iOS or Android), including ports_

Works on my machine:
- [ ] Space Impact
- [ ] Snake II
- [ ] Bounce
- [ ] Doodle Jump
- [ ] Raid: Shadow Legends
- [ ] Ingress
- [ ] Neko Atsume
- [ ] Vainglory
- [ ] Flappy Bird
- [ ] Pou
- [ ] Geometry Dash
- [ ] Agar.io
- [ ] other: 

Bit Flip:
- [ ] BotFighters
- [ ] Monty Python's Cow Tossing
- [ ] Tower Bloxx
- [ ] Samurai Romanesque
- [ ] Snakes Subsonic
- [ ] Munzee
- [ ] Boyfriend Maker
- [ ] Britney Spears: American Dream
- [ ] King of Crabs
- [ ] Tiao Yi Tiao
- [ ] Metal Gear
- [ ] The Elder Scrolls IV: Oblivion
- [ ] The Lords of Midnight
- [ ] Metal Gear 2: Solid Snake
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 45 |
| harvest | done | 0 |
| filter | done | 147 |
| compare | done | 0 |
| escalate | done | 58 |
| merge | done | 45 |
| aliases | done | 155 |
| recall | done | 6 |
| links | done | 1 |
| precision | done | 10 |
| search | done | 4 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-25 13:20 UTC (Sonnet; its 1 unsure to Opus, which answered 1; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (38): Rapid Roll, Snake Xenzia, Pairs II, Bantumi, Link5, Snake III, Gravity Defied, Ancient Empires, Great Big War Game, Bubble Bash, Tiny Wings, Infinity Blade, Alto's Adventure, Draw Something, Canabalt, Super Hexagon, Ridiculous Fishing, Superbrothers: Sword & Sworcery EP, Device 6, Zombies, Run!, Space Invaders Infinity Gene, Rise of Kingdoms, Royal Match, Diablo Immortal, Arknights, Umamusume: Pretty Derby, Summoners War, Lords Mobile, Chrono Trigger, Slay the Spire, Papers, Please, Limbo, Civilization VI, Assassin's Creed Mirage, Warcraft Rumble, Dr. Mario World, Doom, Chess.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/mobile-game.md: 0.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
