# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

## vim-command

695 candidates; 417 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| a( ⚠ counts said off-by-one | 45715 | 2099458 | 1031782 | 1.00 | leak | judge (override) | leak | — |
| a{ ⚠ counts said off-by-one | 45715 | 2099458 | 1031782 | 1.00 | leak | judge (override) | leak | — |
| a[ ⚠ counts said off-by-one | 45715 | 2099458 | 1031782 | 1.00 | leak | judge (override) | leak | — |
| a< ⚠ counts said off-by-one | 45715 | 2099458 | 1031782 | 1.00 | leak | judge (override) | leak | — |
| a" ⚠ counts said off-by-one | 45715 | 2099458 | 1031782 | 1.00 | leak | judge (override) | leak | — |
| a' ⚠ counts said off-by-one | 45715 | 2099458 | 1031782 | 1.00 | leak | judge (override) | leak | — |
| a` ⚠ counts said off-by-one | 45715 | 2099458 | 1031782 | 1.00 | race | judge (override) | race | — |
| a | 45715 | 2099458 | 1031782 | 1.00 | off-by-one | counts | npe | — |
| :for ⚠ counts said off-by-one | 35762 | 3272321 | 943223 | 0.99 | leak | judge (override) | leak | — |
| is ⚠ counts said off-by-one | 45714 | 55701 | 812522 | 0.89 | race | judge (override) | race | — |
| it | 21571 | 95575 | 483963 | 0.88 | npe | counts | leak | — |
| :s | 9965 | 137855 | 213000 | 0.85 | npe | counts | npe | — |
| S | 9909 | 133656 | 208970 | 0.85 | npe | counts | npe | — |
| [s ⚠ counts said npe | 9909 | 133656 | 208970 | 0.85 | race | judge (override) | race | — |
| ]s ⚠ counts said npe | 9909 | 133656 | 208970 | 0.85 | race | judge (override) | race | — |
| :set | 13835 | 91244 | 238164 | 0.85 | npe | counts | npe | — |
| at ⚠ counts said npe | 8724 | 79058 | 307538 | 0.84 | race | judge (override) | race | — |
| :new | 4279 | 150486 | 204032 | 0.84 | npe | counts | leak | — |
| :function | 7664 | 138370 | 151091 | 0.84 | npe | counts | leak | — |
| g; ⚠ counts said npe | 8013 | 54614 | 141804 | 0.81 | race | judge (override) | race | — |
| < | 4521 | 81943 | 119642 | 0.81 | npe | counts | npe | — |
| e | 7664 | 52098 | 128709 | 0.81 | npe | counts | npe | — |
| :e | 7664 | 52098 | 128709 | 0.81 | npe | counts | npe | — |
| :g | 4392 | 60898 | 136415 | 0.80 | npe | counts | npe | — |
| :number ⚠ counts said npe | 7046 | 39285 | 134847 | 0.80 | race | judge (override) | race | — |
| :map | 4279 | 94497 | 76703 | 0.80 | npe | counts | npe | — |
| 0 | 18525 | 29578 | 88117 | 0.79 | npe | counts | off-by-one | — |
| :make | 3857 | 49621 | 145210 | 0.79 | npe | counts | leak | — |
| :all ⚠ counts said npe | 9609 | 22442 | 158778 | 0.79 | heisenbug | judge (override) | heisenbug | — |
| :first ⚠ counts said npe | 3642 | 29217 | 201404 | 0.79 | race | judge (override) | race | — |
| :source | 2441 | 70908 | 102106 | 0.79 | npe | counts | npe | — |
| :language ⚠ counts said npe | 218 | 180189 | 184133 | 0.78 | heisenbug | judge (override) | heisenbug | — |
| :class ⚠ counts said npe | 2771 | 58665 | 85968 | 0.78 | heisenbug | judge (override) | heisenbug | — |
| :change ⚠ counts said npe | 4686 | 47829 | 70656 | 0.78 | race | judge (override) | race | — |
| :only | 9708 | 10118 | 193387 | 0.78 | npe | counts | leak | — |
| [i ⚠ counts said npe | 5586 | 28366 | 100851 | 0.78 | heisenbug | judge (override) | heisenbug | — |
| i | 5586 | 28366 | 100851 | 0.78 | npe | counts | off-by-one | — |
| i( | 5586 | 28366 | 100851 | 0.78 | npe | counts | leak | — |
| i{ | 5586 | 28366 | 100851 | 0.78 | npe | counts | leak | — |
| i[ | 5586 | 28366 | 100851 | 0.78 | npe | counts | leak | — |
| i< | 5586 | 28366 | 100851 | 0.78 | npe | counts | leak | — |
| i" | 5586 | 28366 | 100851 | 0.78 | npe | counts | leak | — |
| i' | 5586 | 28366 | 100851 | 0.78 | npe | counts | leak | — |
| i` ⚠ counts said npe | 5586 | 28366 | 100851 | 0.78 | race | judge (override) | race | — |
| :Open ⚠ counts said npe | 1972 | 59142 | 89569 | 0.77 | heisenbug | judge (override) | heisenbug | — |
| do ⚠ counts said npe | 6168 | 26450 | 64556 | 0.76 | race | judge (override) | race | — |
| :match ⚠ counts said npe | 1500 | 57197 | 67705 | 0.76 | race | judge (override) | race | — |
| :find | 1370 | 25519 | 150203 | 0.76 | npe | counts | leak | — |
| :interface ⚠ counts said npe | 5556 | 51475 | 26276 | 0.75 | heisenbug | judge (override) | heisenbug | — |
| :filter ⚠ counts said npe | 1515 | 88436 | 33722 | 0.75 | race | judge (override) | race | — |
| :continue ⚠ counts said npe | 707 | 58048 | 74717 | 0.75 | race | judge (override) | race | — |
| :d | 2458 | 51470 | 36117 | 0.75 | npe | counts | npe | — |
| :mode ⚠ counts said npe | 5820 | 44128 | 22911 | 0.75 | heisenbug | judge (override) | heisenbug | — |
| :call | 6899 | 9736 | 81724 | 0.74 | npe | counts | leak | — |
| :next | 2528 | 15788 | 95224 | 0.74 | npe | counts | leak | — |
| :ex ⚠ counts said npe | 198 | 79199 | 101614 | 0.74 | heisenbug | judge (override) | heisenbug | — |
| n | 2949 | 20962 | 56420 | 0.74 | npe | counts | off-by-one | — |
| C | 8889 | 22215 | 24597 | 0.74 | npe | counts | npe | — |
| [c ⚠ counts said npe | 8889 | 22215 | 24597 | 0.74 | race | judge (override) | race | — |
| ]c ⚠ counts said npe | 8889 | 22215 | 24597 | 0.74 | race | judge (override) | race | — |
| D | 1863 | 48219 | 31436 | 0.74 | npe | counts | off-by-one | — |
| [d ⚠ counts said npe | 1863 | 48219 | 31436 | 0.74 | heisenbug | judge (override) | heisenbug | — |
| :while | 2396 | 3765 | 287878 | 0.73 | npe | counts | leak | — |
| :visual ⚠ counts said npe | 75 | 139496 | 84519 | 0.73 | race | judge (override) | race | — |
| t | 6123 | 21455 | 27824 | 0.73 | npe | counts | npe | — |
| :t | 6123 | 21455 | 27824 | 0.73 | npe | counts | leak | — |
| :b | 6235 | 21325 | 24233 | 0.73 | npe | counts | npe | — |
| :ls | 14268 | 22104 | 13665 | 0.73 | npe | counts | npe | — |
| :if | 18489 | 3838 | 59703 | 0.73 | npe | counts | leak | — |
| :execute | 1848 | 22435 | 48014 | 0.73 | npe | counts | leak | — |
| :update | 2510 | 18066 | 45666 | 0.73 | npe | counts | leak | — |
| :view ⚠ counts said npe | 487 | 48481 | 49778 | 0.72 | race | judge (override) | race | — |
| o | 4742 | 12633 | 37678 | 0.72 | npe | counts | npe | — |
| :preserve ⚠ counts said npe | 256 | 43914 | 71878 | 0.72 | heisenbug | judge (override) | heisenbug | — |
| g~ ⚠ counts said npe | 3576 | 6793 | 76682 | 0.72 | race | judge (override) | race | — |
| g? ⚠ counts said npe | 3576 | 6793 | 76682 | 0.72 | heisenbug | judge (override) | heisenbug | — |
| g, ⚠ counts said npe | 3576 | 6793 | 76682 | 0.72 | heisenbug | judge (override) | heisenbug | — |
| g^ ⚠ counts said npe | 3576 | 6793 | 76682 | 0.72 | heisenbug | judge (override) | heisenbug | — |
| g$ ⚠ counts said npe | 3576 | 6793 | 76682 | 0.72 | heisenbug | judge (override) | heisenbug | — |
| g_ | 3576 | 6793 | 76682 | 0.72 | npe | counts | off-by-one | — |
| g& ⚠ counts said npe | 3576 | 6793 | 76682 | 0.72 | heisenbug | judge (override) | heisenbug | — |
| g* ⚠ counts said npe | 3576 | 6793 | 76682 | 0.72 | race | judge (override) | race | — |
| g# ⚠ counts said npe | 3576 | 6793 | 76682 | 0.72 | race | judge (override) | race | — |
| g@ ⚠ counts said npe | 3576 | 6793 | 76682 | 0.72 | heisenbug | judge (override) | heisenbug | — |
| g] ⚠ counts said npe | 3576 | 6793 | 76682 | 0.72 | heisenbug | judge (override) | heisenbug | — |
| g+ ⚠ counts said npe | 3576 | 6793 | 76682 | 0.72 | heisenbug | judge (override) | heisenbug | — |
| g< ⚠ counts said npe | 3576 | 6793 | 76682 | 0.72 | heisenbug | judge (override) | heisenbug | — |
| :import ⚠ counts said npe | 842 | 12314 | 101027 | 0.72 | race | judge (override) | race | — |
| :close | 952 | 18811 | 61842 | 0.72 | npe | counts | leak | — |
| :normal | 1690 | 22366 | 32728 | 0.71 | npe | counts | leak | — |
| :w | 6721 | 13537 | 21305 | 0.71 | npe | counts | off-by-one | — |
| k | 532 | 36283 | 40880 | 0.71 | npe | counts | off-by-one | — |
| :k ⚠ counts said npe | 532 | 36283 | 40880 | 0.71 | heisenbug | judge (override) | heisenbug | — |
| :registers | 6322 | 20557 | 12479 | 0.71 | npe | counts | leak | — |
| :messages | 2256 | 23191 | 18780 | 0.70 | npe | counts | leak | — |
| :version | 3142 | 10333 | 31882 | 0.70 | npe | counts | npe | — |
| x | 2226 | 19061 | 21499 | 0.70 | npe | counts | off-by-one | — |
| :x | 2226 | 19061 | 21499 | 0.70 | npe | counts | npe | — |
| :help | 1126 | 10291 | 50972 | 0.70 | npe | counts | off-by-one | — |
| p | 1764 | 15207 | 26303 | 0.70 | npe | counts | off-by-one | — |
| [p ⚠ counts said npe | 1764 | 15207 | 26303 | 0.70 | race | judge (override) | race | — |
| r | 1319 | 16482 | 27823 | 0.70 | npe | counts | npe | — |
| :r | 1319 | 16482 | 27823 | 0.70 | npe | counts | npe | — |
| :res | 1136 | 21276 | 22734 | 0.69 | npe | counts | leak | — |
| h | 3174 | 18333 | 13449 | 0.69 | npe | counts | off-by-one | — |
| :file | 10037 | 12021 | 8919 | 0.69 | npe | counts | leak | — |
| b | 2000 | 12092 | 20215 | 0.69 | npe | counts | off-by-one | — |
| M | 962 | 16641 | 22587 | 0.68 | npe | counts | npe | — |
| [m ⚠ counts said npe | 962 | 16641 | 22587 | 0.68 | heisenbug | judge (override) | heisenbug | — |
| ]m ⚠ counts said npe | 962 | 16641 | 22587 | 0.68 | heisenbug | judge (override) | heisenbug | — |
| :m | 962 | 16641 | 22587 | 0.68 | npe | counts | leak | — |
| l | 1146 | 20376 | 15245 | 0.68 | npe | counts | off-by-one | — |
| :list ⚠ counts said npe | 4968 | 8273 | 11407 | 0.68 | race | judge (override) | race | — |
| :profile ⚠ counts said npe | 601 | 23745 | 15577 | 0.68 | race | judge (override) | race | — |
| :sp | 774 | 15719 | 18834 | 0.67 | npe | counts | npe | — |
| :wa | 2951 | 1800 | 59243 | 0.67 | npe | counts | npe | — |
| :return ⚠ counts said npe | 6901 | 4383 | 13642 | 0.67 | race | judge (override) | race | — |
| :finally ⚠ counts said npe | 821 | 2073 | 101715 | 0.67 | race | judge (override) | race | — |
| :options ⚠ counts said npe | 4975 | 6614 | 9966 | 0.67 | race | judge (override) | race | — |
| :center ⚠ counts said npe | 154 | 27451 | 19503 | 0.66 | race | judge (override) | race | — |
| :argument ⚠ counts said npe | 1497 | 10938 | 9816 | 0.66 | heisenbug | judge (override) | heisenbug | — |
| q | 449 | 15925 | 14805 | 0.66 | npe | counts | npe | — |
| q: ⚠ counts said npe | 449 | 15925 | 14805 | 0.66 | race | judge (override) | race | — |
| q/ ⚠ counts said npe | 449 | 15925 | 14805 | 0.66 | race | judge (override) | race | — |
| :q | 449 | 15925 | 14805 | 0.66 | npe | counts | off-by-one | — |
| :compiler ⚠ counts said npe | 1134 | 13083 | 9675 | 0.66 | race | judge (override) | race | — |
| v | 1091 | 10845 | 11849 | 0.66 | npe | counts | off-by-one | — |
| :v | 1091 | 10845 | 11849 | 0.66 | npe | counts | leak | — |
| :runtime ⚠ counts said npe | 1023 | 8476 | 15324 | 0.66 | race | judge (override) | race | — |
| :sign ⚠ counts said npe | 741 | 15828 | 9765 | 0.65 | race | judge (override) | race | — |
| :right ⚠ counts said npe | 931 | 8317 | 14692 | 0.65 | race | judge (override) | race | — |
| u | 627 | 11757 | 13248 | 0.65 | npe | counts | off-by-one | — |
| f | 938 | 5736 | 15613 | 0.64 | npe | counts | npe | — |
| :tag | 1191 | 13118 | 5922 | 0.64 | npe | counts | leak | — |
| :tags ⚠ counts said npe | 1191 | 13118 | 5922 | 0.64 | race | judge (override) | race | — |
| :command | 3960 | 4342 | 6218 | 0.64 | npe | counts | leak | — |
| :terminal | 506 | 11363 | 9171 | 0.64 | npe | counts | leak | — |
| :last ⚠ counts said npe | 1319 | 3370 | 15498 | 0.64 | race | judge (override) | race | — |
| :later ⚠ counts said npe | 1401 | 4704 | 10349 | 0.63 | heisenbug | judge (override) | heisenbug | — |
| :history | 277 | 9375 | 13508 | 0.63 | npe | counts | leak | — |
| :vs | 193 | 14658 | 10945 | 0.63 | npe | counts | npe | — |
| :vertical | 185 | 9365 | 15844 | 0.63 | npe | counts | leak | — |
| :break ⚠ counts said npe | 465 | 7478 | 10787 | 0.63 | race | judge (override) | race | — |
| ip | 1389 | 11179 | 2994 | 0.62 | npe | counts | leak | — |
| :ip ⚠ counts said npe | 1389 | 11179 | 2994 | 0.62 | heisenbug | judge (override) | heisenbug | — |
| y | 2811 | 3733 | 5384 | 0.62 | npe | counts | off-by-one | — |
| :y | 2811 | 3733 | 5384 | 0.62 | npe | counts | leak | — |
| :left ⚠ counts said npe | 738 | 4406 | 10400 | 0.62 | race | judge (override) | race | — |
| :recover ⚠ counts said npe | 181 | 3490 | 28634 | 0.62 | race | judge (override) | race | — |
| :drop ⚠ counts said npe | 772 | 3275 | 11850 | 0.62 | heisenbug | judge (override) | heisenbug | — |
| w | 614 | 4063 | 9616 | 0.61 | npe | counts | off-by-one | — |
| :debug ⚠ counts said npe | 2696 | 4855 | 2774 | 0.61 | race | judge (override) | race | — |
| :sort | 451 | 8025 | 4740 | 0.61 | npe | counts | leak | — |
| :insert ⚠ counts said npe | 528 | 4786 | 6845 | 0.60 | race | judge (override) | race | — |
| ga ⚠ counts said npe | 214 | 14152 | 4301 | 0.60 | race | judge (override) | race | — |
| :marks | 898 | 3479 | 6448 | 0.60 | npe | counts | leak | — |
| :mark | 898 | 3479 | 6448 | 0.60 | npe | counts | leak | — |
| :scriptencoding ⚠ counts said npe | 848 | 4164 | 5164 | 0.60 | heisenbug | judge (override) | heisenbug | — |
| :let | 659 | 2481 | 9589 | 0.60 | npe | counts | npe | — |
| :print | 768 | 9067 | 2526 | 0.60 | npe | counts | leak | — |
| :highlight | 49 | 2157 | 57398 | 0.60 | npe | counts | npe | — |
| :echo | 2034 | 5189 | 2021 | 0.60 | npe | counts | npe | — |
| :echoerr | 2034 | 5189 | 2021 | 0.60 | npe | counts | leak | — |
| :python | 128 | 7069 | 8214 | 0.59 | npe | counts | leak | — |
| [z ⚠ counts said npe | 401 | 4657 | 5511 | 0.59 | heisenbug | judge (override) | heisenbug | — |
| ]z ⚠ counts said npe | 401 | 4657 | 5511 | 0.59 | heisenbug | judge (override) | heisenbug | — |
| z. ⚠ counts said npe | 401 | 4657 | 5511 | 0.59 | race | judge (override) | race | — |
| z= ⚠ counts said npe | 401 | 4657 | 5511 | 0.59 | race | judge (override) | race | — |
| :z ⚠ counts said npe | 401 | 4657 | 5511 | 0.59 | heisenbug | judge (override) | heisenbug | — |
| z+ ⚠ counts said npe | 401 | 4657 | 5511 | 0.59 | heisenbug | judge (override) | heisenbug | — |
| z^ ⚠ counts said npe | 401 | 4657 | 5511 | 0.59 | heisenbug | judge (override) | heisenbug | — |
| z- ⚠ counts said npe | 401 | 4657 | 5511 | 0.59 | heisenbug | judge (override) | heisenbug | — |
| gp ⚠ counts said npe | 201 | 6843 | 4949 | 0.59 | race | judge (override) | race | — |
| :sleep ⚠ counts said npe | 809 | 7544 | 1583 | 0.58 | race | judge (override) | race | — |
| J | 327 | 3479 | 5842 | 0.58 | npe | counts | off-by-one | — |
| :confirm ⚠ counts said npe | 107 | 1279 | 29415 | 0.58 | race | judge (override) | race | — |
| :try | 1198 | 1221 | 6438 | 0.58 | npe | counts | leak | — |
| :syntax | 285 | 3950 | 4461 | 0.58 | npe | counts | npe | — |
| :jumps | 186 | 7411 | 3092 | 0.57 | npe | counts | leak | — |
| :hide ⚠ counts said npe | 106 | 7061 | 3932 | 0.57 | race | judge (override) | race | — |
| :fold | 39 | 5368 | 8365 | 0.57 | npe | counts | leak | — |
| :legacy ⚠ counts said leak | 582 | 2996 | 1855 | 0.56 | heisenbug | judge (override) | heisenbug | — |
| :horizontal | 170 | 2966 | 2749 | 0.54 | leak | counts | race | — |
| ap | 243 | 1539 | 3881 | 0.54 | leak | counts | leak | — |
| :cd | 530 | 1852 | 1524 | 0.54 | leak | counts | npe | — |
| :Man | 223 | 3020 | 1391 | 0.53 | leak | counts | race | — |
| :behave ⚠ counts said leak | 196 | 776 | 5476 | 0.53 | heisenbug | judge (override) | heisenbug | — |
| cc | 468 | 1215 | 2021 | 0.53 | leak | counts | npe | — |
| :cc | 468 | 1215 | 2021 | 0.53 | leak | counts | race | — |
| :sa ⚠ counts said leak | 275 | 1623 | 2023 | 0.53 | heisenbug | judge (override) | heisenbug | — |
| :gui | 135 | 2892 | 1758 | 0.53 | leak | counts | race | — |
| :shell | 208 | 2700 | 1247 | 0.52 | leak | counts | leak | — |
| :export | 1143 | 883 | 1164 | 0.52 | leak | counts | race | — |
| :Launch ⚠ counts said leak | 150 | 1231 | 2643 | 0.52 | heisenbug | judge (override) | heisenbug | — |
| dp | 78 | 1447 | 3356 | 0.52 | leak | counts | race | — |
| :qa | 14 | 2090 | 6265 | 0.51 | leak | counts | npe | — |
| :ball | 14 | 3996 | 3299 | 0.51 | leak | counts | race | — |
| :earlier | 308 | 184 | 8601 | 0.51 | leak | counts | leak | — |
| :cope | 27 | 1940 | 4281 | 0.51 | leak | counts | npe | — |
| :silent | 128 | 1419 | 2046 | 0.51 | leak | counts | leak | — |
| :tl ⚠ counts said leak | 243 | 1706 | 1102 | 0.51 | heisenbug | judge (override) | heisenbug | — |
| :finish | 448 | 544 | 1650 | 0.50 | leak | counts | race | — |
| :digraphs | 46 | 3492 | 1132 | 0.50 | leak | counts | race | — |
| CTRL-Z | 961 | 1206 | 435 | 0.50 | leak | counts | race | — |
| :cl | 135 | 752 | 2330 | 0.50 | leak | counts | race | — |
| :cn | 1119 | 469 | 928 | 0.50 | leak | counts | npe | — |
| :ts | 223 | 935 | 1184 | 0.49 | leak | counts | race | — |
| :defer ⚠ counts said leak | 240 | 804 | 1299 | 0.49 | heisenbug | judge (override) | heisenbug | — |
| :catch | 94 | 1326 | 1446 | 0.49 | leak | counts | race | — |
| :browse ⚠ counts said leak | 23 | 3353 | 1342 | 0.49 | heisenbug | judge (override) | heisenbug | — |
| :ll ⚠ counts said leak | 384 | 505 | 1104 | 0.48 | heisenbug | judge (override) | heisenbug | — |
| gs ⚠ counts said leak | 79 | 1323 | 1146 | 0.48 | heisenbug | judge (override) | heisenbug | — |
| :diffsplit | 156 | 796 | 859 | 0.47 | leak | counts | leak | — |
| ge | 28 | 594 | 3374 | 0.47 | leak | counts | race | — |
| dd ⚠ counts said leak | 126 | 888 | 793 | 0.47 | off-by-one | judge (override) | off-by-one | — |
| gi | 6 | 6716 | 744 | 0.47 | leak | counts | race | — |
| :sandbox ⚠ counts said leak | 74 | 787 | 1138 | 0.47 | heisenbug | judge (override) | heisenbug | — |
| :menu | 261 | 975 | 387 | 0.47 | leak | counts | race | — |
| :lcd | 172 | 1028 | 330 | 0.45 | leak | counts | race | — |
| gf | 17 | 1963 | 699 | 0.45 | leak | counts | leak | — |
| :append | 226 | 192 | 1233 | 0.45 | leak | counts | race | — |
| :tf ⚠ counts said leak | 31 | 699 | 1274 | 0.45 | heisenbug | judge (override) | heisenbug | — |
| :enum ⚠ counts said leak | 947 | 345 | 234 | 0.45 | heisenbug | judge (override) | heisenbug | — |
| :pop | 71 | 749 | 574 | 0.45 | leak | counts | leak | — |
| :Tutor | 0 | 5214 | 1168 | 0.44 | leak | counts | race | — |
| :bd | 34 | 629 | 668 | 0.43 | leak | counts | npe | — |
| gt | 47 | 377 | 821 | 0.43 | leak | counts | npe | — |
| :abbreviate | 41 | 397 | 661 | 0.42 | leak | counts | leak | — |
| :disassemble ⚠ counts said leak | 20 | 1127 | 348 | 0.42 | heisenbug | judge (override) | heisenbug | — |
| :debuggreedy ⚠ counts said leak | 81 | 559 | 261 | 0.42 | heisenbug | judge (override) | heisenbug | — |
| :verbose | 163 | 87 | 731 | 0.41 | leak | counts | leak | — |
| :pu | 20 | 393 | 629 | 0.41 | leak | counts | leak | — |
| gd | 16 | 302 | 820 | 0.40 | leak | counts | leak | — |
| :throw | 21 | 497 | 410 | 0.40 | leak | counts | race | — |
| aw | 5 | 548 | 843 | 0.40 | leak | counts | npe | — |
| gr ⚠ counts said leak | 15 | 381 | 625 | 0.40 | heisenbug | judge (override) | heisenbug | — |
| :eval ⚠ counts said leak | 5 | 393 | 1143 | 0.40 | heisenbug | judge (override) | heisenbug | — |
| :cnf ⚠ counts said leak | 7 | 500 | 663 | 0.40 | heisenbug | judge (override) | heisenbug | — |
| CTRL-] | 748 | 117 | 138 | 0.40 | leak | counts | leak | — |
| CTRL-^ | 748 | 117 | 138 | 0.40 | leak | counts | race | — |
| :tabs | 94 | 268 | 211 | 0.39 | leak | counts | race | — |
| :tab ⚠ counts said leak | 94 | 268 | 211 | 0.39 | heisenbug | judge (override) | heisenbug | — |
| gm ⚠ counts said leak | 2 | 1213 | 435 | 0.39 | heisenbug | judge (override) | heisenbug | — |
| :args | 464 | 107 | 163 | 0.39 | leak | counts | race | — |
| :bw | 70 | 503 | 113 | 0.39 | leak | counts | leak | — |
| :blast | 2 | 1545 | 285 | 0.39 | leak | counts | leak | — |
| :smile | 1 | 839 | 626 | 0.38 | bitflip | pin | heisenbug | — |
| :bn | 3 | 235 | 767 | 0.37 | leak | counts | npe | — |
| :cq | 38 | 133 | 260 | 0.36 | leak | counts | race | — |
| zh | 748 | 23 | 188 | 0.36 | leak | counts | race | — |
| :cw | 4 | 336 | 305 | 0.36 | leak | counts | race | — |
| :tn | 5 | 247 | 347 | 0.35 | leak | counts | race | — |
| zf | 1 | 374 | 452 | 0.35 | leak | counts | leak | — |
| :perl | 30 | 316 | 84 | 0.35 | leak | counts | race | — |
| :unmap | 296 | 44 | 101 | 0.34 | leak | counts | leak | — |
| :ldo ⚠ counts said leak | 52 | 675 | 22 | 0.34 | heisenbug | judge (override) | heisenbug | — |
| :smap ⚠ counts said leak | 19 | 592 | 40 | 0.34 | heisenbug | judge (override) | heisenbug | — |
| :col | 78 | 64 | 136 | 0.34 | leak | counts | race | — |
| gw | 15 | 91 | 264 | 0.34 | leak | counts | race | — |
| :def | 102 | 64 | 100 | 0.33 | leak | counts | race | — |
| zk | 1 | 420 | 211 | 0.33 | leak | counts | race | — |
| :const ⚠ counts said leak | 869 | 35 | 40 | 0.33 | heisenbug | judge (override) | heisenbug | — |
| zn ⚠ counts said leak | 12 | 418 | 53 | 0.33 | heisenbug | judge (override) | heisenbug | — |
| :goto | 181 | 90 | 35 | 0.32 | leak | counts | leak | — |
| za | 38 | 267 | 31 | 0.32 | leak | counts | leak | — |
| :intro | 76 | 90 | 52 | 0.32 | race | counts | race | — |
| gu | 8 | 84 | 213 | 0.32 | race | counts | race | — |
| gg ⚠ counts said race | 2 | 62 | 459 | 0.31 | off-by-one | judge (override) | off-by-one | — |
| :tcl | 3 | 178 | 136 | 0.31 | race | counts | heisenbug | — |
| :ruby | 2 | 232 | 112 | 0.31 | race | counts | race | — |
| zc | 20 | 115 | 55 | 0.30 | race | counts | leak | — |
| zs | 8 | 44 | 236 | 0.30 | race | counts | heisenbug | — |
| gh | 7 | 100 | 111 | 0.30 | race | counts | heisenbug | — |
| :grep | 212 | 23 | 47 | 0.30 | race | counts | leak | — |
| zx | 6 | 112 | 98 | 0.30 | race | counts | heisenbug | — |
| :sbl | 7 | 95 | 90 | 0.29 | race | counts | heisenbug | — |
| :ccl | 3 | 87 | 134 | 0.29 | race | counts | leak | — |
| gn | 0 | 132 | 217 | 0.29 | race | counts | race | — |
| ! | 6 | 54 | 142 | 0.29 | race | counts | leak | — |
| :sbm | 0 | 105 | 262 | 0.29 | race | counts | heisenbug | — |
| gv | 13 | 43 | 93 | 0.28 | race | counts | race | — |
| gk | 0 | 221 | 108 | 0.28 | race | counts | race | — |
| iw ⚠ counts said race | 7 | 63 | 76 | 0.28 | npe | judge (override) | npe | — |
| :imap | 12 | 107 | 27 | 0.27 | race | counts | leak | — |
| :sal | 1 | 89 | 107 | 0.27 | race | counts | heisenbug | — |
| :cla | 0 | 113 | 109 | 0.27 | race | counts | race | — |
| zo | 2 | 28 | 188 | 0.26 | race | counts | leak | — |
| :pwd ⚠ counts said race | 18 | 18 | 64 | 0.26 | npe | judge (override) | npe | — |
| zR | 4 | 95 | 28 | 0.25 | race | counts | race | — |
| :redraw | 4 | 33 | 74 | 0.25 | race | counts | race | — |
| :redrawstatus | 4 | 33 | 74 | 0.25 | race | counts | heisenbug | — |
| zt | 8 | 37 | 44 | 0.25 | race | counts | leak | — |
| :stag | 0 | 90 | 79 | 0.25 | race | counts | heisenbug | — |
| :wq ⚠ counts said race | 138 | 11 | 20 | 0.25 | off-by-one | judge (override) | off-by-one | — |
| zd | 6 | 42 | 37 | 0.24 | race | counts | race | — |
| zv | 0 | 322 | 16 | 0.24 | race | counts | heisenbug | — |
| :lua | 0 | 83 | 58 | 0.24 | race | counts | leak | — |
| :cdo | 9 | 58 | 17 | 0.24 | race | counts | race | — |
| zP | 0 | 108 | 37 | 0.23 | race | counts | heisenbug | — |
| :omap | 114 | 23 | 5 | 0.23 | race | counts | race | — |
| :vmap | 54 | 15 | 13 | 0.23 | race | counts | leak | — |
| :cmap | 8 | 33 | 19 | 0.22 | race | counts | race | — |
| :tj | 8 | 20 | 28 | 0.22 | race | counts | race | — |
| ZZ ⚠ counts said race | 1 | 21 | 72 | 0.22 | npe | judge (override) | npe | — |
| :tcd | 0 | 36 | 59 | 0.22 | heisenbug | counts | heisenbug | — |
| g0 | 13 | 19 | 18 | 0.22 | heisenbug | counts | heisenbug | — |
| gq ⚠ counts said heisenbug | 0 | 43 | 42 | 0.21 | leak | judge (override) | leak | — |
| zy | 0 | 63 | 22 | 0.20 | heisenbug | counts | heisenbug | — |
| zi | 4 | 18 | 23 | 0.20 | heisenbug | counts | race | — |
| :sbf | 2 | 15 | 36 | 0.20 | heisenbug | counts | heisenbug | — |
| :ltag | 0 | 66 | 17 | 0.20 | heisenbug | counts | heisenbug | — |
| yy ⚠ counts said heisenbug | 15 | 3 | 38 | 0.20 | off-by-one | judge (override) | off-by-one | — |
| zM | 0 | 60 | 16 | 0.19 | heisenbug | counts | race | — |
| :bun | 0 | 12 | 52 | 0.19 | heisenbug | counts | race | — |
| zb ⚠ counts said heisenbug | 2 | 16 | 18 | 0.18 | leak | judge (override) | leak | — |
| zE | 1 | 23 | 14 | 0.18 | heisenbug | counts | race | — |
| :popup | 0 | 22 | 21 | 0.18 | heisenbug | counts | heisenbug | — |
| :hardcopy | 2 | 74 | 2 | 0.17 | heisenbug | counts | race | — |
| :caddexpr | 0 | 26 | 14 | 0.17 | heisenbug | counts | heisenbug | — |
| :uniq | 2 | 14 | 9 | 0.16 | heisenbug | counts | heisenbug | — |
| :nmap ⚠ counts said heisenbug | 0 | 18 | 15 | 0.16 | leak | judge (override) | leak | — |
| :unh | 5 | 14 | 4 | 0.15 | heisenbug | counts | heisenbug | — |
| CTRL-A ⚠ counts said heisenbug | 2 | 7 | 13 | 0.15 | leak | judge (override) | leak | — |
| zg | 0 | 22 | 7 | 0.15 | heisenbug | counts | race | — |
| ZQ ⚠ counts said heisenbug | 0 | 29 | 5 | 0.15 | leak | judge (override) | leak | — |
| :lmap | 0 | 19 | 7 | 0.14 | heisenbug | counts | heisenbug | — |
| :sbn | 0 | 4 | 27 | 0.14 | heisenbug | counts | heisenbug | — |
| CTRL-F | 2 | 9 | 6 | 0.14 | npe | judge | npe | — |
| zw | 0 | 6 | 16 | 0.14 | heisenbug | counts | heisenbug | — |
| gJ | 0 | 8 | 12 | 0.13 | heisenbug | counts | race | — |
| zl | 2 | 5 | 6 | 0.13 | race | judge | race | — |
| :tmap | 0 | 12 | 5 | 0.12 | heisenbug | counts | heisenbug | — |
| :filetype | 7 | 5 | 2 | 0.12 | leak | judge | leak | — |
| zj | 0 | 6 | 8 | 0.12 | race | judge | race | — |
| :tabm | 0 | 2 | 12 | 0.10 | heisenbug | counts | race | — |
| :xmap | 0 | 13 | 2 | 0.10 | heisenbug | counts | race | — |
| :tabe | 0 | 7 | 3 | 0.10 | npe | judge | npe | — |
| :redir | 4 | 4 | 1 | 0.09 | leak | judge | leak | — |
| :diffget | 0 | 6 | 3 | 0.09 | leak | judge | leak | — |
| :cfir | 0 | 8 | 2 | 0.09 | race | judge | race | — |
| g8 | 1 | 7 | 1 | 0.09 | heisenbug | judge | heisenbug | — |
| CTRL-X | 1 | 2 | 3 | 0.08 | leak | judge | leak | — |
| :labove | 0 | 1 | 8 | 0.08 | heisenbug | judge | heisenbug | — |
| :Texplore | 0 | 7 | 1 | 0.08 | heisenbug | judge | heisenbug | — |
| CTRL-D | 3 | 2 | 1 | 0.08 | npe | judge | npe | — |
| :diffthis | 0 | 4 | 2 | 0.08 | leak | judge | leak | — |
| :lafter | 0 | 4 | 2 | 0.08 | heisenbug | judge | heisenbug | — |
| :dlist | 0 | 3 | 2 | 0.07 | heisenbug | judge | heisenbug | — |
| g CTRL-] | 30 | 0 | 0 | 0.06 | heisenbug | counts | heisenbug | — |
| CTRL-O | 1 | 2 | 1 | 0.06 | leak | judge | leak | — |
| CTRL-U | 1 | 2 | 1 | 0.06 | npe | judge | npe | — |
| :isplit | 0 | 2 | 2 | 0.06 | heisenbug | judge | heisenbug | — |
| :Rexplore | 0 | 8 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| CTRL-R | 7 | 0 | 1 | 0.06 | npe | judge | npe | — |
| CTRL-V | 0 | 3 | 1 | 0.06 | npe | judge | npe | — |
| :badd | 0 | 3 | 1 | 0.06 | race | judge | race | — |
| :dsearch | 0 | 3 | 1 | 0.06 | heisenbug | judge | heisenbug | — |
| :cscope | 20 | 0 | 0 | 0.06 | heisenbug | counts | heisenbug | — |
| CTRL-G | 1 | 0 | 3 | 0.05 | leak | judge | leak | — |
| :argdedupe | 0 | 1 | 2 | 0.05 | heisenbug | judge | heisenbug | — |
| CTRL-B | 2 | 2 | 0 | 0.05 | npe | judge | npe | — |
| :cfile | 0 | 2 | 1 | 0.05 | race | judge | race | — |
| :psearch | 0 | 2 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| :spellrepall | 0 | 2 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| :profdel | 0 | 2 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| :llast | 0 | 2 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| :wqa | 0 | 0 | 4 | 0.05 | npe | judge | npe | — |
| :ilist | 0 | 4 | 0 | 0.04 | heisenbug | judge | heisenbug | — |
| :lnext | 2 | 0 | 1 | 0.04 | race | judge | race | — |
| :balt | 0 | 1 | 1 | 0.04 | heisenbug | judge | heisenbug | — |
| :diffput | 0 | 1 | 1 | 0.04 | leak | judge | leak | — |
| :diffpatch | 0 | 1 | 1 | 0.04 | heisenbug | judge | heisenbug | — |
| :keepalt | 0 | 1 | 1 | 0.04 | heisenbug | judge | heisenbug | — |
| :lexpr | 0 | 1 | 1 | 0.04 | heisenbug | judge | heisenbug | — |
| :promptrepl | 0 | 1 | 1 | 0.04 | heisenbug | judge | heisenbug | — |
| zug | 0 | 3 | 0 | 0.04 | heisenbug | judge | heisenbug | — |
| :helpfind | 0 | 3 | 0 | 0.04 | heisenbug | judge | heisenbug | — |
| CTRL-I | 6 | 0 | 0 | 0.04 | leak | judge | leak | — |
| :cfdo | 0 | 0 | 2 | 0.03 | heisenbug | judge | heisenbug | — |
| :colorscheme | 0 | 2 | 0 | 0.03 | npe | judge | npe | — |
| CTRL-T | 2 | 0 | 0 | 0.02 | leak | judge | leak | — |
| :lfdo | 0 | 0 | 1 | 0.02 | heisenbug | judge | heisenbug | — |
| :autocmd | 0 | 0 | 1 | 0.02 | npe | judge | npe | — |
| :tabo | 0 | 0 | 1 | 0.02 | race | judge | race | — |
| :cnew | 0 | 0 | 1 | 0.02 | race | judge | race | — |
| :ptj | 0 | 0 | 1 | 0.02 | heisenbug | judge | heisenbug | — |
| :unabbreviate | 0 | 0 | 1 | 0.02 | heisenbug | judge | heisenbug | — |
| :pedit | 0 | 0 | 1 | 0.02 | race | judge | race | — |
| :snext | 0 | 1 | 0 | 0.02 | heisenbug | judge | heisenbug | — |
| :chistory | 0 | 1 | 0 | 0.02 | heisenbug | judge | heisenbug | — |
| :cstag | 0 | 1 | 0 | 0.02 | heisenbug | judge | heisenbug | — |
| :helptags | 0 | 1 | 0 | 0.02 | race | judge | race | — |
| :diffoff | 0 | 1 | 0 | 0.02 | leak | judge | leak | — |
| :unsilent | 0 | 1 | 0 | 0.02 | heisenbug | judge | heisenbug | — |
| :stopinsert | 0 | 1 | 0 | 0.02 | race | judge | race | — |
| :mzscheme | 0 | 1 | 0 | 0.02 | heisenbug | judge | heisenbug | — |
| :Vexplore | 0 | 1 | 0 | 0.02 | heisenbug | judge | heisenbug | — |
| :Nexplore | 0 | 1 | 0 | 0.02 | heisenbug | judge | heisenbug | — |
| CTRL-Y | 1 | 0 | 0 | 0.01 | leak | judge | leak | — |
| :ptag | 1 | 0 | 0 | 0.01 | race | judge | race | — |
| :Nread | 1 | 0 | 0 | 0.01 | heisenbug | judge | heisenbug | — |
| :Nwrite | 1 | 0 | 0 | 0.01 | heisenbug | judge | heisenbug | — |
| . ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| ~ ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| g CTRL-G ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| g CTRL-A ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| g CTRL-X ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CTRL-E ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| CTRL-L ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| CTRL-W h ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| CTRL-W j ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| CTRL-W k ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| CTRL-W l ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| CTRL-W w ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| CTRL-W p ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| CTRL-W t ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| CTRL-W b ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| CTRL-W x ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| CTRL-W r ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| CTRL-W = ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| CTRL-W _ ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| CTRL-W | ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| CTRL-W + ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| CTRL-W < ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| CTRL-W > ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| CTRL-W z ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| CTRL-W ] ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CTRL-W f ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CTRL-W d ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CTRL-W i ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CTRL-W ^ ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CTRL-W q ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ^ ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| $ ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| _ ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| | ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| + ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ( ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| { ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| [[ ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ]] ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| [] ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ][ ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| % ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| ; ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| , ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ` ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ' ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| `` ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| [( ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| [{ ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ]) ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ]} ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| [* ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ]* ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| [# ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ]# ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| @ ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| @@ ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| @: ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| * ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| # ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| / ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| ? ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| & ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| > ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| zuw ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :undolist ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| :undojoin ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :wundo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :rundo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :bufdo ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| :windo ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| :tabdo ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| :argdo ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| :setlocal ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| :setglobal ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| :augroup ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| :doautocmd ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| :noautocmd ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :tabnew ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| :tabc ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| :tabf ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :tabfirst ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| :tablast ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| :bfirst ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| :bmodified ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :sbuffer ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| :wincmd ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| :sview ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :vnew ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| :enew ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| :argadd ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| :argdelete ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :argedit ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :argglobal ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :arglocal ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :wnext ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :cbuffer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :cexpr ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :lopen ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| :lclose ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| :lwindow ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :lgrep ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| :lvimgrep ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| :lhelpgrep ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :lhistory ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :vimgrep ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| :helpgrep ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| :lcscope ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :scscope ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :delmarks ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| :clearjumps ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :retab ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| :foldopen ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| :foldclose ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| :folddoopen ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :folddoclosed ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :nohlsearch ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| :helpclose ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :setfiletype ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| :mksession ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| :mkview ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| :loadview ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| :mkvimrc ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| :mkexrc ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :mkspell ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :wviminfo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :rviminfo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :diffupdate ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| :saveas ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| :swapname ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :checktime ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| :checkpath ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :ijump ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :djump ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :dsplit ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :keepmarks ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| :keepjumps ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| :keeppatterns ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| :lockmarks ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :botright ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| :topleft ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| :aboveleft ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| :belowright ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| :spellgood ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| :spellwrong ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :spellundo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :spellinfo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :spelldump ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :startinsert ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| :startreplace ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| := ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| :& ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| :~ ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :! ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| :> ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| :exusage ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :viusage ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :2match ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :packadd ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| :breakadd ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :breakdel ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :breaklist ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :unlet ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| :lockvar ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :unlockvar ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :vim9script ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| :vim9cmd ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :winpos ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :winsize ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :syncbind ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| :syntime ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :ownsyntax ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :scriptnames ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| :caddfile ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :caddbuffer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :cgetexpr ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :cgetfile ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :cgetbuffer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :cbefore ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :cafter ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :cabove ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :cbelow ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :cbottom ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :lfirst ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :llist ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :lolder ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :lnewer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :lmake ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :lgrepadd ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :lvimgrepadd ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :lbuffer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :lfile ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :grepadd ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :vimgrepadd ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :echon ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| :echohl ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :echomsg ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| :echowindow ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :echoconsole ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :delfunction ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :packloadall ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :scriptversion ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :stjump ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :stselect ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :ptselect ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :ptnext ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :ptfirst ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :ptlast ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :doautoall ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :noremap ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| :nnoremap ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| :inoremap ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| :vnoremap ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| :xnoremap ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| :onoremap ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| :cnoremap ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| :mapclear ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| :noreabbrev ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :abclear ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :delcommand ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :comclear ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :emenu ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :tearoff ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :noswapfile ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :spellrare ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :oldfiles ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| :pbuffer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :startgreplace ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :sfind ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :redrawtabline ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :loadkeymap ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :simalt ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :smagic ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :snomagic ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :TOhtml ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| :Cfilter ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :Lfilter ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CTRL-W } ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CTRL-W g f ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| = ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| :laddexpr ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :laddbuffer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :laddfile ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :lgetfile ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :lgetbuffer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :lgetexpr ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :lbefore ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :lbelow ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :lbottom ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :luado ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :luafile ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :perldo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :py3do ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :py3file ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :pydo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :pyfile ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :pythonx ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :pyxdo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :pyxfile ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :rubydo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :rubyfile ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :tcldo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :tclfile ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :mzfile ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :nbkey ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :nbstart ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :nbclose ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :clipreset ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :wlrestore ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :xrestore ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :fixdel ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| == ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| } ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| CTRL-W gt ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :CompilerSet ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :amenu ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :tmenu ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :menutranslate ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :DiffOrig ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :promptfind ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :Hexplore ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :Sexplore ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :Pexplore ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :Nsource ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :Termdebug ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :DoMatchParen ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :NoMatchParen ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :MkVimball ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :UseVimball ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :RmVimball ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :VimballList ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :Vimuntar ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| :HelpToc ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): gr (counts said leak, now heisenbug), g~ (counts said npe, now race), g? (counts said npe, now heisenbug), gp (counts said npe, now race), ga (counts said npe, now race), g; (counts said npe, now race), g, (counts said npe, now heisenbug), gm (counts said leak, now heisenbug), g^ (counts said npe, now heisenbug), g$ (counts said npe, now heisenbug), g& (counts said npe, now heisenbug), g* (counts said npe, now race), g# (counts said npe, now race), gs (counts said leak, now heisenbug), g@ (counts said npe, now heisenbug), g] (counts said npe, now heisenbug), CTRL-A (counts said heisenbug, now leak), [c (counts said npe, now race), ]c (counts said npe, now race), [s (counts said npe, now race), ]s (counts said npe, now race), [z (counts said npe, now heisenbug), ]z (counts said npe, now heisenbug), [m (counts said npe, now heisenbug), ]m (counts said npe, now heisenbug), [p (counts said npe, now race), [i (counts said npe, now heisenbug), [d (counts said npe, now heisenbug), iw (counts said race, now npe), is (counts said off-by-one, now race), a( (counts said off-by-one, now leak), a{ (counts said off-by-one, now leak), a[ (counts said off-by-one, now leak), a< (counts said off-by-one, now leak), at (counts said npe, now race), a" (counts said off-by-one, now leak), a' (counts said off-by-one, now leak), a` (counts said off-by-one, now race), q: (counts said npe, now race), q/ (counts said npe, now race), ZZ (counts said race, now npe), ZQ (counts said heisenbug, now leak), do (counts said npe, now race), zn (counts said leak, now heisenbug), zb (counts said heisenbug, now leak), z. (counts said npe, now race), z= (counts said npe, now race), :later (counts said npe, now heisenbug), :ldo (counts said leak, now heisenbug), :eval (counts said leak, now heisenbug), :hide (counts said npe, now race), :view (counts said npe, now race), :first (counts said npe, now race), :last (counts said npe, now race), :argument (counts said npe, now heisenbug), :cnf (counts said leak, now heisenbug), :ll (counts said leak, now heisenbug), :tf (counts said leak, now heisenbug), :tl (counts said leak, now heisenbug), :tags (counts said npe, now race), :center (counts said npe, now race), :left (counts said npe, now race), :right (counts said npe, now race), :sleep (counts said npe, now race), :runtime (counts said npe, now race), :preserve (counts said npe, now heisenbug), :recover (counts said npe, now race), :pwd (counts said race, now npe), :browse (counts said leak, now heisenbug), :confirm (counts said npe, now race), :filter (counts said npe, now race), :sandbox (counts said leak, now heisenbug), :insert (counts said npe, now race), :change (counts said npe, now race), :list (counts said npe, now race), :number (counts said npe, now race), :z (counts said npe, now heisenbug), :visual (counts said npe, now race), :ex (counts said npe, now heisenbug), :language (counts said npe, now heisenbug), :sign (counts said npe, now race), :match (counts said npe, now race), :profile (counts said npe, now race), :debug (counts said npe, now race), :for (counts said off-by-one, now leak), :return (counts said npe, now race), :drop (counts said npe, now heisenbug), :mode (counts said npe, now heisenbug), :options (counts said npe, now race), :wq (counts said race, now off-by-one), :legacy (counts said leak, now heisenbug), :defer (counts said leak, now heisenbug), :import (counts said npe, now race), :scriptencoding (counts said npe, now heisenbug), :compiler (counts said npe, now race), :nmap (counts said heisenbug, now leak), :smap (counts said leak, now heisenbug), :debuggreedy (counts said leak, now heisenbug), :Open (counts said npe, now heisenbug), dd (counts said leak, now off-by-one), yy (counts said heisenbug, now off-by-one), gq (counts said heisenbug, now leak), g+ (counts said npe, now heisenbug), g< (counts said npe, now heisenbug), gg (counts said race, now off-by-one), i` (counts said npe, now race), z+ (counts said npe, now heisenbug), z^ (counts said npe, now heisenbug), :finally (counts said npe, now race), :break (counts said npe, now race), :continue (counts said npe, now race), :const (counts said leak, now heisenbug), :class (counts said npe, now heisenbug), :enum (counts said leak, now heisenbug), :interface (counts said npe, now heisenbug), :behave (counts said leak, now heisenbug), z- (counts said npe, now heisenbug), :k (counts said npe, now heisenbug), :sa (counts said leak, now heisenbug), :tab (counts said leak, now heisenbug), :ip (counts said npe, now heisenbug), :all (counts said npe, now heisenbug), :Launch (counts said leak, now heisenbug), :disassemble (counts said leak, now heisenbug)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## Pipeline report

Generated 2026-12-05 23:34 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

**INCOMPLETE RUN: stage merge failed: npm run bank:index failed:

 RUN  v5.1.2 /Users/axvon/nullion

 ❯ src/data/bank-index.test.ts (1 test | 1 failed) 47ms
   ❯ bank index (1)
     × bank/index.md is up to date (run `npm run bank:index` after editing a category) 46ms

 Test Files  1 failed (1)
      Tests  1 failed (1)
   Start at  18:**

Needs a human look:
- scripts/bank/plans/vim-command.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- 16 aliases claimed by two candidates were kept on one only: g?? (of g?, kept by g~); g?g? (of g?, kept by gg); CTRL-W CTRL-] (of CTRL-W ], kept by CTRL-W _); CTRL-W CTRL-^ (of CTRL-W ^, kept by CTRL-W _); ]P (of [p, kept by p); > operator (of >, kept by <); :do (of :doautocmd, kept by do); :wnext (of :next, kept by :wnext)
- Bit Flip / Works on my machine are PRELIMINARY (:smile; no Works on my machine): the owner confirms or swaps them (reasons and contenders in the report)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 1141, pass B kept 1033 of 2484 harvested lines |
| answer count | PASS | 687 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | no existing category shares 10% of its answers |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 7 | 7 |
| Works on my machine | 0 | 0 |
| Null pointer exception | 115 | 115 |
| Memory leak | 115 | 115 |
| Race condition | 169 | 169 |
| Heisenbug | 280 | 280 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 4.

### Preliminary picks (confirm or swap)

- **Bit Flip: :smile**: oddity: :smile is a documented Easter-egg Ex command whose only effect is to print an ASCII-art smiley face with a short message.
- **Works on my machine: none**: the sceptic dropped every proposed pick (below)
- Works on my machine, dropped by the sceptic: g?: Strongest case: it is an obscure mid-depth fact that few players would type sincerely, but it also lacks a nameable reputation as the in-joke (unlike :q! or :wq, the famous Vim lore is quitting/exiting Vim, not ROT13), so only specialists cite it and it signals nothing recognisable; the case held, drop.

Contenders:

- Bit Flip: :intro: other: The intro screen that :intro shows includes Vim's charityware appeal, 'Help poor children in Uganda!', which points to Bram Moolenaar's ICCF Holland charity.
- Works on my machine: ZQ: The quit-without-saving partner of ZZ is a pointer that you know the ZZ pair, but many Vim users know it, so it may pass as sincere.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## vim-command
_Name a Vim command_

Works on my machine:
- [ ] ZZ
- [ ] ZQ
- [ ] :normal
- [ ] g?
- [ ] gJ
- [ ] :bufdo
- [ ] :cscope
- [ ] other: 

Bit Flip:
- [ ] :smile
- [ ] g?
- [ ] g8
- [ ] :undojoin
- [ ] :DiffOrig
- [ ] :folddoclosed
- [ ] :lockmarks
- [ ] :startgreplace
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 10 |
| harvest | done | 0 |
| filter | done | 143 |
| compare | done | 0 |
| escalate | done | 187 |
| merge | failed | 41 |
| aliases | pending |  |
| recall | pending |  |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |
