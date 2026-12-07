# Scoring: environment-variable (Name an environment variable)

30 answers (Bit Flip and Works on my machine left out); 1 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 5 (17%) | 3 | 0 |
| npe | 21 (70%) | 9 | 0 |
| leak | 0 (0%) | 5 | 0 |
| race | 0 (0%) | 7 | 0 |
| heisenbug | 4 (13%) | 6 | 0 |

Same tier as today: 12/30 (40%).

## Off-by-one (5)

PATH 6.1 [2844c 129q 1f 0s 0p], HOME 5.7 [0c 901q 1f 0s 0p], USER 5.3 [0c 0q 0f 0s 0p], TEMP 5.1 [0c 1801q 0f 0s 0p], USERNAME 5.0 [0c 91q 0f 0s 0p]

## Null pointer exception (21)

SHELL 4.3 [0c 0q 0f 0s 0p], JAVA_HOME 4.2 [0c 621q 0f 0s 0p], TERM 4.2 [0c 7q 0f 0s 0p], LANG 4.1 [0c 395q 1f 0s 0p], COMPUTERNAME 3.8 [0c 113q 0f 0s 0p], LD_LIBRARY_PATH 3.5 [0c 0q 0f 0s 0p], TZ 3.4 [0c 13034q 0f 0s 0p], PS1 3.4 [0c 0q 0f 0s 0p], %SystemRoot% 3.0 [0c 0q 0f 0s 0p], LIBRARY_PATH 2.8 [0c 73q 0f 0s 0p], XDG_CONFIG_HOME 2.7 [0c 0q 0f 0s 0p], LOGONSERVER 2.6 [0c 15q 0f 0s 0p], PATHEXT 2.6 [0c 0q 0f 0s 0p], INSTALL_PATH 2.6 [0c 0q 0f 0s 0p], USERDOMAIN 2.6 [0c 0q 0f 0s 0p], XDG_RUNTIME_DIR 2.5 [0c 0q 1f 0s 0p], XDG_DATA_HOME 2.4 [0c 0q 0f 0s 0p], XDG_CACHE_HOME 2.3 [0c 0q 0f 0s 0p], CXX 2.3 [0c 0q 0f 0s 0p], NODE_PATH 2.2 [0c 0q 0f 0s 0p], USERPROFILE 2.0* [0c 931q 0f 0s 0p]

## Memory leak (0)



## Race condition (0)



## Heisenbug (4)

XDG_STATE_HOME 1.9 [0c 0q 0f 0s 0p], SYSTEMD_UNIT_PATH 1.4 [0c 0q 0f 0s 0p], INSTALL_MOD_PATH 1.2 [0c 0q 0f 0s 0p], INSTALL_HDR_PATH 1.0 [0c 0q 0f 0s 0p]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
