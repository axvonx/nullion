# Scope: Name a bytecode virtual machine
id: process-vm · by: claude (draft: the owner may veto any line)

A named program, runtime or specified abstract machine that executes programs compiled to a compact, portable instruction set (bytecode) rather than native machine code or source text. It may be stack-based or register-based, interpreted or JIT-assisted, in production, embedded, educational-but-named or historical, and from any language ecosystem. Players name the VM by its implementation or project name (CPython, HotSpot, V8's Ignition) or by the specified machine when that is how people say it (JVM, CLR, EVM).

## Sub-kinds
- managed-platform VMs: JVM and its implementations (HotSpot, OpenJ9, GraalVM), CLR/CoreCLR, Mono, Dalvik, ART
- scripting-language VMs: CPython, PyPy, YARV, Lua, LuaJIT, Zend Engine, HHVM, Guile VM, Emacs Lisp bytecode, Tcl, MoarVM, Parrot
- JavaScript engine interpreters: V8 Ignition, JavaScriptCore LLInt, SpiderMonkey, QuickJS, Hermes, Duktape, Rhino
- functional and dynamic-language VMs: BEAM, OCaml's ocamlrun (ZINC), GHCi bytecode interpreter, Racket BC, Squeak/Pharo (Cog), Self, Smalltalk-80
- WebAssembly: the Wasm abstract machine and runtimes that execute it (wasm3, wasmi, WAMR, wasmtime, wasmer)
- in-kernel and packet-filter VMs: eBPF, classic BPF, uBPF
- smart-contract VMs: EVM, Solana sBPF, Move VM, Algorand AVM
- embedded and small-footprint VMs: MicroPython, Espruino, Java Card VM, Wren, Squirrel
- game, fantasy and historical VMs: Z-machine, Glulx, SCUMM, CHIP-8, UCSD p-machine, Dis (Inferno), Flash's AVM2/Tamarin

## In
- Any VM whose programs are compiled to a bytecode or similar compact instruction set, current or historical.
- Both the specification and its implementations when each has its own name (JVM, HotSpot, OpenJ9).
- Forks and independent reimplementations with their own project name (PyPy, LuaJIT, Dalvik).
- VMs embedded in a larger program or kernel (Ignition in V8, eBPF in Linux).
- JIT-assisted VMs, provided they execute bytecode at some tier.
- The VM by the name people use, or the language's name meaning its reference VM (see Rulings).

## Out
- System virtual machines and hypervisors: VirtualBox, VMware, KVM, Xen, Hyper-V.
- Containers and sandboxes (Docker, gVisor, Firecracker): they run native code.
- Hardware and CPU emulators: QEMU TCG, Bochs, MAME, 6502 emulators. They interpret a real ISA, not a bytecode.
- Languages as such (a spec or a grammar), compilers and file formats instead of the VM: javac, Cython, .class, .pyc.
- Individual opcodes or instructions (INVOKEVIRTUAL, LOAD_FAST) and VM flags or API calls (-Xmx, Py_Initialize).
- AST-walking interpreters with no bytecode stage (Ruby 1.8 MRI, V8's pre-Ignition full-codegen).
- IRs and shader ISAs that are not run by a VM (LLVM IR, SPIR-V, DXIL).
- Regex engines, even bytecode-based ones (RE2, PCRE2), unless their docs call them a VM.
- One-off or tutorial VMs with no project name, and versions of a named VM (Python 3.11, JDK 21).

## Rulings
- 2026-12-14 · a bare language name means its reference VM: "java" is the JVM, "ruby" YARV, "erlang" BEAM, "python" CPython (the matcher already accepts these through the entries' "<language> virtual machine" aliases) · by: owner (pin bank-free-queue item 11, GitHub #5)

## Examples
- off-by-one: JVM, CPython, Lua, BEAM, CLR
- npe: V8, HotSpot, Dalvik, YARV, WebAssembly
- leak: LuaJIT, PyPy, eBPF, Zend Engine, Mono, EVM
- race: Hermes, OpenJ9, QuickJS, MicroPython, wasm3, Z-machine
- heisenbug: Parrot, Dis, Glulx, Tamarin, ocamlrun, Java Card VM
