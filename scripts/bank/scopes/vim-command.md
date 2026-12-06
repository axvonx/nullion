# Scope: Name a Vim command
id: vim-command · by: claude (draft: the owner may veto any line)

A command built into Vim (or Neovim where it shares Vim's documentation) that a user types in normal mode or at the colon prompt: a normal-mode command, an operator, a motion, or an Ex command, written as Vim's own help (`:help`) writes it. Insert-mode keys, options, plugins and user-defined mappings are not commands in this sense.

## Sub-kinds
- operators: normal-mode commands that act on a motion or selection (d, y, c, >, <, gq, g~, gu, gU, !, =).
- motions: commands that move the cursor and can follow an operator (w, b, e, 0, $, gg, G, %, f, t, }, H, M, L).
- text-object selections: commands used after an operator or in Visual mode (iw, aw, ip, a", it, i().
- normal-mode actions: single or composite commands that edit, repeat, undo, or change mode (dd, yy, p, u, ., ZZ, ZQ, J, ~, q, @, ciw, zf).
- Ex commands: colon commands (:w, :q, :wq, :s, :g, :normal, :earlier, :later, :set, :bufdo, :vsplit).
- window, tab and buffer commands: Ctrl-W commands and their Ex counterparts (CTRL-W s, CTRL-W v, :tabnew, :bnext, :split).
- marks, registers and jumps: commands that set or use them (m, `, ', "ayy, CTRL-O, CTRL-I, :marks, :jumps).
- folding, search and tag commands: zf, zo, zc, /, ?, n, N, *, CTRL-], :tag, :cscope.

## In
- A command named as Vim's documentation writes it (dd, :wq, CTRL-W s, gg).
- Operator+motion and operator+text-object combinations that the docs treat as named examples (ciw, dap, yy, dd).
- Ex commands with or without the leading colon, and by their documented abbreviation or full name (:s, :substitute; :wq).
- Vim's own built-in commands for Vim's default behaviour, including Visual-mode commands (v, V, CTRL-V, o).
- Commands that shipped with Vim's bundled runtime, such as `:Man`, `:Explore` (netrw) and `:TOhtml`, when `:help` documents them.

## Out
- Plugins and their commands (fugitive's :Git, NERDTree, vim-surround's ys).
- Options and their setters as such (`'number'`, `'tabstop'`): `:set` is a command, the option is not.
- User-defined key mappings, abbreviations and user commands (`:map`, `:command` definitions, leader shortcuts).
- Insert-mode and command-line editing keys (CTRL-N, CTRL-W in Insert mode, CTRL-R).
- Vimscript functions, built-in variables and syntax groups (`getline()`, `v:count`, `:highlight` group names).
- Shell commands and other editors' commands (Emacs `M-x`, `sed`, `ed`, Neovim-only `:lua` additions not in Vim's docs).
- Command-line flags and settings (`vim -u NONE`, `.vimrc` lines).
- Unbounded keystroke strings with arbitrary counts or arguments (`d3w`, `:%s/a/b/g`): name the command, not one invocation.

## Examples
- off-by-one: dd, yy, :wq, gg, p
- npe: ciw, ZZ, :s, :g, u
- leak: gq, :normal, CTRL-O, zf, :earlier
- race: g~, :bufdo, CTRL-W v, :TOhtml, gv
- heisenbug: :later, g?, :cscope, :Explore, gJ
