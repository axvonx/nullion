# Scoring: package-manager (Name a package manager)

225 answers (Bit Flip and Works on my machine left out); 20 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (1%) | 2 | 0 |
| npe | 37 (16%) | 35 | 0 |
| leak | 36 (16%) | 32 | 0 |
| race | 18 (8%) | 68 | 0 |
| heisenbug | 132 (59%) | 88 | 0 |

Same tier as today: 145/225 (64%).

## Off-by-one (2)

npm 5.3 [0c 0q 0f 0s 0p], pip 4.9 [2912c 23930q 0f 10331s 26p]

## Null pointer exception (37)

apt 4.4 [5072c 6155q 0f 0s 0p], Yarn 4.1 [581c 4133q 37f 41458s 0p], pacman 3.8 [0c 736q 0f 0s 0p], Homebrew 3.6 [3824c 7592q 1f 50469s 22p], rpm 3.4 [3547c 0q 0f 596s 0p], Cargo 3.2 [0c 0q 11f 0s 0p], yum 3.1 [1610c 0q 0f 135s 1p], Conda 3.1 [1074c 8169q 7f 7563s 445p], Bundler 3.0 [0c 0q 0f 0s 0p], Snap 3.0 [3647c 0q 14f 0s 40p], NuGet 3.0 [1254c 11835q 16f 1s 279p], dpkg 2.9 [1385c 1733q 30f 0s 153p], RubyGems 2.9 [1060c 17134q 13f 3996s 385p], Composer 2.7 [421c 0q 25f 29594s 16p], dnf 2.6 [2845c 5q 14f 485s 8p], Helm 2.6 [555c 0q 0f 0s 0p], aptitude 2.6 [369c 0q 5f 0s 0p], apk 2.5 [0c 103q 10f 224s 0p], Flatpak 2.4 [4907c 357q 32f 0s 996p], winget 2.4 [2346c 62q 2f 26652s 221p], Pipenv 2.4 [0c 1339q 15f 25020s 117p], Go modules 2.4 [0c 592q 0f 0s 82p], Chocolatey 2.4 [1427c 801q 1f 11579s 0p], pnpm 2.3 [0c 468q 31f 37174s 555p], nix 2.3 [0c 0q 0f 18093s 0p], Poetry 2.3 [0c 1268q 26f 34314s 0p], CPAN 2.3 [305c 1311q 0f 0s 0p], mamba 2.1 [0c 7q 5f 8135s 0p], Bun 2.1 [8454c 0q 0f 97076s 21p], Conan 2.1 [0c 726q 15f 9567s 0p], Windows Installer 2.0 [3613c 9502q 1f 0s 104p], Hex 2.0* [0c 0q 0f 0s 0p], vgo 2.0* [0c 0q 0f 0s 0p], CocoaPods 2.0 [163c 9580q 2f 14830s 48p]^, pixi 1.8 [0c 1028q 10f 8025s 0p]^, vcpkg 1.6 [276c 659q 10f 27651s 99p]^, uv 1.4 [0c 0q 0f 93147s 0p]^

## Memory leak (36)

dep 1.9 [0c 0q 0f 12717s 1p], Zypper 1.8 [482c 69q 8f 497s 30p], EasyInstall 1.8 [0c 774q 0f 0s 2p], yay 1.8 [0c 0q 0f 13877s 0p], MacPorts 1.8 [855c 1369q 3f 0s 185p], SwiftPM 1.7 [0c 1268q 1f 0s 38p], pipx 1.7 [0c 53q 32f 0s 171p], Carthage 1.6 [0c 476q 2f 15139s 0p], FreeBSD Ports 1.6 [429c 35q 0f 0s 41p], Ansible Galaxy 1.5 [0c 152q 0f 0s 10p], Cydia 1.5 [5429c 281q 0f 0s 49p], opam 1.5 [0c 292q 28f 1391s 42p], MSYS2 1.5 [0c 1084q 4f 1410s 91p], Pub 1.5 [0c 1152q 0f 0s 0p], Spack 1.5 [0c 0q 6f 5183s 0p], F-Droid 1.5 [0c 19q 1f 0s 1245p], OneGet 1.4 [0c 3580q 1f 0s 0p], yaourt 1.3 [0c 35q 0f 0s 5p], LuaRocks 1.3 [0c 220q 38f 3758s 53p], jspm 1.3 [0c 546q 0f 0s 4p], Berkshelf 1.2 [0c 224q 0f 0s 0p], PlatformIO 1.2 [0c 371q 10f 9728s 79p], Guix 1.1 [5041c 81q 7f 0s 401p], Paket 1.1 [0c 92q 3f 0s 0p], rebar3 1.1 [0c 113q 23f 1824s 10p], clib 1.0* [0c 10q 10f 5150s 0p], PDM 1.0* [0c 0q 0f 8751s 0p], govendor 1.0* [0c 56q 2f 0s 0p], Web Platform Installer 1.0 [114c 156q 2f 0s 1p], Rye 0.9 [0c 0q 0f 14145s 0p], Haxelib 0.8 [0c 69q 0f 0s 1p], opkg 0.8 [0c 79q 8f 0s 14p], Quicklisp 0.7 [0c 166q 2f 0s 38p], pkgx 0.6 [0c 0q 2f 9949s 4p], Biicode 0.6 [0c 43q 1f 0s 0p], Shards 0.5 [0c 1676q 10f 797s 0p]

## Race condition (18)

Ninite 1.8 [1951c 4q 0f 0s 10p], pkg_add 1.7 [0c 0q 0f 0s 19p], Portage 1.7 [1536c 0q 7f 686s 10p], PackageKit 1.6 [579c 24q 21f 362s 5p], apm 1.6 [0c 0q 0f 4546s 0p], Julia Pkg 1.5 [0c 21q 0f 0s 1p], Cask 1.5 [0c 0q 6f 1327s 23p], pkgsrc 1.3 [501c 20q 1f 0s 67p], XBPS 1.2 [0c 0q 9f 1194s 12p], APT-RPM 1.2 [235c 0q 0f 0s 19p], Nimble 1.1 [0c 0q 5f 1415s 0p], CPM 0.8 [0c 0q 2f 4183s 1p], raco 0.8 [0c 24q 0f 0s 0p], ipkg 0.8 [0c 14q 1f 0s 0p], Aura 0.7 [0c 0q 1f 1921s 0p], main.actor 0.7 [0c 19q 0f 0s 0p], MoonBit 0.3 [0c 0q 1f 0s 43p], Librarian-puppet 0.0* [0c 20q 1f 0s 0p]

## Heisenbug (132)

pacaur 1.9 [0c 0q 1f 0s 1p], Scoop 1.9 [0c 0q 1f 0s 0p], nala 1.9 [0c 0q 3f 0s 0p], Mix 1.9 [0c 0q 0f 0s 7p], Bower 1.8 [0c 0q 0f 0s 0p], PEAR 1.8 [0c 0q 5f 0s 0p], Munki 1.8 [75c 0q 1f 0s 0p], dselect 1.8 [0c 0q 0f 0s 6p], Synaptic 1.7 [651c 0q 6f 255s 0p], akku 1.6 [0c 0q 6f 0s 0p], Entropy 1.6 [0c 0q 4f 0s 0p], OPM 1.6 [0c 0q 0f 0s 0p], pkgman 1.4 [0c 0q 0f 0s 1p], PPM 1.4 [0c 0q 0f 6s 0p], dports 1.4 [0c 0q 0f 0s 0p], Unity Package Manager 1.3 [0c 0q 0f 0s 0p], DUB 1.3 [0c 0q 0f 744s 0p], Rpmdrake 1.3 [0c 0q 1f 0s 1p], portupgrade 1.2 [0c 0q 1f 0s 1p], Apache Ivy 1.2 [0c 0q 18f 80s 0p], Pamac 1.2 [0c 0q 1f 370s 4p], ZYpp 1.2 [0c 0q 0f 0s 1p], paru 1.2 [0c 0q 0f 0s 0p], Trizen 1.2 [0c 0q 1f 821s 0p], Aqua 1.2 [0c 0q 0f 0s 4p], PETget 1.2 [0c 0q 0f 0s 0p], tlmgr 1.2 [0c 5q 0f 0s 4p], FreeBSD pkg 1.2 [0c 0q 0f 0s 1p], sbopkg 1.1 [0c 0q 0f 0s 1p], up2date 1.1 [0c 5q 1f 0s 12p], OpenBSD ports 1.1 [0c 0q 0f 0s 16p], zef 1.1 [0c 0q 0f 225s 0p], Enstaller 1.1 [0c 0q 0f 0s 0p], XPM 1.1 [0c 0q 0f 0s 0p], IPS 1.1 [100c 0q 0f 0s 0p], DPM 1.1 [0c 0q 0f 0s 0p], CPPAN 1.1 [0c 0q 0f 0s 0p], pkgutils 1.1 [0c 0q 0f 0s 0p], slackpkg 1.1 [0c 0q 1f 0s 1p], bpkg 1.1 [0c 0q 0f 0s 0p], deps.clj 1.1 [0c 0q 0f 0s 0p], portmaster 1.0 [0c 0q 0f 0s 0p], vlt 1.0 [0c 0q 0f 0s 0p], AppGet 1.0 [0c 0q 0f 0s 0p], M23 software distribution system 1.0 [0c 0q 0f 0s 0p], urpmi 1.0 [90c 0q 2f 0s 4p], pikaur 1.0 [0c 0q 1f 0s 3p], installp 1.0 [0c 0q 0f 0s 0p], basher 1.0* [0c 0q 0f 0s 0p], Devbox 1.0 [0c 0q 3f 0s 0p], lix 1.0 [0c 0q 0f 0s 0p], rosdep 1.0 [0c 0q 3f 94s 2p], tdnf 0.9 [0c 0q 1f 0s 1p], VPM 0.9 [0c 0q 0f 0s 0p], slapt-get 0.9 [95c 0q 3f 46s 1p], eopkg 0.9 [0c 0q 1f 17s 0p], jpm 0.9 [0c 0q 0f 105s 0p], KISS 0.9 [0c 0q 0f 0s 0p], EasyBuild 0.9 [0c 0q 2f 0s 6p], Racket Packages 0.9 [0c 0q 0f 0s 2p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
