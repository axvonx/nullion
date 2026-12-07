# Scope: Name a chess engine
id: chess-engine · by: claude (draft: the owner may veto any line)

A chess-playing program or machine that has a Chess Programming Wiki page or a CCRL rating, on any hardware from the 1950s to today: classical alpha-beta engines, neural-network engines, dedicated chess computers and historical machines, and hobby or research engines. The answer is the engine itself, by its program name or project name as people say it (Stockfish, Leela Chess Zero). Websites, GUIs and the tools around engines are not engines.

## Sub-kinds
- classical alpha-beta engines: handcrafted evaluation and search, e.g. Stockfish (classical), Komodo, Fruit, Crafty, GNU Chess, Houdini, Rybka, Ethereal, Berserk
- neural-network engines: learned evaluation or policy, e.g. Leela Chess Zero, AlphaZero, Stockfish NNUE, Allie, Maia
- historical programs and early machines: mainframe-era and pioneering programs, e.g. Kaissa, Turochamp, Mac Hack, Chess 4.x, Los Alamos chess, Bernstein's program
- dedicated hardware and chess machines: purpose-built or commercial machines, e.g. Deep Blue, Belle, Hitech, Deep Thought, Chess Challenger, Mephisto, Fidelity Excel
- hobby, teaching and tiny engines: small open-source or minimalist engines on the wiki or CCRL list, e.g. TSCP, Sunfish, micro-Max, Vice, CPW-Engine, Stockfish-derived forks with their own rating

## Main sources
- Applied machine learning: covers machine-learning chess engines (107 names new to the bank)
- Computer chess: covers early computer chess programs (98 names new to the bank)
- Chess software: lists chess programs including classical engines (69 names new to the bank)
- Chess computers: lists dedicated chess machines (2 names new to the bank)
- Chess engines: lists chess engines directly (1 names new to the bank)

## In
- Engines with a Chess Programming Wiki page or a CCRL rating, current or historical.
- Dedicated chess machines and historical programs that the Chess Programming Wiki documents, even without a CCRL rating.
- Named engine versions that are treated as separate engines on CCRL (Komodo Dragon, Stockfish 16) only as the engine name, not per-build variants.
- An engine by its program name or its project name when that is how people say it (Leela, Lc0, Fritz).

## Out
- Chess websites and servers (Lichess, Chess.com, ICC, FICS).
- GUIs and front ends (Arena, Scid vs. PC, ChessBase, Fritz GUI, CuteChess, SCID).
- Protocols and interfaces (UCI, XBoard/WinBoard, CECP) and tournament tools (Cute Chess CLI, Ordo, BayesElo).
- Opening books, endgame tablebases and datasets (Syzygy, Nalimov, Polyglot books, Lichess database).
- Training frameworks and generic game or ML libraries not specific to chess (TensorFlow, PyTorch, python-chess, Stockfish's fishtest).
- Multi-game engines that merely play chess without a CPW page or CCRL rating (generic general-game-playing systems).
- Human players and chess variants-only engines (Fairy-Stockfish counts only if on CPW or CCRL; Shogi or Go programs do not).
- Per-build or per-hash names and individual match configurations (Stockfish dev-20231001, Deep Blue Game 6 setup).

## Examples
- off-by-one: Stockfish, Deep Blue, Komodo, Fritz, Leela Chess Zero
- npe: Rybka, Houdini, Crafty, GNU Chess, AlphaZero, Fruit
- leak: Belle, Kaissa, Hiarcs, Shredder, Ethereal, Berserk, Turochamp
- race: Mac Hack, Hitech, Deep Thought, Mephisto, Chess Challenger, TSCP, Sunfish
- heisenbug: micro-Max, Vice, Bernstein's program, Los Alamos chess, Maia, Allie
