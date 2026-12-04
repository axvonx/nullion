# Scoring: package-manager (Name a package manager)

72 answers (Bit Flip and Works on my machine left out); 3 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (3%) | 2 | 0 |
| npe | 31 (43%) | 31 | 0 |
| leak | 11 (15%) | 11 | 0 |
| race | 6 (8%) | 6 | 0 |
| heisenbug | 22 (31%) | 22 | 0 |

Same tier as today: 72/72 (100%).

## Off-by-one (2)

npm 5.3 [0c 0q 0f 0s], pip 4.9 [2912c 23930q 0f 10331s]

## Null pointer exception (31)

apt 4.4 [5072c 0q 0f 0s], Yarn 4.1 [581c 0q 37f 41458s], pacman 3.8 [0c 736q 0f 0s], Homebrew 3.6 [3824c 7592q 1f 50469s], rpm 3.4 [3547c 0q 0f 596s], Cargo 3.2 [0c 0q 11f 0s], yum 3.1 [1610c 0q 0f 135s], Conda 3.1 [1074c 8169q 7f 7563s], Bundler 3.0 [0c 0q 0f 0s], Snap 3.0 [3647c 0q 14f 0s], NuGet 3.0 [1254c 11835q 16f 1s], dpkg 2.9 [1385c 1733q 30f 0s], RubyGems 2.9 [1060c 17134q 13f 3996s], Composer 2.7 [421c 0q 25f 29594s], dnf 2.6 [2845c 5q 14f 485s], aptitude 2.6 [369c 0q 5f 0s], apk 2.5 [0c 52q 0f 0s], Flatpak 2.4 [4907c 357q 32f 0s], winget 2.4 [2346c 62q 2f 26652s], Pipenv 2.4 [0c 1339q 15f 25020s], Chocolatey 2.4 [1427c 801q 1f 11579s], pnpm 2.3 [0c 468q 31f 37174s], nix 2.3 [0c 0q 0f 18093s], Poetry 2.3 [0c 1268q 26f 34314s], CPAN 2.3 [305c 1311q 0f 0s], mamba 2.1 [0c 0q 5f 0s], Conan 2.1 [0c 726q 15f 9567s], Windows Installer 2.0 [3613c 9463q 1f 0s], Hex 2.0* [0c 0q 0f 0s], CocoaPods 2.0 [163c 9580q 2f 14830s]^, vcpkg 1.6 [276c 659q 10f 27651s]^

## Memory leak (11)

Zypper 1.8 [482c 69q 8f 497s], MacPorts 1.8 [855c 1369q 3f 0s], SwiftPM 1.7 [0c 1268q 1f 0s], Carthage 1.6 [0c 476q 2f 15139s], FreeBSD Ports 1.6 [429c 35q 0f 0s], opam 1.5 [0c 292q 28f 1391s], Pub 1.5 [0c 1152q 0f 0s], Spack 1.5 [0c 0q 6f 5183s], OneGet 1.4 [0c 37q 1f 0s], Guix 1.1 [5041c 81q 7f 0s], Quicklisp 0.7 [0c 166q 2f 0s]

## Race condition (6)

Portage 1.7 [1536c 0q 7f 686s], PackageKit 1.6 [579c 24q 21f 362s], Julia Pkg 1.5 [0c 21q 0f 0s], pkgsrc 1.3 [501c 20q 1f 0s], XBPS 1.2 [0c 0q 9f 1194s], Nimble 1.1 [0c 0q 5f 1415s]

## Heisenbug (22)

Scoop 1.9 [0c 0q 1f 0s], Synaptic 1.7 [651c 0q 6f 255s], pkg_add 1.7 [0c 0q 0f 0s], Entropy 1.6 [0c 0q 4f 0s], Cabal 1.5 [104c 0q 0f 0s], DUB 1.3 [0c 0q 0f 744s], FreeBSD pkg 1.2 [0c 0q 0f 0s], OpenBSD ports 1.1 [0c 0q 0f 0s], IPS 1.1 [100c 0q 0f 0s], slackpkg 1.1 [0c 0q 1f 0s], AppGet 1.0 [0c 0q 0f 0s], urpmi 1.0 [90c 0q 2f 0s], installp 1.0 [0c 0q 0f 0s], lix 1.0 [0c 0q 0f 0s], eopkg 0.9 [0c 0q 1f 17s], swupd 0.8 [0c 0q 0f 0s], pkgin 0.8 [0c 0q 1f 0s], Fink 0.7 [133c 0q 0f 0s], Npackd 0.5 [0c 0q 3f 175s], Emdebian Grip 0.2 [26c 0q 1f 0s], eepm 0.0* [0c 0q 3f 76s], stplr 0.0* [0c 0q 2f 0s]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]
