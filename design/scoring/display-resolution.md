# Scoring: display-resolution (Name a display resolution)

64 answers (Bit Flip and Works on my machine left out); 11 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 3 (5%) | 3 | 0 |
| npe | 12 (19%) | 12 | 0 |
| leak | 0 (0%) | 0 | 0 |
| race | 6 (9%) | 0 | 0 |
| heisenbug | 43 (67%) | 49 | 0 |

Same tier as today: 58/64 (91%).

## Off-by-one (3)

1080p 6.0 [11683c 57q 0f 0s 0p], 4K 5.6 [29715c 198q 0f 0s 0p], 720p 5.0 [6835c 93q 0f 0s 0p]

## Null pointer exception (12)

1440p 4.3 [7714c 2q 0f 0s 0p], 8K 4.0* [7020c 0q 0f 0s 0p], VGA 3.0* [0c 0q 0f 0s 0p], 5K 3.0 [1158c 0q 0f 0s 0p], XGA 2.9 [0c 0q 0f 0s 0p], SVGA 2.8 [1645c 3q 0f 0s 0p], DCI 2K 2.3 [0c 0q 0f 0s 0p], HD+ 2.3 [296c 0q 0f 0s 0p], WSVGA 2.2 [0c 0q 0f 0s 0p], WVGA 2.1 [0c 0q 0f 0s 0p], 1080i 2.0* [3232c 0q 0f 0s 0p], WXGA 2.0* [0c 0q 0f 0s 0p]

## Memory leak (0)



## Race condition (6)

EGA 1.9 [2522c 0q 0f 0s 0p], CGA 1.8 [3355c 0q 0f 0s 0p], 576i 1.5 [1533c 0q 0f 0s 0p], 16K 1.0 [2820c 0q 0f 0s 0p], 480p 1.0* [3707c 0q 0f 0s 0p], 480i 1.0* [1537c 0q 0f 0s 0p]

## Heisenbug (43)

WUXGA 1.9 [0c 0q 0f 0s 0p], FWVGA 1.8 [0c 0q 0f 0s 0p], QVGA 1.8 [0c 0q 0f 0s 0p], DCI 4K 1.8 [0c 0q 0f 0s 0p], WXGA+ 1.7 [0c 0q 0f 0s 0p], QHD+ 1.7 [0c 0q 0f 0s 0p], SXGA 1.6 [0c 0q 0f 0s 0p], SXGA+ 1.6 [0c 0q 0f 0s 0p], QuadVGA 1.6 [0c 0q 0f 0s 0p], 576p 1.6 [829c 0q 0f 0s 0p], DQHD 1.6 [0c 0q 0f 0s 0p], WSXGA+ 1.5 [0c 0q 0f 0s 0p], HVGA 1.5 [0c 0q 0f 0s 0p], WSXGA 1.5 [0c 0q 0f 0s 0p], UWQHD 1.5 [0c 0q 0f 0s 0p], WQXGA 1.4 [0c 0q 0f 0s 0p], WQVGA 1.4 [0c 0q 0f 0s 0p], MCGA 1.4 [388c 0q 0f 0s 0p], Hercules 1.4 [0c 0q 0f 0s 0p], XGA+ 1.3 [0c 0q 0f 0s 0p], UXGA 1.3 [0c 0q 0f 0s 0p], FWXGA 1.2 [0c 0q 0f 0s 0p], QXGA 1.2 [0c 0q 0f 0s 0p], HQVGA 1.1 [0c 0q 0f 0s 0p], UWFHD 1.0 [0c 0q 0f 0s 0p], 3K 1.0* [0c 0q 0f 0s 0p], QQVGA 1.0 [0c 0q 0f 0s 0p], WQUXGA 0.9 [0c 0q 0f 0s 0p], TXGA 0.8 [0c 0q 0f 0s 0p], QWXGA 0.8 [0c 0q 0f 0s 0p], Tandy Graphics Adapter 0.8 [438c 0q 0f 0s 0p], QSXGA 0.8 [0c 0q 0f 0s 0p], IBM 8514/A 0.6 [520c 0q 0f 0s 0p], WQSXGA 0.6 [0c 0q 0f 0s 0p], QUXGA 0.6 [0c 0q 0f 0s 0p], WQXGA+ 0.5 [0c 0q 0f 0s 0p], Hercules Graphics Card Plus 0.4 [0c 0q 0f 0s 0p], QSXGA+ 0.4 [0c 0q 0f 0s 0p], Plantronics Colorplus 0.2 [199c 0q 0f 0s 0p], Extended Video Graphics Array 0.0* [94c 0q 0f 0s 0p], DVGA 0.0* [0c 0q 0f 0s 0p], DFHD 0.0* [0c 0q 0f 0s 0p], DUHD 0.0* [0c 0q 0f 0s 0p]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
