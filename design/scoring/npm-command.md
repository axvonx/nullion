# Scoring: npm-command (Name an npm command)

74 answers (Bit Flip and Works on my machine left out); 17 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 7 (9%) | 7 | 0 |
| npe | 24 (32%) | 24 | 0 |
| leak | 6 (8%) | 5 | 0 |
| race | 0 (0%) | 3 | 0 |
| heisenbug | 37 (50%) | 35 | 0 |

Same tier as today: 71/74 (96%).

## Off-by-one (7)

install 6.2 [0c 5448q 0f 0s 0p], run 6.0* [0c 186q 1f 0s 0p], test 5.0 [0c 0q 1f 0s 0p], start 4.9 [194c 705q 1f 0s 0p], update 4.5 [0c 90q 1f 0s 0p], uninstall 4.5 [0c 3517q 0f 0s 0p], init 4.4 [0c 2509q 1f 0s 0p]

## Null pointer exception (24)

publish 4.2 [0c 395q 1f 0s 0p], list 4.0* [3149c 0q 0f 0s 0p], audit 4.0* [0c 132q 30f 0s 0p], help 3.0* [137c 0q 0f 0s 0p], login 3.0* [0c 21q 2f 0s 0p], search 3.0* [0c 0q 1f 0s 0p], link 2.9 [0c 0q 0f 0s 0p], outdated 2.9 [0c 12q 0f 0s 0p], ci 2.8 [902c 70q 0f 0s 0p], view 2.7 [0c 225q 2f 0s 0p], config 2.7 [0c 7795q 2f 0s 0p], version 2.6 [0c 35q 1f 0s 0p], cache 2.6 [0c 0q 0f 0s 0p], patch 2.5 [0c 0q 56f 0s 0p], whoami 2.4 [700c 16q 1f 0s 0p], exec 2.3 [0c 6370q 0f 0s 0p], tag 2.2 [0c 0q 0f 0s 0p], prune 2.0 [0c 0q 0f 0s 0p], ping 2.0* [13343c 0q 0f 0s 0p], pack 2.0* [52c 0q 0f 0s 0p], restart 2.0* [0c 0q 0f 0s 0p], stop 2.0* [0c 0q 1f 0s 0p], rebuild 2.0* [0c 0q 0f 0s 0p], diff 1.6 [3667c 5605q 0f 0s 0p]^

## Memory leak (6)

logout 1.9 [0c 2374q 0f 0s 0p], repo 1.8 [0c 617q 14f 0s 0p], shrinkwrap 1.7 [0c 105q 5f 0s 0p], set 1.2 [6002c 0q 0f 0s 0p], docs 1.0* [218c 4895q 2f 0s 0p], bugs 1.0* [0c 141q 0f 0s 0p]

## Race condition (0)



## Heisenbug (37)

doctor 1.9 [0c 0q 0f 0s 0p], access 1.8 [0c 0q 0f 0s 0p], deprecate 1.8 [0c 0q 0f 0s 0p], org 1.8 [0c 0q 0f 0s 0p], bundle 1.7 [0c 0q 0f 0s 0p], explain 1.7 [0c 0q 3f 0s 0p], explore 1.6 [0c 0q 0f 0s 0p], owner 1.6 [0c 0q 0f 0s 0p], dist-tag 1.5 [0c 0q 0f 0s 0p], star 1.5 [0c 0q 0f 0s 0p], bin 1.5 [0c 0q 0f 0s 0p], dedupe 1.5 [0c 0q 1f 0s 0p], prefix 1.4 [0c 0q 2f 0s 0p], fund 1.4 [0c 0q 0f 0s 0p], install-ci-test 1.4 [0c 0q 0f 0s 0p], install-test 1.3 [0c 0q 0f 0s 0p], profile 1.3 [0c 0q 0f 0s 0p], set-script 1.3 [0c 0q 0f 0s 0p], edit 1.3 [0c 0q 0f 0s 0p], team 1.1 [0c 0q 2f 0s 0p], unstar 1.1 [0c 0q 0f 0s 0p], query 1.1 [0c 0q 0f 0s 0p], completion 1.0* [0c 0q 0f 0s 0p], token 1.0* [0c 0q 3f 0s 0p], get 1.0* [0c 0q 0f 0s 0p], pkg 1.0* [0c 0q 0f 0s 0p], help-search 1.0 [0c 0q 0f 0s 0p], install-scripts 1.0 [0c 0q 1f 0s 0p], birthday 0.9 [0c 0q 4f 0s 0p], find-dupes 0.9 [0c 0q 1f 0s 0p], hook 0.9 [0c 0q 0f 0s 0p], deny-scripts 0.8 [0c 0q 0f 0s 0p], root 0.8 [0c 0q 16f 0s 0p], approve-scripts 0.8 [0c 0q 0f 0s 0p], sbom 0.8 [0c 8q 0f 0s 0p], xmas 0.7 [0c 0q 1f 0s 0p], undeprecate 0.4 [0c 0q 0f 0s 0p]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
