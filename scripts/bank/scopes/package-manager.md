# Scope: Name a package manager
id: package-manager · by: claude (draft: the owner may veto any line)

A program or system that installs, upgrades, removes and tracks software packages and their dependencies: in an operating system, in a language ecosystem, or across platforms. Named by its program or project name, the way people say it (apt, Homebrew, npm), not by one of its commands.

## Sub-kinds
- Distro and system managers: dpkg, apt, dnf, yum, rpm, zypper, pacman, apk, xbps, slackpkg, installp (AIX), IPS (Solaris `pkg`)
- BSD and ports systems: FreeBSD pkg and Ports, NetBSD pkgsrc and pkgin, OpenBSD pkg_add, MacPorts
- macOS: Homebrew, MacPorts
- Source-based and functional: Gentoo Portage, Nix, Guix, Spack
- Language ecosystems: npm, Yarn, pnpm, pip, Poetry, Cargo, RubyGems, Bundler, Composer, CPAN, Hex, opam
- C and C++ packages: Conan, vcpkg
- Environment managers: conda, mamba
- Universal app packages: Flatpak, Snap
- Windows: winget, Chocolatey, Scoop

## In
- Any system or ecosystem, current or historical, including low-level tools that do the install (dpkg, rpm) as well as their front ends (apt, dnf).
- A manager by its program or project name when that is how people say it.
- Managers that resolve dependencies and install into a shared or per-project location, such as pip or npm.

## Out
- Package formats and archives: .deb, .rpm, wheel, tarball, .apk file. A format is not a manager.
- Subcommands and client binaries: apt-get, emerge, `pip install`, `npm install`, `brew install`. Name the manager.
- Build systems and task runners, even when they fetch dependencies: make, CMake, Bazel, Gradle, Maven, Rake.
- Version managers for interpreters: nvm, pyenv, rbenv, rustup, asdf. They install languages, not packages.
- Registries, mirrors and lockfiles: PyPI, npmjs.org, Docker Hub, package-lock.json.
- Container runtimes and images: Docker, Podman.
- Editor plugin managers: vim-plug, Vundle, lazy.nvim.
- App stores: Mac App Store, Microsoft Store.
- Individual packages and libraries: zlib, lodash, numpy.
- Kernel module loaders: modprobe, insmod.

## Examples
- off-by-one: apt, npm, Homebrew, pip, Cargo
- npe: dnf, zypper, pnpm, Poetry, conda
- leak: rpm, Gentoo Portage, apk, Composer, Spack
- race: xbps, Flatpak, winget, Hex, Conan
- heisenbug: installp, slackpkg, IPS, pkgin, opam
