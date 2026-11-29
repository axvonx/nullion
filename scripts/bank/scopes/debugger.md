# Scope: Name a debugger
id: debugger · by: claude (draft: the owner may veto any line)

A program that lets a person run, pause, step through, and inspect another program's state, at the source level or in machine code, on any platform: Unix and Linux, Windows, macOS, mainframes, embedded targets, kernels, browsers and scripting runtimes, historical systems included. Counts the debugger by its own name or its project name when that is how people say it. Does not count the act of debugging, debug builds, or print statements.

## Sub-kinds
- source-level debuggers: gdb, lldb, pdb, jdb, Delve, dbx
- Windows and binary debuggers: WinDbg, x64dbg, OllyDbg, Immunity Debugger, SoftICE, Turbo Debugger
- graphical front ends with their own name: DDD (over gdb), Insight
- kernel and firmware debuggers: kdb, kgdb, xmon, MacsBug, Lauterbach TRACE32
- web and scripting debuggers: Firebug, Xdebug, Venkman (Mozilla's JavaScript debugger)
- record-and-replay and reverse debuggers: rr, Pernosco, UndoDB
- parallel and commercial debuggers: TotalView, Allinea DDT, Intel Inspector's debugger
- historical and classic debuggers: Sourcer, mdb (Solaris modular debugger), ADB (Apple's 68k debugger), Borland Turbo Debugger

## In
- Any debugger from any era or platform, named as a debugger: a standalone program, a kernel or firmware debugger, or a debugger extension with its own name.
- Debuggers known by a project name when that is how people say it (DDD, Venkman).
- Debugger backends named in their own right (gdb as a backend counts as gdb).

## Out
- IDEs and editors as a whole: Visual Studio, Eclipse, IntelliJ, VS Code. Their debuggers count only under their own name (Visual Studio's debugger is not a name).
- Tracers and system-call monitors: strace, ltrace, DTrace, ftrace, Wireshark.
- Sanitizers, memory checkers and profilers: Valgrind, AddressSanitizer, gprof, perf.
- Disassemblers and decompilers that do not run code: IDA Pro, Ghidra, objdump.
- Commands, keystrokes and API calls: break, step, ptrace, PTRACE_ATTACH, the `-g` flag.
- Debug formats and symbol files: DWARF, PDB, .dSYM.
- Generic phrases: "print debugger", "the debugger", "a debugger".

## Examples
- off-by-one: gdb, lldb, pdb, jdb, Delve
- npe: WinDbg, ddd, Xdebug, OllyDbg, Firebug
- leak: Turbo Debugger, SoftICE, dbx, Immunity Debugger, Venkman
- race: rr, Pernosco, TotalView, Allinea DDT, UndoDB
- heisenbug: kdb, kgdb, xmon, MacsBug, Sourcer
