# Scoring: device-jailbreak (Name a console or phone jailbreak exploit)

50 answers (Bit Flip and Works on my machine left out); 4 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (4%) | 5 | 0 |
| npe | 20 (40%) | 9 | 0 |
| leak | 0 (0%) | 13 | 0 |
| race | 0 (0%) | 13 | 0 |
| heisenbug | 28 (56%) | 10 | 0 |

Same tier as today: 18/50 (36%).

## Off-by-one (2)

redsn0w 4.0* [0c 0q 0f 0s 0p], checkm8 3.2 [0c 0q 0f 0s 0p]

## Null pointer exception (20)

checkra1n 3.1 [0c 0q 2f 0s 0p], JailbreakMe 3.0* [0c 0q 0f 0s 0p], blackra1n 2.8 [0c 0q 0f 0s 0p], Fusée Gelée 2.8 [0c 0q 0f 0s 0p], limera1n 2.8 [0c 0q 0f 0s 0p], evasi0n 2.8 [0c 0q 0f 0s 0p], unc0ver 2.8 [0c 0q 3f 0s 0p], Towelroot 2.6 [0c 0q 0f 0s 0p], Yalu 2.6 [0c 0q 0f 0s 0p], Pangu 2.6 [0c 0q 0f 0s 0p], greenpois0n 2.4 [0c 0q 0f 0s 0p], Absinthe 2.3 [0c 0q 0f 0s 0p], TaiG 2.2 [0c 0q 0f 0s 0p], PSJailbreak 2.2 [0c 0q 0f 0s 0p], Seas0nPass 2.1 [0c 0q 0f 0s 0p], Electra 2.1 [0c 0q 1f 0s 0p], PwnageTool 2.0 [0c 0q 0f 0s 0p], Spirit 2.0* [0c 0q 3f 0s 0p], Fugu 2.0 [0c 0q 1f 0s 0p], Pwnage 2.0* [0c 0q 0f 0s 0p]

## Memory leak (0)



## Race condition (0)



## Heisenbug (28)

palera1n 2.0 [0c 0q 2f 0s 0p], Letterbomb 1.9 [0c 0q 0f 0s 0p], ZiPhone 1.9 [0c 0q 0f 0s 0p], QuickPwn 1.9 [0c 0q 0f 0s 0p], Reset Glitch Hack 1.9 [0c 0q 0f 0s 0p], purplera1n 1.8 [0c 0q 0f 0s 0p], Twilight Hack 1.8 [0c 0q 0f 0s 0p], Chimera 1.8 [0c 0q 3f 0s 0p], p0sixspwn 1.7 [0c 0q 0f 0s 0p], h3lix 1.7 [0c 0q 0f 0s 0p], Phoenix 1.6 [0c 0q 0f 0s 0p], Dopamine 1.6 [0c 0q 4f 0s 0p], LiberiOS 1.5 [0c 0q 0f 0s 0p], PPJailbreak 1.5 [0c 0q 0f 0s 0p], p0laris 1.4 [0c 0q 0f 0s 0p], Taurine 1.4 [0c 0q 0f 0s 0p], Blizzard Jailbreak 1.2 [0c 0q 0f 0s 0p], openpwnage 1.2 [0c 0q 0f 0s 0p], Indiana Pwns 1.1 [0c 0q 0f 0s 0p], XinaA15 0.9 [0c 0q 0f 0s 0p], Odyssey 0.8 [0c 0q 7f 0s 0p], g0blin 0.8 [0c 0q 0f 0s 0p], Saïgon 0.8 [0c 0q 0f 0s 0p], LiberTV 0.7 [0c 0q 0f 0s 0p], Etason 0.7 [0c 0q 0f 0s 0p], Amethyst 0.7 [0c 0q 0f 0s 0p], Meridian 0.6 [0c 0q 1f 0s 0p], nathanlr 0.5 [0c 0q 0f 0s 0p]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
