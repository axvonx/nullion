# Scope: Name a build tool
id: build-tool · by: claude (draft: the owner may veto any line)

A program that runs a project's build: it reads a description of the sources, works out what needs rebuilding, and runs the compilers, packagers or other steps that produce the outputs. This covers build systems, generators that write build files for another tool, and build-oriented task runners, in any language and any era. It does not cover the compilers, linkers, package managers or IDEs that a build calls.

## Sub-kinds
- make family: make, GNU make, BSD make, nmake, omake, mk (Plan 9)
- generators: CMake, Meson, Premake, qmake, GYP, the autotools (Autoconf, Automake, Libtool)
- graph and low-level builders: Ninja, Tup, redo, Jam (Perforce's Jam and its descendants)
- hermetic and monorepo builders: Bazel, Buck, Pants, SCons, Waf
- JVM and .NET: Maven, Gradle, Ant, sbt, Leiningen, MSBuild, NAnt
- language-native: Cargo, Dune, Mix, rebar3, Stack
- task runners and bundlers: Rake, Grunt, Gulp, webpack, Rollup, esbuild
- Apple and X11 legacy: xcodebuild, imake, Cons

## In
- Any era or platform: historical and current tools count the same, including Plan 9 and X11 tools.
- A tool counted by the name people use for it (CMake, Gradle), not only by its program name.
- Generators, because they are the tool that drives the build, even though another tool runs the result.
- Bundlers and task runners that build artifacts from source (webpack, Rake).

## Out
- Compilers, assemblers, linkers and interpreters (gcc, clang, ld, rustc, javac, tsc).
- Package managers and dependency installers (apt, pip, npm, yarn, pnpm, Homebrew, Composer), even when they run scripts.
- Build files, configs and their names (Makefile, CMakeLists.txt, pom.xml, build.gradle, BUILD, WORKSPACE, configure scripts).
- Flags, targets and commands (make -j, cmake --build, mvn install).
- CI services and runners (Jenkins, GitHub Actions, Travis CI), and IDE build buttons (Visual Studio, IntelliJ, the Xcode IDE).
- Containers and VM tools (Docker, Dockerfile, Vagrant), linters, test runners (pytest, JUnit, Jest) and version control.

## Examples
- off-by-one: make, cmake, maven, gradle, ant
- npe: ninja, meson, bazel, scons, rake
- leak: automake, jam, pants, buck, xcodebuild
- race: tup, redo, msbuild, premake, nant
- heisenbug: imake, cons, mk, omake, waf
