# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: meme, internet, viral.

## internet-meme

211 candidates; 194 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| 6-7 ⚠ counts said npe | 0 | 4 | 14 | 0.80 | heisenbug | judge (override) | heisenbug | — |
| Ohio | 0 | 4 | 1 | 0.65 | race | judge | race | — |
| On the Internet, nobody knows you're a dog | 0 | 4 | 1 | 0.65 | leak | judge | leak | — |
| Gangnam Style | 0 | 2 | 1 | 0.53 | race | judge | race | — |
| The Backrooms | 0 | 1 | 1 | 0.42 | leak | judge | leak | — |
| Dab | 0 | 1 | 1 | 0.42 | npe | judge | npe | — |
| Doge | 0 | 0 | 2 | 0.40 | off-by-one | judge | off-by-one | — |
| It's dangerous to go alone! | 0 | 0 | 8 | 0.40 | leak | judge | leak | — |
| Lolcat | 0 | 2 | 0 | 0.27 | npe | judge | npe | — |
| Grass Mud Horse | 0 | 2 | 0 | 0.27 | race | judge | race | — |
| Rickroll | 0 | 0 | 1 | 0.25 | off-by-one | judge | off-by-one | — |
| Mannequin Challenge | 0 | 0 | 1 | 0.25 | leak | judge | leak | — |
| Twitch Plays Pokémon | 0 | 0 | 1 | 0.25 | leak | judge | leak | — |
| NPC | 0 | 1 | 0 | 0.17 | leak | judge | leak | — |
| Ice Bucket Challenge | 0 | 1 | 0 | 0.17 | race | judge | race | — |
| Intelligent falling | 0 | 1 | 0 | 0.17 | heisenbug | judge | heisenbug | — |
| Nyan Cat ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| Keyboard Cat ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Grumpy Cat ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| Success Kid ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Bad Luck Brian ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Scumbag Steve ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Overly Attached Girlfriend ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Disaster Girl ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Trollface ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Pepe the Frog ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Wojak ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Doomer ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Slender Man ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Jeff the Killer ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Herobrine ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Leeroy Jenkins ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Planking ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Bottle flipping ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Cinnamon challenge ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Charlie Bit My Finger ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Chocolate Rain ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Chuck Testa ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Dat Boi ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Dancing Hot Dog ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Dramatic Chipmunk ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Bongo Cat ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Popcat ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Longcat ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Cheems ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Chill Guy ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Woman yelling at a cat ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Zoom Cat Lawyer ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Skibidi Toilet ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Three Wolf Moon ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| The Most Interesting Man in the World ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Pants on the Ground ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Nek minnit ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| It's Over 9000! ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| They're Taking the Hobbits to Isengard ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Press F to pay respects ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| The cake is a lie ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| All your base are belong to us ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Arrow in the knee ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Our princess is in another castle! ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| It runs Doom | 0 | 0 | 0 | 0.00 | womm | pin | leak | — |
| Nuclear Gandhi ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Roblox oof ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Let's Go Brandon ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Rule 34 ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| First World problem ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Rage comic ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Loab ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Joseph Ducreux ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Bongcloud Attack ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Zalgo text | 0 | 0 | 0 | 0.00 | bitflip | pin | race | — |
| Man's Not Hot ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Stoned Fox ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Russian warship, go fuck yourself ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Wide Putin Walking ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Charlie Charlie challenge ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Scary Maze Game ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| The Subservient Chicken ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Meme Man ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Crungus ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| No Nut November ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Polandball ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Neknominate ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Dubidubidu ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Star Wars Kid ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| PC Master Race ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Deus vult ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Horse ebooks ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Exploding whale ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Burger King foot lettuce ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Ligma joke ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| YouTube Poop ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Tourist guy ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Real Ultimate Power ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Van Darkholme ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Shopping cart theory ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Goncharov ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Julio Iglesias meme ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Boxxy ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| And they were roommates ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Uwu ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Graggle Simpson ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Distracted Boyfriend ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| Harlem Shake ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Surprised Pikachu ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| OK boomer ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| The dress ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Dumb Ways to Die ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Sanic ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Hampster Dance ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Badger Badger Badger ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| O RLY? ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Yanny or Laurel ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Florida Man ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Chuck Norris facts ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Ain't Nobody Got Time for That ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Bed Intruder Song ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Bowsette ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Bye, Felicia ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Damn Daniel ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Darth Plagueis ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| I don't know her ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Italian brainrot ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| PPAP ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| We Are Number One ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Storm Area 51 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Spooky, Scary Skeletons ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Tide Pod Challenge ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Dame Tu Cosita ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Flex Tape ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Dancing Banana ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Techno Viking ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Morbius Sweep ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Dog shaming ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Instagram egg ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Johnny Johnny Yes Papa ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| And I oop ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Smash or Pass ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Vibe check ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| I am Error ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| David After Dentist ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Diet Coke and Mentos ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Edgar's fall ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Hawk Tuah Girl ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Leave Britney Alone! ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Listenbourg ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Little Fatty ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| You are not immune to propaganda ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Get Out of My Car ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| The Undertaker vs. Mankind ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Where's that damn fourth Chaos Emerald? ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Here lies andy peperony and chease ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Engrish ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Cow level ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| DK Rap ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Bavovna ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ben Drowned ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Bisexual lighting ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Garfield Kart ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Senator Armstrong ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Omni-Man ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| DoggoLingo ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Mutant Giant Spider Dog ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| No horny ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Spiders Georg ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Photobombing ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Pirates versus Ninjas ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Pasaron cosas ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Liz Truss lettuce ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Truck-kun ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Prancercise ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Milk crate challenge ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| One Chip Challenge ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Horsemaning ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Bikini bridge ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Lion of Gripsholm Castle ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| The Hands Resist Him ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| This Man ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Montgomery Brawl ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Saint Javelin ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Ram Ranch ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Running through fields of wheat ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Faz o L ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Derpy Hooves ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Ate my balls ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Potato Jesus ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Domo ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Gummibär ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Preved ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| No zuo no die ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Dabloons ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 2 Girls 1 Cup ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Goatse.cx ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| DVD screensaver ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Soyjak ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Mason Ramsey ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Helicopter Shark ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| All Gas No Brakes ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Baby Yoda ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Throwback Thursday ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Don't Tase Me, Bro! ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Cursed images ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Chug Jug With You ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Live, Laugh, Love ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Wood Sitting on a Bed ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kung Fu Bear ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Oolong ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sandstorm ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Never Say No to Panda ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Looking for a Man in Finance ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Suntukan sa Ace Hardware ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): 6-7 (counts said npe, now heisenbug)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## internet-meme
_Name an internet meme_

Works on my machine:
- [ ] Trollface
- [ ] Charlie Bit My Finger
- [ ] Three Wolf Moon
- [ ] Leeroy Jenkins
- [ ] Chocolate Rain
- [ ] Wojak
- [ ] Rule 34
- [ ] Star Wars Kid
- [ ] Chuck Norris facts
- [ ] Dat Boi
- [ ] Darth Plagueis
- [ ] Sanic
- [ ] other: 

Bit Flip:
- [ ] Bongcloud Attack
- [ ] Burger King foot lettuce
- [ ] Zalgo text
- [ ] Intelligent falling
- [ ] Spiders Georg
- [ ] Pirates versus Ninjas
- [ ] Here lies andy peperony and chease
- [ ] Graggle Simpson
- [ ] Van Darkholme
- [ ] Julio Iglesias meme
- [ ] Listenbourg
- [ ] The Undertaker vs. Mankind
- [ ] Where's that damn fourth Chaos Emerald?
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 12 |
| harvest | done | 1 |
| filter | done | 76 |
| compare | done | 0 |
| escalate | done | 36 |
| merge | done | 40 |
| aliases | done | 65 |
| recall | failed | 144 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## Precision sample

20/20 sampled answers are members (100%); 20/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-12-06 01:17 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/internet-meme.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine are PRELIMINARY (Zalgo text; It runs Doom): the owner confirms or swaps them (reasons and contenders in the report)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 223, pass B kept 262 of 2546 harvested lines |
| obvious coverage | PASS | 35/35 obvious answers accepted |
| head recall | PASS | head 19/23 well-known probe answers playable (83%, bar 80% for claude-sonnet-5-5); all depths 51/80 (64%); 29 Inbox-only, 0 added to the Inbox; misses: Hide the Pain Harold, Change My Mind, Philosoraptor, Condescending Wonka, Salt Bae, Big Chungus, Ermahgerd, Cash me ousside, Hello fellow kids, Numa Numa, Trololo, Epic Sax Guy ... (design/recall/internet-meme-probe.md) |
| link coverage | PASS | 196/224 answers have an article (196 found now) (88%); score.py looks up the rest itself |
| precision | PASS | 20/20 sampled answers are members (100%), 20/20 with acceptable tier |
| answer count | PASS | 224 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | no existing category shares 10% of its answers |
| picks (owner) | PASS | 1 Bit Flip, 1 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 6 | 6 |
| Works on my machine | 1 | 0 |
| Null pointer exception | 32 | 32 |
| Memory leak | 54 | 54 |
| Race condition | 103 | 103 |
| Heisenbug | 27 | 27 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 29.

Source gaps (report only, adopting a source is the owner's call): 29 listed answers the bank lacks; 17 proposed sources exist (design/source-audit/internet-meme.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: Zalgo text**: other: Zalgo began as Shmorky's edited comics on Something Awful around 2004, and its stacked Unicode combining characters crown bobince's famous 2009 Stack Overflow answer against parsing HTML with regex.
- **Works on my machine: It runs Doom** (insider): 'Can it run Doom?' is the field's running in-joke, and typing it signals you know hackers have ported Doom to calculators, printers and pregnancy tests.

Contenders:

- Bit Flip: Nuclear Gandhi: oddity: The meme says an integer underflow bug made Gandhi nuke-happy in the original Civilization, but Sid Meier wrote in his 2020 memoir that the bug never existed.
- Works on my machine: Nuclear Gandhi: A Civilization lore deep cut about an integer-underflow bug, but many gamers type it sincerely, so it may fail the sincere-answer test.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## internet-meme
_Name an internet meme_

Works on my machine:
- [ ] Trollface
- [ ] Charlie Bit My Finger
- [ ] Three Wolf Moon
- [ ] Leeroy Jenkins
- [ ] Chocolate Rain
- [ ] Wojak
- [ ] Rule 34
- [ ] Star Wars Kid
- [ ] Chuck Norris facts
- [ ] Dat Boi
- [ ] Darth Plagueis
- [ ] Sanic
- [ ] other: 

Bit Flip:
- [ ] Bongcloud Attack
- [ ] Burger King foot lettuce
- [ ] Zalgo text
- [ ] Intelligent falling
- [ ] Spiders Georg
- [ ] Pirates versus Ninjas
- [ ] Here lies andy peperony and chease
- [ ] Graggle Simpson
- [ ] Van Darkholme
- [ ] Julio Iglesias meme
- [ ] Listenbourg
- [ ] The Undertaker vs. Mankind
- [ ] Where's that damn fourth Chaos Emerald?
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 12 |
| harvest | done | 1 |
| filter | done | 76 |
| compare | done | 0 |
| escalate | done | 36 |
| merge | done | 40 |
| aliases | done | 65 |
| recall | done | 9 |
| links | done | 0 |
| precision | done | 14 |
| search | done | 4 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 15:04 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (24): Hide the Pain Harold, Change My Mind, Philosoraptor, Condescending Wonka, Salt Bae, Big Chungus, Ermahgerd, Cash Me Outside, Hello Fellow Kids, Numa Numa, Trololo, Epic Sax Guy, Bobby Tables, Rewrite it in Rust, I'd just like to interject, Wat, Rust Evangelism Strike Force, Do a barrel roll, Press X to doubt, Fus Ro Dah, Hey Listen, Grimace Shake, Tung Tung Tung Sahur, Pedro Pedro Pedro.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/internet-meme.md: 0.
- Left for you in the Inbox: 5 (5 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-25 11:49 UTC (Sonnet; its 5 unsure to Opus, which answered 5; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (60): Lisp alien technology, There are only two hard things in computer science, MissingNo, Barbenheimer, Girl Dinner, Ackchyually, Ah shit, here we go again, Ancient Aliens Guy, Ballerina Cappuccina, Bee Movie script, Bombardiro Crocodilo, Cereal Guy, Derpina, El Risitas, Enhance!, Fanum tax, Forever Alone, GNU/Linux interjection, Git gud, Good Guy Greg, Gru's Plan, Hacker voice: I'm in, Have you tried turning it off and on again, How do I exit Vim, I like turtles, Insanity Wolf, Install Gentoo, Is This a Pigeon?, It's always DNS, It's not a bug, it's a feature, Kono Dio da, Left Exit 12 Off Ramp, Math Lady, Me Gusta, Mocking SpongeBob, Moo Deng, Navy Seal copypasta, Okay Guy, Ola k ase, Omae wa mou shindeiru, Panik Kalm Panik, Praise the Sun, Press X to Jason, Roll Safe, Socially Awkward Penguin, Stonks, Sudo make me a sandwich, There is no cloud, it's just someone else's computer, To be fair, you have to have a very high IQ, Two Buttons, Very demure, War. War never changes, Wololo, Would you kindly, Y U No, YOU DIED, Yaranaika, Year of the Linux desktop, You're the man now, dog, Zhdun.
- Folded into an existing answer as an alias (2): Hello IT, have you tried turning it off and on again? -> Have you tried turning it off and on again, I'd just like to interject for a moment -> GNU/Linux interjection.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/internet-meme.md: 0.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 13:15 UTC (Sonnet; its 0 unsure to Opus, which answered 0; precision check 2/2)

- Accepted into their suggested tiers as (auto), no source names them (2): Dancing Baby, Arrow to the Knee.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/internet-meme.md: 0.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
