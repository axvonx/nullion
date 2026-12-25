# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: emoji.

## emoji

934 candidates; 858 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| information | 0 | 12 | 60 | 0.80 | npe | counts | leak | — |
| detective | 0 | 43 | 42 | 0.80 | npe | counts | leak | — |
| label ⚠ counts said npe | 0 | 6 | 41 | 0.80 | race | judge (override) | race | — |
| balance scale | 0 | 5 | 30 | 0.74 | npe | counts | leak | — |
| mechanic ⚠ counts said npe | 0 | 5 | 20 | 0.69 | race | judge (override) | race | — |
| customs ⚠ counts said npe | 0 | 6 | 12 | 0.67 | race | judge (override) | race | — |
| construction | 0 | 4 | 21 | 0.66 | npe | counts | leak | — |
| keyboard | 0 | 6 | 5 | 0.59 | npe | judge | npe | — |
| robot | 0 | 3 | 9 | 0.53 | npe | judge | npe | — |
| grinning face with big eyes | 0 | 4 | 2 | 0.45 | npe | judge | npe | — |
| eyes | 0 | 5 | 1 | 0.44 | npe | judge | npe | — |
| eye | 0 | 5 | 1 | 0.44 | npe | judge | npe | — |
| judge | 0 | 2 | 4 | 0.40 | race | judge | race | — |
| key | 0 | 0 | 25 | 0.35 | leak | counts | npe | — |
| books | 0 | 2 | 2 | 0.34 | npe | judge | npe | — |
| anchor | 0 | 2 | 1 | 0.30 | npe | judge | npe | — |
| locked | 0 | 2 | 1 | 0.30 | npe | judge | npe | — |
| heart suit | 0 | 1 | 3 | 0.29 | leak | judge | leak | — |
| link ⚠ counts said race | 0 | 0 | 11 | 0.27 | npe | judge (override) | npe | — |
| brain | 0 | 1 | 2 | 0.26 | npe | judge | npe | — |
| bear | 0 | 1 | 2 | 0.26 | npe | judge | npe | — |
| mirror | 0 | 1 | 2 | 0.26 | leak | judge | leak | — |
| package | 0 | 1 | 2 | 0.26 | leak | judge | leak | — |
| bread | 0 | 2 | 0 | 0.23 | npe | judge | npe | — |
| cloud | 0 | 1 | 1 | 0.22 | npe | judge | npe | — |
| mobile phone | 0 | 1 | 1 | 0.22 | npe | judge | npe | — |
| llama | 0 | 0 | 6 | 0.21 | leak | judge | leak | — |
| divide | 0 | 0 | 4 | 0.17 | race | judge | race | — |
| face with tears of joy | 0 | 1 | 0 | 0.14 | off-by-one | judge | off-by-one | — |
| pile of poo | 0 | 1 | 0 | 0.14 | npe | judge | npe | — |
| fly | 0 | 1 | 0 | 0.14 | npe | judge | npe | — |
| partying face | 0 | 1 | 0 | 0.14 | npe | judge | npe | — |
| cancer | 0 | 1 | 0 | 0.14 | leak | judge | leak | — |
| bird | 0 | 1 | 0 | 0.14 | npe | judge | npe | — |
| birthday cake | 0 | 1 | 0 | 0.14 | npe | judge | npe | — |
| butterfly | 0 | 1 | 0 | 0.14 | npe | judge | npe | — |
| chains | 0 | 1 | 0 | 0.14 | leak | judge | leak | — |
| crying face | 0 | 1 | 0 | 0.14 | npe | judge | npe | — |
| crystal ball | 0 | 1 | 0 | 0.14 | leak | judge | leak | — |
| dog | 0 | 1 | 0 | 0.14 | npe | judge | npe | — |
| frog | 0 | 1 | 0 | 0.14 | npe | judge | npe | — |
| hatching chick | 0 | 1 | 0 | 0.14 | leak | judge | leak | — |
| hot beverage | 0 | 1 | 0 | 0.14 | leak | judge | leak | — |
| kangaroo | 0 | 1 | 0 | 0.14 | leak | judge | leak | — |
| mango | 0 | 1 | 0 | 0.14 | leak | judge | leak | — |
| penguin | 0 | 1 | 0 | 0.14 | npe | judge | npe | — |
| one-thirty | 0 | 1 | 0 | 0.14 | heisenbug | judge | heisenbug | — |
| footprints | 0 | 0 | 2 | 0.12 | leak | judge | leak | — |
| copyright | 0 | 0 | 2 | 0.12 | leak | judge | leak | — |
| camera | 0 | 0 | 2 | 0.12 | npe | judge | npe | — |
| dress | 0 | 0 | 2 | 0.12 | leak | judge | leak | — |
| elevator | 0 | 0 | 2 | 0.12 | race | judge | race | — |
| fire | 0 | 0 | 1 | 0.07 | off-by-one | judge | off-by-one | — |
| grinning face | 0 | 0 | 1 | 0.07 | off-by-one | judge | off-by-one | — |
| bug | 0 | 0 | 1 | 0.07 | npe | judge | npe | — |
| dna | 0 | 0 | 1 | 0.07 | leak | judge | leak | — |
| hugging face | 0 | 0 | 1 | 0.07 | npe | judge | npe | — |
| green heart | 0 | 0 | 1 | 0.07 | npe | judge | npe | — |
| multiply | 0 | 0 | 1 | 0.07 | race | judge | race | — |
| minus | 0 | 0 | 1 | 0.07 | race | judge | race | — |
| gemini | 0 | 0 | 1 | 0.07 | leak | judge | leak | — |
| balloon | 0 | 0 | 1 | 0.07 | npe | judge | npe | — |
| bat | 0 | 0 | 1 | 0.07 | npe | judge | npe | — |
| bell | 0 | 0 | 1 | 0.07 | npe | judge | npe | — |
| briefs | 0 | 0 | 1 | 0.07 | race | judge | race | — |
| candy | 0 | 0 | 1 | 0.07 | npe | judge | npe | — |
| coin | 0 | 0 | 1 | 0.07 | leak | judge | leak | — |
| cricket | 0 | 0 | 1 | 0.07 | leak | judge | leak | — |
| door | 0 | 0 | 1 | 0.07 | leak | judge | leak | — |
| guard | 0 | 0 | 1 | 0.07 | leak | judge | leak | — |
| house | 0 | 0 | 1 | 0.07 | npe | judge | npe | — |
| houses | 0 | 0 | 1 | 0.07 | race | judge | race | — |
| ice | 0 | 0 | 1 | 0.07 | leak | judge | leak | — |
| input latin letters | 0 | 0 | 1 | 0.07 | race | judge | race | — |
| office building | 0 | 0 | 1 | 0.07 | leak | judge | leak | — |
| owl | 0 | 0 | 1 | 0.07 | npe | judge | npe | — |
| artist | 0 | 0 | 1 | 0.07 | race | judge | race | — |
| wing | 0 | 0 | 1 | 0.07 | race | judge | race | — |
| child | 0 | 0 | 1 | 0.07 | npe | judge | npe | — |
| skull ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| folded hands ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| hundred points ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| loudly crying face ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| moai ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| melting face ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| face holding back tears ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| face with peeking eye ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| face with open eyes and hand over mouth ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| face with diagonal mouth ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| dotted line face ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| face exhaling ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| face with spiral eyes ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| head shaking horizontally ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| head shaking vertically ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| goose ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| moose ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| jellyfish ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| hair pick ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| folding hand fan ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| khanda ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| heart hands ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| heart on fire ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| mending heart ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| leftwards hand ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| leftwards pushing hand ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| palm down hand ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| palm up hand ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| hamsa ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| hole ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| mirror ball ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| identification card ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| empty nest ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| nest with eggs ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| grey heart ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| light blue heart ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| pea pod ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ginger root ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| jar ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| blueberries ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| beans ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| flute ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| maracas ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| dagger ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| crossed swords ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| donkey ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| black bird ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| hyacinth ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| coral ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| lotus ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| cockroach ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| ant ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| lady beetle ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| honeybee ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| microbe ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| anatomical heart ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| lungs ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| mechanical arm ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| mechanical leg ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ear with hearing aid ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| biting lip ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| people hugging ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| face with monocle ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| exploding head ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| nerd face ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| clown face ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| cowboy hat face ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| hot face ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| cold face ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| disguised face ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| face with symbols on mouth ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| face with raised eyebrow ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| face with rolling eyes ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| face with hand over mouth ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| face with steam from nose ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| face vomiting ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| face screaming in fear ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| face savoring food ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| face in clouds ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| lying face ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| knocked-out face ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| drooling face ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| money-mouth face ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| grimacing face ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| hushed face ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| anguished face ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| flushed face ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| pensive face ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| angry face with horns ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| angry face ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| alien ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| alien monster ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ghost ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| goblin ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ogre ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ninja ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| eggplant ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| peach ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| sparkles ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| pineapple ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| dumpling ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| lobster ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| nail polish ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| wilted flower ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| middle finger ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| ok hand ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| call me hand ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| love-you gesture ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| crossed fingers ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| flexed biceps ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| clapping hands ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| open hands ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| handshake ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| ear ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| foot ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| leg ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| bone ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| kiss mark ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| beating heart ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| broken heart ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| growing heart ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| heart with arrow ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| heart with ribbon ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| heart decoration ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| heart exclamation ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| black heart ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| blue heart ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| orange heart ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| brown heart ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| collision ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| dizzy ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| anger symbol ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| dashing away ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| high voltage ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| cross mark ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| check mark button ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| check mark ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| check box with check ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| cross mark button ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| double exclamation mark ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| exclamation question mark ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| curly loop ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| double curly loop ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| part alternation mark ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| heavy dollar sign ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| heavy equals sign ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| infinity ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| circled m ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| atm sign ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| om ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| atom symbol ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| peace symbol ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| latin cross ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| orthodox cross ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| menorah ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| biohazard ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| medical symbol ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| fleur-de-lis ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| aries ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| aquarius ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| capricorn ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| leo ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| libra ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ophiuchus | 0 | 0 | 0 | 0.00 | bitflip | pin | race | — |
| keycap 0 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| keycap 1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| keycap 2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| keycap 3 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| keycap 4 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| keycap 5 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| keycap 6 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| keycap 7 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| keycap 8 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| keycap 9 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| keycap 10 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| keycap asterisk ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| keycap number sign ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| airplane ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| airplane arrival ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| airplane departure ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| alarm clock ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| alembic ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ambulance ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| american football ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| amphora ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| abacus ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| accordion ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| adhesive bandage ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| admission tickets ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| aerial tramway ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| antenna bars ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| articulated lorry ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| artist palette ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| auto rickshaw ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| automobile ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| avocado ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| axe ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| baby ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| baby angel ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| baby bottle ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| baby chick ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| baby symbol ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| back arrow ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| backpack ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| bacon ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| badger ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| badminton ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| bagel ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| baggage claim ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| baguette bread ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ballet shoes ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ballot box with ballot ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| banana ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| banjo ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| bank ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| bar chart ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| barber pole ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| baseball ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| basket ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| basketball ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| bathtub ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| battery ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| beach with umbrella ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| beaver ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| bed ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| beer mug ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| bell pepper ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| bell with slash ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| bellhop bell ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| bento box ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| beverage box ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| bicycle ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| bikini ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| billed cap ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| bison ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| black cat ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| black flag ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| black nib ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| blossom ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| blowfish ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| blue book ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| boar ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| bomb ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| bookmark ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| bookmark tabs ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| boomerang ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| bottle with popping cork ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| bouquet ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| bow and arrow ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| bowl with spoon ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| bowling ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| boxing glove ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| boy ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| breast feeding ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| brick ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| bridge at night ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| briefcase ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| bright button ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| broccoli ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| broken chain ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| broom ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| bubble tea ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| bubbles ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| bucket ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| building construction ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| bullet train ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| bullseye ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| burrito ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| bus ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| bus stop ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| bust in silhouette ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| busts in silhouette ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| butter ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| cactus ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| camel ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| camera with flash ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| camping ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| candle ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| canned food ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| canoe ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| card file box ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| card index ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| card index dividers ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| carousel horse ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| carp streamer ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| carpentry saw ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| carrot ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| castle ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| cat ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| cat face ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| cat with tears of joy ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| cat with wry smile ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| chair ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| chart decreasing ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| chart increasing ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| chart increasing with yen ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| cheese wedge ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| chequered flag ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| cherries ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| cherry blossom ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| chess pawn ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| chestnut ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| chicken ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| children crossing ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| chipmunk ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| chocolate bar ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| chopsticks ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| christmas tree ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| church ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| cigarette ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| cinema ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| circus tent ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| cityscape ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| cityscape at dusk ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| cl button ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| clamp ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| clapper board ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| classical building ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| clinking beer mugs ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| clinking glasses ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| clipboard ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| clockwise vertical arrows ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| closed book ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| closed umbrella ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| cloud with lightning ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| cloud with lightning and rain ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| cloud with rain ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| cloud with snow ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| club suit ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| clutch bag ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| coat ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| cocktail glass ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| coconut ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| coffin ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| comet ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| compass ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| computer disk ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| computer mouse ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| confetti ball ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| control knobs ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| convenience store ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| cooked rice ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| cookie ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| cooking ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| cool button ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| couch and lamp ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| cow ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| crab ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| crayon ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| credit card ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| crescent moon ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| cricket game ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| crocodile ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| croissant ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| crossed flags ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| crown ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| crutch ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| crying cat ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| cucumber ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| cup with straw ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| cupcake ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| curling stone ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| currency exchange ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| curry rice ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| custard ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| cut of meat ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| cyclone ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| dango ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| deciduous tree ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| deer ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| delivery truck ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| department store ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| derelict house ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| desert ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| desert island ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| desktop computer ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| diamond suit ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| diamond with a dot ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| dim button ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| disappointed face ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| diving mask ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| diya lamp ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| dodo ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| dog face ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| dollar banknote ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| dolphin ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| dotted six-pointed star ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| doughnut ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| dove ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| down arrow ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| downcast face with sweat ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| dragon ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| dragon face ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| drop of blood ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| droplet ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| drum ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| duck ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| dvd ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| e-mail ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| eagle ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| ear of corn ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| egg ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| eight-pointed star ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| eight-spoked asterisk ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| eject button ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| electric plug ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| elephant ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| end arrow ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| envelope ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| envelope with arrow ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| euro banknote ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| evergreen tree ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ewe ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| expressionless face ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| eye in speech bubble ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| face blowing a kiss ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| face with head-bandage ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| face with medical mask ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| face with open mouth ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| face with thermometer ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| face with tongue ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| face without mouth ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| factory ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| falafel ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| fallen leaf ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| fast down button ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| fast reverse button ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| fast up button ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| fast-forward button ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| fax machine ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| fearful face ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| feather ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| female sign ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ferris wheel ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ferry ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| field hockey ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| file cabinet ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| file folder ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| film frames ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| film projector ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| fire engine ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| fire extinguisher ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| firecracker ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| fireworks ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| first quarter moon ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| first quarter moon face ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| fish ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| fish cake with swirl ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| fishing pole ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| flag in hole ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| flamingo ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| flashlight ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| flat shoe ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| flatbread ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| floppy disk ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| flower playing cards ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| flying disc ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| flying saucer ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| fog ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| foggy ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| fondue ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| fork and knife ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| fork and knife with plate ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| fortune cookie ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| fountain ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| fountain pen ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| four leaf clover ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| fox ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| framed picture ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| free button ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| french fries ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| fried shrimp ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| front-facing baby chick ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| frowning face ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| frowning face with open mouth ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| fuel pump ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| full moon ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| full moon face ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| funeral urn ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| game die ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| garlic ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| gear ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| gem stone ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| giraffe ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| girl ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| glass of milk ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| glasses ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| globe showing americas ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| globe showing asia-australia ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| globe showing europe-africa ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| globe with meridians ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| gloves ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| glowing star ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| goal net ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| goat ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| goggles ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| gorilla ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| graduation cap ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| grapes ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| green apple ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| green book ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| green salad ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| grinning cat ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| grinning cat with smiling eyes ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| grinning face with smiling eyes ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| grinning face with sweat ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| grinning squinting face ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| beaming face with smiling eyes ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| guide dog ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| guitar ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| hamburger ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| hammer ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| hammer and pick ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| hammer and wrench ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| hamster ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| hand with fingers splayed ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| hand with index finger and thumb crossed ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| handbag ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| headphone ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| headstone ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| health worker ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| hear-no-evil monkey ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| hedgehog ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| helicopter ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| herb ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| hibiscus ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| high-heeled shoe ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| high-speed train ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| hiking boot ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| hindu temple ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| hippopotamus ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| hollow red circle ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| honey pot ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| hook ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| horizontal traffic light ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| horse ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| horse face ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| horse racing ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| hospital ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| hot dog ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| hot pepper ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| hot springs ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| hotel ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| hourglass done ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| hourglass not done ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| house with garden ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| hut ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ice cream ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| ice hockey ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ice skate ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| id button ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| inbox tray ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| incoming envelope ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| index pointing at the viewer ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| index pointing up ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| input latin lowercase ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| input latin uppercase ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| input numbers ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| input symbols ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| jack-o-lantern ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| japanese castle ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| japanese dolls ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| japanese post office ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| japanese symbol for beginner ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| jeans ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| joker ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| joystick ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| kaaba ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| kick scooter ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| kimono ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| kissing cat ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| kissing face ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| kissing face with closed eyes ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| kissing face with smiling eyes ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| kitchen knife ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| kite ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| kiwi fruit ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| knot ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| koala ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| lab coat ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| lacrosse ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ladder ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| laptop ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| large blue diamond ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| large orange diamond ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| last quarter moon ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| last quarter moon face ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| last track button ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| leaf fluttering in wind ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| leafy green ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ledger ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| left arrow ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| left arrow curving right ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| left luggage ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| left speech bubble ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| left-facing fist ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| left-right arrow ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| lemon ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| leopard ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| level slider ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| light bulb ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| light rail ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| lime ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| linked paperclips ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| lion ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| lipstick ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| litter in bin sign ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| lizard ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| locked with key ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| locked with pen ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| locomotive ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| lollipop ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| long drum ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| lotion bottle ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| loudspeaker ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| love hotel ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| love letter ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| low battery ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| luggage ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| magic wand ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| magnet ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| magnifying glass tilted left ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| magnifying glass tilted right ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| mahjong red dragon ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| male sign ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| mammoth ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| man ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| mans shoe ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| mantelpiece clock ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| manual wheelchair ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| map of japan ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| maple leaf ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| martial arts uniform ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| mate ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| meat on bone ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| megaphone ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| melon ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| memo ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| mens room ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| metro ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| microphone ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| microscope ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| military helmet ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| military medal ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| milky way ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| minibus ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| mobile phone off ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| mobile phone with arrow ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| money bag ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| money with wings ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| monkey ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| monkey face ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| monorail ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| moon cake ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| moon viewing ceremony ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| mosque ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| motor boat ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| motor scooter ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| motorcycle ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| motorized wheelchair ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| motorway ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| mount fuji ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| mountain ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| mountain cableway ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| mountain railway ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| mouse ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| mouse face ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| mouse trap ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| movie camera ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| mrs claus ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| mx claus ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| mushroom ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| musical keyboard ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| musical note ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| musical notes ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| musical score ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| muted speaker ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| name badge ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| national park ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| nauseated face ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| nazar amulet ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| necktie ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| nesting dolls ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| neutral face ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| new button ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| new moon ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| new moon face ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| newspaper ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| next track button ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ng button ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| night with stars ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| no bicycles ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| no entry ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| no littering ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| no mobile phones ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| no one under eighteen ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| no pedestrians ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| no smoking ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| non-potable water ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| notebook ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| notebook with decorative cover ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| nut and bolt ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| octopus ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| oden ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| oil drum ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ok button ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| old key ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| old man ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| old woman ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| older person ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| olive ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| on! arrow ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| oncoming automobile ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| oncoming bus ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| oncoming fist ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| oncoming police car ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| oncoming taxi ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| one-piece swimsuit ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| onion ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| open book ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| open file folder ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| optical disk ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| orange book ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| orangutan ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| otter ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| outbox tray ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ox ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| oyster ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| p button ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| page facing up ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| page with curl ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| pager ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| paintbrush ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| palm tree ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| palms up together ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| pancakes ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| panda ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| paperclip ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| parachute ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| parrot ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| party popper ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| passenger ship ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| passport control ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| pause button ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| paw prints ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| peacock ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| peanuts ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| pear ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| pen ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| pencil ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| performing arts ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| persevering face ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| person bald ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| person fencing ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| astronaut ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| astonished face ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| anxious face with sweat ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| construction worker ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| cook ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| confounded face ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| confused face ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| farmer ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| factory worker ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| firefighter ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| office worker ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| black large square ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| black medium square ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| black medium-small square ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| black small square ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| black square button ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| black circle ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| blue circle ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| blue square ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| brown circle ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| brown square ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| green circle ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| green square ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| orange circle ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| orange square ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| down-left arrow ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| down-right arrow ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| downwards button ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| counterclockwise arrows button ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| closed mailbox with lowered flag ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| closed mailbox with raised flag ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| open mailbox with lowered flag ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| open mailbox with raised flag ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| 1st place medal ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| 2nd place medal ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| 3rd place medal ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| smiling face with heart-eyes ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| wireless ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| pink heart ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| mosquito ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| beetle ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| mouth ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| nose ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| recycling symbol ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| trident emblem ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| rocket ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| brown mushroom ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| calendar ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| japanese acceptable button ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| japanese application button ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| japanese bargain button ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| japanese congratulations button ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| japanese discount button ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| japanese free of charge button ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| japanese here button ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| japanese monthly amount button ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| japanese no vacancy button ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| japanese not free of charge button ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| japanese open for business button ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| japanese passing grade button ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| japanese prohibited button ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| japanese reserved button ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| japanese secret button ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| japanese service charge button ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| japanese vacancy button ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| A button ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| AB button ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| B button ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| O button ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| backhand index pointing down ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| backhand index pointing left ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| backhand index pointing right ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| backhand index pointing up ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| cow face ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| eight o'clock ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| eight-thirty ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| eleven o'clock ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| eleven-thirty ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| five o'clock ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| five-thirty ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| four o'clock ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| four-thirty ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| nine o'clock ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| nine-thirty ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| one o'clock ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| person beard ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| person biking ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| person blonde hair ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| person bouncing ball ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| person bowing ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| person cartwheeling ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| person climbing ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| person curly hair ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| person deaf ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| person elf ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| person facepalming ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| person fairy ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| person feeding baby ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| water pistol ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| person in suit levitating ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| woman with headscarf ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): customs (counts said npe, now race), label (counts said npe, now race), link (counts said race, now npe), mechanic (counts said npe, now race)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## emoji
_Name an emoji_

Works on my machine:
- [ ] hamsa
- [ ] oncoming fist
- [ ] moai
- [ ] melting face
- [ ] nazar amulet
- [ ] other: 

Bit Flip:
- [ ] head shaking horizontally
- [ ] mx claus
- [ ] japanese acceptable button
- [ ] hair pick
- [ ] empty nest
- [ ] face with spiral eyes
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 11 |
| harvest | done | 0 |
| filter | done | 130 |
| compare | done | 0 |
| escalate | done | 56 |
| merge | done | 72 |
| aliases | done | 152 |
| recall | failed | 73 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## Precision sample

20/20 sampled answers are members (100%); 18/20 also have an acceptable tier. Not members: none.

## emoji
_Name an emoji_

Works on my machine:
- [ ] hamsa
- [ ] oncoming fist
- [ ] moai
- [ ] melting face
- [ ] nazar amulet
- [ ] other: 

Bit Flip:
- [ ] head shaking horizontally
- [ ] mx claus
- [ ] japanese acceptable button
- [ ] hair pick
- [ ] empty nest
- [ ] face with spiral eyes
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 11 |
| harvest | done | 0 |
| filter | done | 130 |
| compare | done | 0 |
| escalate | done | 56 |
| merge | done | 72 |
| aliases | done | 152 |
| recall | done | 35 |
| links | done | 1 |
| precision | done | 9 |
| search | done | 5 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 14:56 UTC (Sonnet; precision check 8/10, second sample 10/10; flagged (stayed in the Inbox): splatter 🫟 (🫟 splatter is Unicode 16 (2024) emoji; I recall it, but with no source evidence I can't be certain, so rejected.); orca 🫍 (🫍 orca is Unicode 17 (2025) emoji; I recall it as real, but with no source evidence I'm unsure, and 🫍 glyph attribution is unverified.))

- Accepted into their suggested tiers as (auto), no source names them (40): one o'clock, pleading face 🥺, saluting face 🫡, shaking face 🫨, face with bags under eyes 🫩, technologist 🧑‍💻, fingerprint 🫆, rightwards pushing hand 🫸, leafless tree 🪾, root vegetable 🫜, video game 🎮, ringed planet 🪐, world map 🗺️, playground slide 🛝, wheel 🛞, shovel 🪏, harp 🪉, trombone 🪊, radioactive ☢️, yin yang ☯️, wavy dash 〰️, transgender symbol ⚧️, pirate flag 🏴‍☠️, rainbow flag 🏳️‍🌈, flag: European Union, flag: United Nations, flag: Scotland, flag: Wales, flag: Antarctica, transgender flag, flag: Sark, flag: Åland Islands, flag: Bouvet Island, flag: Clipperton Island, flag: Diego Garcia, flag: Ascension Island, flag: Tristan da Cunha, flag: Ceuta & Melilla, flag: Canary Islands, flag: Svalbard & Jan Mayen.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/emoji.md: 0.
- Left for you in the Inbox: 2 (2 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-25 07:59 UTC (Sonnet; its 11 unsure to Opus, which answered 11; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (713): orca 🫍, splatter 🫟, bald, curly hair, dark skin tone, flag: Brazil, flag: Canada, flag: England, flag: Greenland, flag: India, flag: Nepal, flag: Puerto Rico, flag: South Korea, light skin tone, medium skin tone, medium-dark skin tone, medium-light skin tone, phoenix, red hair, volcano, watermelon, white hair, wine glass, wolf, wrapped gift, yawning face, yo-yo, zebra, zombie, Pisces, SOON arrow, SOS button, Sagittarius, Santa Claus, Scorpio, Statue of Liberty, T-Rex, TOP arrow, Taurus, Tokyo tower, UP! button, VS button, Virgo, zzz, couple with heart, distorted face, enraged face, face with crossed-out eyes, family, fight cloud, flag: Afghanistan, flag: Albania, flag: Algeria, flag: American Samoa, flag: Andorra, flag: Angola, flag: Anguilla, flag: Antigua & Barbuda, flag: Argentina, flag: Armenia, flag: Aruba, flag: Australia, flag: Austria, flag: Azerbaijan, flag: Bahamas, flag: Bahrain, flag: Bangladesh, flag: Barbados, flag: Belarus, flag: Belgium, flag: Belize, flag: Benin, flag: Bermuda, flag: Bhutan, flag: Bolivia, flag: Bosnia & Herzegovina, flag: Botswana, flag: British Indian Ocean Territory, flag: British Virgin Islands, flag: Brunei, flag: Bulgaria, flag: Burkina Faso, flag: Burundi, flag: Cambodia, flag: Cameroon, flag: Cape Verde, flag: Caribbean Netherlands, flag: Cayman Islands, flag: Central African Republic, flag: Chad, flag: Chile, flag: China, flag: Christmas Island, flag: Cocos (Keeling) Islands, flag: Colombia, flag: Comoros, flag: Congo - Brazzaville, flag: Congo - Kinshasa, flag: Cook Islands, flag: Costa Rica, flag: Croatia, Cuba, Curaçao, Cyprus, Czechia, Côte d’Ivoire, Denmark, Djibouti, Dominica, Dominican Republic, Ecuador, Egypt, El Salvador, Equatorial Guinea, Eritrea, Estonia, Eswatini, Ethiopia, Falkland Islands, Faroe Islands, Fiji, Finland, French Guiana, French Polynesia, French Southern Territories, Gabon, flag: Gambia, flag: Georgia, flag: Ghana, flag: Gibraltar, flag: Greece, flag: Grenada, flag: Guadeloupe, flag: Guam, flag: Guatemala, flag: Guernsey, flag: Guinea, flag: Guinea-Bissau, flag: Guyana, flag: Haiti, flag: Heard & McDonald Islands, flag: Honduras, flag: Hong Kong SAR China, flag: Hungary, flag: Iceland, flag: Indonesia, flag: Iran, flag: Iraq, flag: Ireland, flag: Isle of Man, flag: Israel, flag: Italy, flag: Jamaica, flag: Jersey, flag: Jordan, flag: Kazakhstan, flag: Kenya, flag: Kiribati, flag: Kosovo, flag: Kuwait, flag: Kyrgyzstan, flag: Laos, flag: Latvia, flag: Lebanon, flag: Lesotho, flag: Liberia, flag: Libya, flag: Liechtenstein, flag: Lithuania, flag: Luxembourg, flag: Macao SAR China, flag: Madagascar, flag: Malawi, flag: Malaysia, flag: Maldives, flag: Mali, flag: Malta, flag: Marshall Islands, flag: Martinique, flag: Mauritania, flag: Mauritius, flag: Mayotte, flag: Mexico, flag: Micronesia, flag: Moldova, flag: Monaco, flag: Mongolia, flag: Montenegro, flag: Montserrat, flag: Morocco, flag: Mozambique, flag: Namibia, flag: Nauru, flag: Netherlands, flag: New Zealand, flag: Nicaragua, flag: Niger, flag: Nigeria, flag: Niue, flag: Norfolk Island, flag: North Korea, flag: North Macedonia, flag: Northern Mariana Islands, flag: Norway, flag: Oman, flag: Pakistan, flag: Palau, flag: Palestinian Territories, flag: Panama, flag: Papua New Guinea, flag: Paraguay, flag: Peru, flag: Philippines, flag: Pitcairn Islands, flag: Poland, flag: Portugal, flag: Qatar, flag: Romania, flag: Russia, flag: Rwanda, flag: Réunion, flag: Samoa, flag: San Marino, flag: Saudi Arabia, flag: Senegal, flag: Serbia, flag: Seychelles, flag: Sierra Leone, flag: Singapore, flag: Sint Maarten, flag: Slovakia, flag: Slovenia, flag: Solomon Islands, flag: Somalia, flag: South Africa, flag: South Georgia & South Sandwich Islands, flag: South Sudan, flag: Spain, flag: Sri Lanka, flag: St. Barthélemy, flag: St. Helena, flag: St. Kitts & Nevis, flag: St. Lucia, flag: St. Martin, flag: St. Pierre & Miquelon, flag: St. Vincent & Grenadines, flag: Sudan, flag: Suriname, flag: Sweden, flag: Switzerland, flag: Syria, flag: São Tomé & Príncipe, flag: Taiwan, flag: Tajikistan, flag: Tanzania, flag: Thailand, flag: Timor-Leste, flag: Togo, flag: Tokelau, flag: Tonga, flag: Trinidad & Tobago, flag: Tunisia, flag: Turkmenistan, flag: Turks & Caicos Islands, flag: Tuvalu, flag: Türkiye, flag: U.S. Outlying Islands, flag: U.S. Virgin Islands, flag: Uganda, flag: Ukraine, flag: United Arab Emirates, flag: Uruguay, flag: Uzbekistan, flag: Vanuatu, flag: Vatican City, flag: Venezuela, flag: Vietnam, flag: Wallis & Futuna, flag: Western Sahara, flag: Yemen, flag: Zambia, flag: Zimbabwe, genie, mage, man dancing, supervillain, person surfing, person swimming, teacher, person tipping hand, vampire, person walking, person walking facing right, person wearing turban, person: white hair, person with veil, person with white cane, person with white cane facing right, people with bunny ears, people wrestling, merperson, people holding hands, adult, person frowning, person gesturing no, person gesturing ok, person getting haircut, person getting massage, person golfing, person in bed, person in lotus position, person in manual wheelchair, person in motorized wheelchair, person in steamy room, person in tuxedo, person juggling, person kneeling, person lifting weights, person mountain biking, person playing handball, person playing water polo, person pouting, person raising hand, person rowing boat, person running, person shrugging, person standing, person taking bath, person with crown, person with skullcap, petri dish, pick, pickup truck, pie, pig, pig face, pig nose, pill, pilot, pinched fingers, pinching hand, pine decoration, ping pong, piñata, placard, place of worship, play button, play or pause button, plunger, plus, polar bear, police car, police car light, police officer, poodle, pool 8 ball, popcorn, postal horn, postbox, pot of food, potable water, potato, potted plant, poultry leg, pound banknote, pouring liquid, pouting cat, prayer beads, pregnant person, pretzel, princess, printer, prohibited, purple circle, purple heart, purple square, purse, pushpin, puzzle piece, rabbit, rabbit face, raccoon, racing car, radio, radio button, railway car, railway track, raised back of hand, raised fist, raised hand, raising hands, ram, rat, razor, receipt, record button, red apple, red circle, red envelope, red exclamation mark, red paper lantern, red question mark, red square, red triangle pointed down, red triangle pointed up, registered, relieved face, reminder ribbon, repeat button, repeat single button, rescue worker's helmet, restroom, reverse button, revolving hearts, rhinoceros, ribbon, rice ball, rice cracker, right anger bubble, right arrow, right arrow curving down, right arrow curving left, right arrow curving up, right-facing fist, rightwards hand, ring, ring buoy, roasted sweet potato, rock, roll of paper, rolled-up newspaper, roller coaster, roller skate, rolling on the floor laughing, rooster, rose, rosette, round pushpin, rugby football, running shirt, running shoe, sad but relieved face, safety pin, safety vest, sailboat, sake, salt, sandwich, sari, satellite, satellite antenna, sauropod, saxophone, scarf, school, scientist, scissors, scorpion, screwdriver, scroll, seal, seat, seedling, selfie, service dog, clock face seven o’clock, clock face seven-thirty, sewing needle, shallow pan of food, shamrock, shark, shaved ice, sheaf of rice, shield, shinto shrine, ship, shooting star, shopping bags, shopping cart, shortcake, shorts, shower, shrimp, shuffle tracks button, shushing face, sign of the horns, singer, six o’clock, six-thirty, skateboard, skier, skis, skull and crossbones, skunk, sled, sleeping face, sleepy face, slightly frowning face, slightly smiling face, slot machine, sloth, small airplane, small blue diamond, small orange diamond, smiling cat with heart-eyes, smiling face, smiling face with halo, smiling face with hearts, smiling face with horns, smiling face with smiling eyes, smiling face with tear, smirking face, snail, sneezing face, snow-capped mountain, snowboarder, snowflake, snowman, snowman without snow, soap, socks, soft ice cream, softball, spade suit, spaghetti, sparkle, sparkler, sparkling heart, speak-no-evil monkey, speaker high volume, speaker low volume, speaker medium volume, speaking head, speech balloon, speedboat, spider, spider web, spiral calendar, spiral notepad, spiral shell, sponge, spoon, sport utility vehicle, sports medal, spouting whale, squid, squinting face with tongue, stadium, star, star and crescent, star of David, star-struck, station, steaming bowl, stethoscope, stop button, stop sign, stopwatch, straight ruler, strawberry, student, studio microphone, stuffed flatbread, sun, sun behind cloud, sun behind large cloud, sun behind rain cloud, sun behind small cloud, sun with face, sunflower, sunrise, sunrise over mountains, sunset, superhero, sushi, suspension railway, swan, sweat droplets, synagogue, syringe, t-shirt, takeout box, tamale, tanabata tree, tangerine, taxi, teacup without handle, teapot, tear-off calendar, teddy bear, telephone, telephone receiver, telescope, television, ten o’clock, ten-thirty, tennis, tent, test tube, thermometer, thong sandal, thought balloon, thread, three o’clock, three-thirty, thumbs down, ticket, tiger, tiger face, timer clock, tired face, toilet, tomato, tongue, toolbox, tooth, toothbrush, top hat, tornado, trackball, tractor, trade mark, train, tram, tram car, triangular flag, triangular ruler, troll, trolleybus, tropical drink, tropical fish, trumpet, tulip, tumbler glass, turkey, turtle, twelve o’clock, twelve-thirty, two hearts, two o’clock, two-hump camel, two-thirty, umbrella, umbrella on ground, umbrella with rain drops, unamused face, unlocked, up arrow, up-down arrow, up-left arrow, up-right arrow, upside-down face, upwards button, vertical traffic light, vibration mode, victory hand, video camera, videocassette, violin, volleyball, vulcan salute, waffle, waning crescent moon, waning gibbous moon, wastebasket, watch, water buffalo, water closet, water wave, waxing crescent moon, waxing gibbous moon, weary cat, weary face, wedding, whale, wheel of dharma, wheelchair symbol, white cane, white circle, white exclamation mark, white flag, white flower, white heart, white large square, white medium square, white medium-small square, white question mark ornament, white small square, white square button, wind chime, wind face, window, winking face with tongue, woman dancing, woman’s boot, woman’s clothes, woman’s hat, woman’s sandal, women's room, wood, woozy face, worm, worried face, wrench, writing hand, x-ray, yarn, yellow circle, yellow heart, yellow square, yen banknote, zany face, zipper-mouth face.
- Folded into an existing answer as an alias (137): man artist -> artist, man astronaut -> astronaut, man: bald -> person bald, man: beard -> person beard, man biking -> person biking, man: blond hair -> person blonde hair, man bouncing ball -> person bouncing ball, man bowing -> person bowing, man cartwheeling -> person cartwheeling, man climbing -> person climbing, man construction worker -> construction worker, man cook -> cook, man: curly hair -> person curly hair, man detective -> detective, man elf -> person elf, man facepalming -> person facepalming, man factory worker -> factory worker, man fairy -> person fairy, man farmer -> farmer, man feeding baby -> person feeding baby, man firefighter -> firefighter, man guard -> guard, man health worker -> health worker, man mechanic -> mechanic, man office worker -> office worker, woman construction worker -> construction worker, woman cook -> cook, woman: curly hair -> person curly hair, woman detective -> detective, woman elf -> person elf, woman facepalming -> person facepalming, woman factory worker -> factory worker, woman fairy -> person fairy, woman farmer -> farmer, woman feeding baby -> person feeding baby, woman firefighter -> firefighter, woman guard -> guard, woman health worker -> health worker, woman judge -> judge, woman mechanic -> mechanic, woman office worker -> office worker, woman technologist -> technologist 🧑‍💻, man frowning -> person frowning, man genie -> genie, man gesturing no -> person gesturing no, man gesturing OK -> person gesturing ok, man getting haircut -> person getting haircut, man getting massage -> person getting massage, man golfing -> person golfing, man in lotus position -> person in lotus position, man in manual wheelchair -> person in manual wheelchair, man in manual wheelchair facing right -> person in manual wheelchair, man in motorized wheelchair -> person in motorized wheelchair, man in motorized wheelchair facing right -> person in motorized wheelchair, man in steamy room -> person in steamy room, man in tuxedo -> person in tuxedo, man juggling -> person juggling, man kneeling -> person kneeling, man lifting weights -> person lifting weights, man mage -> mage, man mountain biking -> person mountain biking, man pilot -> pilot, man playing handball -> person playing handball, man playing water polo -> person playing water polo, man police officer -> police officer, man pouting -> person pouting, man raising hand -> person raising hand, man rowing boat -> person rowing boat, man running -> person running, man scientist -> scientist, man shrugging -> person shrugging, man singer -> singer, man standing -> person standing, man student -> student, man superhero -> superhero, men holding hands -> people holding hands, person in manual wheelchair facing right -> person in manual wheelchair, person in motorized wheelchair facing right -> person in motorized wheelchair, person kneeling facing right -> person kneeling, person: red hair -> adult, person running facing right -> person running, pregnant man -> pregnant person, pregnant woman -> pregnant person, prince -> person with crown, woman -> adult, woman and man holding hands -> people holding hands, woman frowning -> person frowning, woman genie -> genie, woman gesturing NO -> person gesturing no, woman gesturing OK -> person gesturing ok, woman getting haircut -> person getting haircut, woman getting massage -> person getting massage, woman golfing -> person golfing, woman in lotus position -> person in lotus position, woman in manual wheelchair -> person in manual wheelchair, woman in manual wheelchair facing right -> person in manual wheelchair, woman in motorized wheelchair -> person in motorized wheelchair, woman in motorized wheelchair facing right -> person in motorized wheelchair, woman in steamy room -> person in steamy room, woman in tuxedo -> person in tuxedo, woman juggling -> person juggling, woman kneeling -> person kneeling, woman kneeling facing right -> person kneeling, woman lifting weights -> person lifting weights, woman mage -> mage, woman mountain biking -> person mountain biking, woman pilot -> pilot, woman playing handball -> person playing handball, woman playing water polo -> person playing water polo, woman police officer -> police officer, woman pouting -> person pouting, woman raising hand -> person raising hand, woman rowing boat -> person rowing boat, woman running -> person running, woman scientist -> scientist, woman shrugging -> person shrugging, woman singer -> singer, woman standing -> person standing, woman student -> student, woman superhero -> superhero, woman supervillain -> supervillain, woman surfing -> person surfing, woman swimming -> person swimming, woman teacher -> teacher, woman tipping hand -> person tipping hand, woman vampire -> vampire, woman walking -> person walking, woman walking facing right -> person walking facing right, woman wearing turban -> person wearing turban, woman: white hair -> person: white hair, woman with veil -> person with veil, woman with white cane -> person with white cane, woman with white cane facing right -> person with white cane facing right, woman zombie -> zombie, women holding hands -> people holding hands, women with bunny ears -> people with bunny ears, women wrestling -> people wrestling.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/emoji.md: 0.
- Left for you in the Inbox: 6 (5 unsure, 0 proposed aliases, 1 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

## Pipeline report

Generated 2026-12-25 10:30 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `approved`: approval is the owner's call.

**INCOMPLETE RUN: stage aliases failed: /opt/homebrew/opt/python@3.15/bin/python3.15 timed out after 3600s**

Needs a human look:
- scripts/bank/plans/emoji.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip is TRICKY: Ophiuchus passes and is the confirmed pick, but 'person in suit levitating' arguably has the stronger story: Webdings in 1997, based on the 2 Tone Records rude-boy logo. Owner must decide whether to keep ophiuchus or switch.
- Bit Flip / Works on my machine are PRELIMINARY (ophiuchus; no Works on my machine): the owner confirms or swaps them (reasons and contenders in the report)
- scripts/bank/obvious-draft/emoji.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 910, pass B kept 926 of 1061 harvested lines |
| obvious coverage | PASS | 53/53 obvious answers accepted; skipped: grinning face (its names match 2 different answers); loudly crying face (its names match 2 different answers); dog face (its names match 2 different answers); cat face (its names match 2 different answers); check mark button (its names match 2 different answers) |
| head recall | PASS | head 15/17 well-known probe answers playable (88%, bar 80% for claude-sonnet-5-5); all depths 118/159 (74%); 0 Inbox-only, 41 added to the Inbox; misses: pleading face, saluting face, shaking face, face with bags under eyes, technologist, fingerprint, rightwards pushing hand, leafless tree, orca, root vegetable, video game, ringed planet ... (design/recall/emoji-probe.md) |
| link coverage | WARN | 5/993 answers have an article (0 found now) (1%); score.py looks up the rest itself |
| precision | PASS | 20/20 sampled answers are members (100%), 18/20 with acceptable tier |
| answer count | PASS | 1706 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | common-password: 306/1706 (18%) already score there, e.g. fire, rocket, pizza, pile of poo, alien |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |
| source kinds the card promises | PASS | every promised kind has a source, or the card promises none |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 40 | 40 |
| Works on my machine | 0 | 0 |
| Null pointer exception | 515 | 515 |
| Memory leak | 254 | 254 |
| Race condition | 232 | 232 |
| Heisenbug | 664 | 664 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 6.

Source gaps (report only, adopting a source is the owner's call): 41 listed answers the bank lacks; 19 proposed sources exist (design/source-audit/emoji.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: ophiuchus**: oddity: It is the emoji for the '13th zodiac' constellation the Sun passes through, which the 12-sign astrological zodiac excludes, yet it is encoded next to the twelve signs.
- **Works on my machine: none**: Moai and melting face are popular, meme-level answers any tech-literate player would type sincerely, and hamsa, nazar amulet and oncoming fist carry no in-joke reputation among developers.

Contenders:

- Bit Flip: person in suit levitating: other: The glyph came from Microsoft's 1997 Webdings font, where designer Vincent Connare based it on the 'Walt Jabsco' rude-boy logo of the ska label 2 Tone Records.
- Bit Flip: japanese symbol for beginner: oddity: It is the shoshinsha mark, which Japanese law requires newly licensed drivers to display on their cars during their first year of driving.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## emoji
_Name an emoji_

Works on my machine:
- [ ] hamsa
- [ ] oncoming fist
- [ ] moai
- [ ] melting face
- [ ] nazar amulet
- [ ] other: 

Bit Flip:
- [ ] head shaking horizontally
- [ ] mx claus
- [ ] japanese acceptable button
- [ ] hair pick
- [ ] empty nest
- [ ] face with spiral eyes
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 11 |
| harvest | done | 0 |
| filter | done | 130 |
| compare | done | 0 |
| escalate | done | 56 |
| merge | done | 72 |
| aliases | failed | 9038 |
| recall | done | 35 |
| links | pending |  |
| precision | done | 9 |
| search | pending |  |
| report | done | 0 |
