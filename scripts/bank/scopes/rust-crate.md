# Scope: Name a Rust crate
id: rust-crate · by: claude (draft: the owner may veto any line)

A published Rust package, named by its package name as people say it: a library or tool that a Rust project depends on, from the crates.io registry or a project's own sub-crates. The ecosystem spans async runtimes, serialization, web stacks, parsers, error handling, logging, concurrency and data structures. The answer is always the crate as a whole, so an item inside one (a type, trait, macro or feature flag) does not count, and neither does the standard library or Rust's own toolchain.

## Sub-kinds
- async runtimes: tokio, async-std, smol
- serialization: serde, serde_json, bincode, prost
- web frameworks and HTTP: axum, actix-web, rocket, hyper, reqwest
- command-line parsing: clap, structopt, argh
- errors: anyhow, thiserror, eyre
- logging and tracing: log, env_logger, tracing
- parallelism and concurrency: rayon, crossbeam, parking_lot
- randomness: rand, fastrand
- parsing: nom, pest, chumsky
- data structures and numerics: petgraph, ndarray, arrayvec, slab

## In
- Any crate on crates.io, current or retired, named by its package name (hyper, nom, Rayon as the project name).
- Sub-crates that people name separately from their parent (tokio-util, serde_derive).
- `-sys` and other binding crates (openssl-sys, libc).
- A crate by its project name when that is how people say it (Tokio, Rayon).

## Out
- The standard library (std, core, alloc): it is the language's own library, not a crate you pick.
- Rust's tools (cargo, rustup, rustc, clippy): programs you run, not libraries you depend on.
- Items inside a crate: types, traits and functions (Vec, Arc, Future, tokio::spawn).
- Macros and derives (serde's `Serialize` derive, println!, vec!).
- Cargo.toml keys, feature flags and version strings (`serde = "1.0"`, `features = ["derive"]`).
- Language concepts that are not crates (ownership, lifetimes, Pin).

## Examples
- off-by-one: serde, tokio, rand, clap, reqwest
- npe: axum, rayon, thiserror, crossbeam, bincode
- leak: anyhow, hyper, bytes, env_logger, once_cell
- race: async-std, smol, nom, petgraph, parking_lot
- heisenbug: slab, arrayvec, roaring, mio, crossbeam-epoch
