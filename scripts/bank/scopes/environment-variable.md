# Scope: Name an environment variable
id: environment-variable · by: claude (draft: the owner may veto any line)

A named variable in a process's environment that an operating system, shell, C library, dynamic loader or common toolchain reads or sets, and that is documented in POSIX, man pages or vendor docs (Windows included). The name itself is the answer (PATH, LD_PRELOAD, TZ), whether written bare or in a shell's notation ($HOME, %APPDATA%). Application-specific configuration variables do not count.

## Sub-kinds
- POSIX and shell basics: variables standardised by POSIX or set by shells (PATH, HOME, USER, SHELL, PWD, OLDPWD, IFS, PS1, TERM, LANG, EDITOR).
- Locale and time: variables read by the C library to pick locale or zone (LC_ALL, LC_CTYPE, LANG, TZ, TZDIR, NLSPATH).
- Dynamic loader and libc: variables read by ld.so, dyld and libc (LD_LIBRARY_PATH, LD_PRELOAD, DYLD_LIBRARY_PATH, MALLOC_ARENA_MAX, MALLOC_CHECK_, LD_DEBUG).
- Toolchain: variables read by common compilers, linkers and build tools (CC, CFLAGS, LDFLAGS, CPATH, LIBRARY_PATH, SOURCE_DATE_EPOCH, MAKEFLAGS, PKG_CONFIG_PATH).
- Runtime and language environment: variables read by common language runtimes and package tooling (PYTHONPATH, JAVA_HOME, CLASSPATH, GOPATH, NODE_PATH).
- Session and desktop: variables set by login, display and session software (DISPLAY, XDG_RUNTIME_DIR, XDG_CONFIG_HOME, SSH_AUTH_SOCK, TMPDIR, LOGNAME).
- Windows: variables documented for Windows and cmd (%APPDATA%, %USERPROFILE%, %SystemRoot%, %PATHEXT%, %COMSPEC%, %TEMP%).

## In
- Variables from any OS or shell: Linux, macOS, BSD, Windows, historical Unix.
- Variables documented in POSIX, man pages, or the official docs of an OS, shell, libc or mainstream toolchain.
- Bare name, `$NAME` and `%NAME%` forms of the same variable count as one answer.
- Variables read by a widely used toolchain or runtime (gcc, make, Python, Java, Go, Node) when the docs list them.

## Out
- Application-specific config variables (NGINX_HOST, POSTGRES_PASSWORD, AWS_ACCESS_KEY_ID, a project's own FOO_DEBUG).
- Shell variables that are not exported and only exist inside a script (i, tmp, count).
- Per-user or one-off values (the value of PATH, a particular home directory).
- Commands that read or change variables (env, printenv, export, setenv, set).
- Shell options, shell builtins, and config file names (.bashrc, /etc/environment, set -e).
- Registry keys and kernel parameters (sysctl names, HKEY_* paths).
- Command-line flags and config symbols (CFLAGS contents such as -O2, ./configure options).

## Examples
- off-by-one: PATH, HOME, USER, SHELL, TERM
- npe: LD_LIBRARY_PATH, TZ, LANG, EDITOR, TMPDIR
- leak: LD_PRELOAD, LC_ALL, DISPLAY, PYTHONPATH, JAVA_HOME
- race: SOURCE_DATE_EPOCH, MALLOC_ARENA_MAX, XDG_RUNTIME_DIR, PKG_CONFIG_PATH, %PATHEXT%
- heisenbug: MALLOC_CHECK_, DYLD_INSERT_LIBRARIES, NLSPATH, TZDIR, LD_BIND_NOW
