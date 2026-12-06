# Scoring: package-manager (Name a package manager)

72 answers (Bit Flip and Works on my machine left out); 3 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (3%) | 2 | 0 |
| npe | 31 (43%) | 31 | 0 |
| leak | 11 (15%) | 11 | 0 |
| race | 7 (10%) | 6 | 0 |
| heisenbug | 21 (29%) | 22 | 0 |

Same tier as today: 71/72 (99%).

## Off-by-one (2)

npm 5.3 [0c 0q 0f 0s 0p], pip 4.9 [2912c 23930q 0f 10331s 26p]

## Null pointer exception (31)

apt 4.4 [5072c 0q 0f 0s 0p], Yarn 4.1 [581c 0q 37f 41458s 0p], pacman 3.8 [0c 736q 0f 0s 0p], Homebrew 3.6 [3824c 7592q 1f 50469s 22p], rpm 3.4 [3547c 0q 0f 596s 0p], Cargo 3.2 [0c 0q 11f 0s 0p], yum 3.1 [1610c 0q 0f 135s 1p], Conda 3.1 [1074c 8169q 7f 7563s 445p], Bundler 3.0 [0c 0q 0f 0s 0p], Snap 3.0 [3647c 0q 14f 0s 40p], NuGet 3.0 [1254c 11835q 16f 1s 279p], dpkg 2.9 [1385c 1733q 30f 0s 153p], RubyGems 2.9 [1060c 17134q 13f 3996s 385p], Composer 2.7 [421c 0q 25f 29594s 16p], dnf 2.6 [2845c 5q 14f 485s 8p], aptitude 2.6 [369c 0q 5f 0s 0p], apk 2.5 [0c 52q 0f 0s 0p], Flatpak 2.4 [4907c 357q 32f 0s 996p], winget 2.4 [2346c 62q 2f 26652s 221p], Pipenv 2.4 [0c 1339q 15f 25020s 117p], Chocolatey 2.4 [1427c 801q 1f 11579s 0p], pnpm 2.3 [0c 468q 31f 37174s 555p], nix 2.3 [0c 0q 0f 18093s 0p], Poetry 2.3 [0c 1268q 26f 34314s 0p], CPAN 2.3 [305c 1311q 0f 0s 0p], mamba 2.1 [0c 0q 5f 0s 0p], Conan 2.1 [0c 726q 15f 9567s 0p], Windows Installer 2.0 [3613c 9463q 1f 0s 104p], Hex 2.0* [0c 0q 0f 0s 0p], CocoaPods 2.0 [163c 9580q 2f 14830s 48p]^, vcpkg 1.6 [276c 659q 10f 27651s 99p]^

## Memory leak (11)

Zypper 1.8 [482c 69q 8f 497s 30p], MacPorts 1.8 [855c 1369q 3f 0s 185p], SwiftPM 1.7 [0c 1268q 1f 0s 38p], Carthage 1.6 [0c 476q 2f 15139s 0p], FreeBSD Ports 1.6 [429c 35q 0f 0s 41p], opam 1.5 [0c 292q 28f 1391s 42p], Pub 1.5 [0c 1152q 0f 0s 0p], Spack 1.5 [0c 0q 6f 5183s 0p], OneGet 1.4 [0c 37q 1f 0s 0p], Guix 1.1 [5041c 81q 7f 0s 401p], Quicklisp 0.7 [0c 166q 2f 0s 38p]

## Race condition (7)

pkg_add 1.7 [0c 0q 0f 0s 19p], Portage 1.7 [1536c 0q 7f 686s 10p], PackageKit 1.6 [579c 24q 21f 362s 5p], Julia Pkg 1.5 [0c 21q 0f 0s 1p], pkgsrc 1.3 [501c 20q 1f 0s 67p], XBPS 1.2 [0c 0q 9f 1194s 12p], Nimble 1.1 [0c 0q 5f 1415s 0p]

## Heisenbug (21)

Scoop 1.9 [0c 0q 1f 0s 0p], Synaptic 1.7 [651c 0q 6f 255s 0p], akku 1.6 [0c 0q 6f 0s 0p], Entropy 1.6 [0c 0q 4f 0s 0p], DUB 1.3 [0c 0q 0f 744s 0p], FreeBSD pkg 1.2 [0c 0q 0f 0s 1p], OpenBSD ports 1.1 [0c 0q 0f 0s 16p], IPS 1.1 [100c 0q 0f 0s 0p], slackpkg 1.1 [0c 0q 1f 0s 1p], AppGet 1.0 [0c 0q 0f 0s 0p], urpmi 1.0 [90c 0q 2f 0s 4p], installp 1.0 [0c 0q 0f 0s 0p], lix 1.0 [0c 0q 0f 0s 0p], eopkg 0.9 [0c 0q 1f 17s 0p], swupd 0.8 [0c 0q 0f 0s 1p], pkgin 0.8 [0c 0q 1f 0s 10p], Fink 0.7 [133c 0q 0f 0s 0p], Npackd 0.5 [0c 0q 3f 175s 0p], Emdebian Grip 0.2 [26c 0q 1f 0s 0p], eepm 0.0* [0c 0q 3f 76s 0p], stplr 0.0* [0c 0q 2f 0s 0p]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
