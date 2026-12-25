# Scoring: git-subcommand (Name a git subcommand)

159 answers (Bit Flip and Works on my machine left out); 8 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 15 (9%) | 15 | 0 |
| npe | 19 (12%) | 20 | 0 |
| leak | 24 (15%) | 23 | 0 |
| race | 17 (11%) | 18 | 0 |
| heisenbug | 84 (53%) | 83 | 0 |

Same tier as today: 157/159 (99%).

## Off-by-one (15)

commit 5.6 [0c 2156q 5f 0s 0p], clone 5.5 [0c 1390q 2f 0s 0p], push 5.5 [0c 1719q 1f 0s 0p], pull 5.5 [0c 1243q 0f 0s 0p], status 5.4 [0c 201q 3f 0s 0p], checkout 5.4 [0c 1097q 0f 0s 0p], branch 5.4 [0c 3261q 2f 0s 0p], log 5.3 [0c 953q 0f 0s 0p], merge 5.2 [0c 3382q 0f 0s 0p], add 5.1 [0c 340q 0f 0s 0p], diff 5.1 [0c 5605q 0f 0s 511p], blame 5.0* [0c 119q 4f 0s 0p], help 5.0* [0c 0q 0f 0s 0p], init 4.8 [0c 2509q 1f 0s 114p], rebase 4.6 [0c 1698q 2f 0s 0p]

## Null pointer exception (19)

reset 4.2 [0c 520q 0f 0s 0p], stash 4.0 [0c 685q 0f 0s 0p], rm 4.0* [0c 117q 0f 0s 16p], tag 4.0 [0c 556q 0f 0s 0p], config 4.0* [0c 7795q 2f 0s 177p], remote 4.0* [0c 943q 1f 0s 0p], show 4.0* [0c 78q 1f 0s 0p], switch 4.0* [0c 11q 3f 0s 0p], fetch 4.0 [0c 410q 2f 0s 0p], revert 3.9 [0c 505q 0f 0s 0p], cherry-pick 3.3 [0c 457q 0f 0s 0p], clean 3.0 [0c 57q 0f 0s 0p], grep 2.9 [0c 23132q 58f 0s 47p], submodule 2.6 [0c 3167q 0f 0s 60p], restore 2.4 [0c 0q 1f 0s 0p], bisect 2.1 [0c 104q 1f 0s 0p], gc 2.0 [0c 65q 0f 0s 23p], stage 2.0* [0c 100q 4f 0s 0p], worktree 1.8 [0c 144q 0f 0s 304p]

## Memory leak (24)

am 2.0 [0c 40q 0f 0s 0p], describe 1.9 [0c 45q 0f 0s 0p], difftool 1.9 [0c 131q 0f 0s 10p], reflog 1.9 [0c 92q 0f 0s 0p], mv 1.9 [0c 41q 0f 0s 15p], apply 1.9 [0c 47q 0f 0s 0p], ls-files 1.8 [0c 45q 0f 0s 42p], mergetool 1.7 [0c 156q 0f 0s 7p], rev-list 1.7 [0c 56q 0f 0s 0p], format-patch 1.6 [0c 49q 0f 0s 0p], history 1.5 [0c 92q 1f 0s 0p], sparse-checkout 1.4 [0c 132q 0f 0s 0p], filter-branch 1.4 [0c 467q 0f 0s 0p], gui 1.4 [0c 232q 0f 0s 87p], archive 1.3 [0c 52q 1f 0s 0p], fsck 1.2 [0c 35q 0f 0s 9p], bundle 1.1 [0c 45q 0f 0s 0p], daemon 1.0 [0c 37q 8f 0s 0p], notes 0.9 [0c 39q 0f 0s 85p], rerere 0.7 [0c 42q 0f 0s 0p], fast-import 0.7 [0c 35q 0f 0s 0p], svn 0.7 [0c 1961q 0f 0s 39p], shell 0.7 [0c 70q 0f 0s 0p], p4 0.5 [0c 131q 0f 0s 5p]

## Race condition (17)

ls-remote 2.0 [0c 19q 0f 0s 17p], rev-parse 1.8 [0c 15q 0f 0s 0p], cat-file 1.7 [0c 0q 0f 0s 56p], send-email 1.5 [0c 26q 12f 0s 55p], ls-tree 1.4 [0c 12q 1f 0s 9p], hook 1.4 [0c 0q 0f 0s 93p], cherry 1.2 [0c 23q 0f 0s 0p], update-index 1.1 [0c 0q 0f 0s 21p], credential-store 0.9 [0c 0q 0f 0s 25p], diff-tree 0.9 [0c 22q 0f 0s 4p], merge-file 0.8 [0c 19q 0f 0s 0p], for-each-repo 0.7 [0c 0q 0f 0s 26p], diff-files 0.7 [0c 0q 0f 0s 23p], cvsimport 0.5 [0c 16q 0f 0s 1p], merge-tree 0.5 [0c 0q 0f 0s 23p], http-backend 0.3 [0c 28q 0f 0s 2p], commit-tree 0.3 [0c 0q 0f 0s 42p]

## Heisenbug (84)

shortlog 1.5 [0c 0q 0f 0s 5p], prune 1.4 [0c 0q 0f 0s 0p], annotate 1.3 [0c 0q 2f 0s 0p], merge-base 1.3 [0c 9q 0f 0s 0p], repack 1.2 [0c 0q 0f 0s 0p], for-each-ref 1.1 [0c 0q 0f 0s 0p], version 1.1 [0c 0q 4f 0s 0p], range-diff 1.0 [0c 6q 0f 0s 12p], credential-cache 1.0 [0c 0q 0f 0s 0p], repo 1.0 [0c 0q 14f 0s 0p], credential 1.0 [0c 0q 0f 0s 0p], show-branch 1.0 [0c 0q 0f 0s 0p], hash-object 1.0 [0c 0q 0f 0s 0p], verify-tag 1.0 [0c 0q 0f 0s 0p], maintenance 0.9 [0c 6q 1f 0s 0p], diff-index 0.9 [0c 0q 0f 0s 3p], refs 0.9 [0c 0q 1f 0s 0p], check-attr 0.8 [0c 0q 0f 0s 0p], count-objects 0.8 [0c 0q 0f 0s 6p], cvsserver 0.8 [0c 0q 0f 0s 0p], show-ref 0.8 [0c 0q 0f 0s 0p], update-server-info 0.8 [0c 0q 0f 0s 6p], update-ref 0.8 [0c 4q 0f 0s 0p], request-pull 0.8 [0c 0q 0f 0s 0p], send-pack 0.8 [0c 0q 0f 0s 0p], symbolic-ref 0.8 [0c 0q 0f 0s 0p], fast-export 0.7 [0c 0q 1f 0s 0p], check-ignore 0.7 [0c 0q 0f 0s 0p], verify-commit 0.7 [0c 0q 0f 0s 0p], index-pack 0.7 [0c 0q 0f 0s 0p], read-tree 0.7 [0c 0q 0f 0s 0p], http-push 0.7 [0c 0q 0f 0s 0p], instaweb 0.7 [0c 8q 0f 0s 1p], replace 0.7 [0c 0q 3f 0s 0p], bugreport 0.7 [0c 0q 0f 0s 0p], check-ref-format 0.6 [0c 0q 0f 0s 0p], pack-objects 0.6 [0c 0q 0f 0s 4p], name-rev 0.6 [0c 0q 0f 0s 0p], column 0.6 [0c 0q 0f 0s 0p], patch-id 0.6 [0c 0q 0f 0s 0p], commit-graph 0.6 [0c 0q 0f 0s 0p], get-tar-commit-id 0.6 [0c 0q 0f 0s 0p], mktree 0.6 [0c 0q 1f 0s 0p], last-modified 0.6 [0c 0q 0f 0s 2p], pack-refs 0.5 [0c 0q 0f 0s 1p], write-tree 0.5 [0c 0q 0f 0s 0p], format-rev 0.5 [0c 0q 0f 0s 0p], diff-pairs 0.5 [0c 0q 0f 0s 0p], receive-pack 0.5 [0c 0q 0f 0s 0p], verify-pack 0.5 [0c 4q 0f 0s 0p], checkout-index 0.5 [0c 0q 0f 0s 0p], scalar 0.5 [0c 0q 2f 0s 0p], citool 0.5 [0c 0q 0f 0s 0p], upload-archive 0.5 [0c 0q 0f 0s 0p], mktag 0.5 [0c 0q 0f 0s 0p], url-parse 0.5 [0c 0q 1f 0s 0p], cvsexportcommit 0.4 [0c 0q 0f 0s 0p], unpack-objects 0.4 [0c 0q 0f 0s 0p], upload-pack 0.4 [0c 0q 0f 0s 0p], http-fetch 0.4 [0c 0q 0f 0s 0p] ...

## Recency: lifted one tier by a rise in the last two years

- worktree: Memory leak -> Null pointer exception — hn "git worktree": 51 in the two years to 2024-12, 351 since (264 of them in the last 12 months), by 47 people before and 304 since in 295 threads

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
