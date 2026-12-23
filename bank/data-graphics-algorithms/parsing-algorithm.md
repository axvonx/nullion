# Name a parsing algorithm
id: parsing-algorithm · domain: data-graphics-algorithms · status: approved
> Any named algorithm that turns a token stream or string into a syntax tree or recognizes a grammar.

## Off-by-one
- LL parser | LL(1) | LL parsing | LL(1) parser | LL(1) parsing | LL (auto)
- recursive descent parser | recursive descent | recursive descent parsing | descent parsing (auto)
- LR (auto)

## Works on my machine
- Pratt parsing | Pratt parser | Pratt | TDOP | Top-down operator precedence
  note: binding powers from Vaughan Pratt, 1973, the same man who drew the Sun Microsystems logo. you read a blog post about it, didn't you.

## Null pointer exception
- LR parser | LR parsing (auto)
- PEG parsing | PEG parser | Parsing expression grammar (auto)
- CYK algorithm | cyk | Cocke-Younger-Kasami | CYK parser | CKY | CKY parser | CYK parsing | CKY parsing | Cocke-Kasami-Younger algorithm | Cocke-Kasami-Younger | Viterbi parsing (auto)
- simple LR parser | SLR(1) | SLR parser | Simple LR | SLR | SLR parsing | SLR(1) parsing | SLR(k) | Simple LR (SLR) | LR Simple (auto)
- LALR parser | LALR(1) | LALR(1) parser | LALR parsing | LALR | LookAhead LR | LALR(1) parsing | look-ahead, left-to-right, rightmost derivation parser | Lookahead LR parser | DeRemer–Pennello algorithm (auto)
- operator-precedence parser | operator precedence parsing | Operator precedence (auto)
- LL(*) parsing | LL(*) parser | LL star (auto)
- LR(0) parsing | LR(0) parser | LR(0) (auto)
- LL(k) parsing | LL(k) parser | LL(k) (auto)
- LR(k) parsing | LR(k) parser | LR(k) (auto)
- shunting yard algorithm | shunting-yard (auto)
- predictive parsing (auto)
- Predictive parser (auto)

## Memory leak
- Simple precedence parser | Precedence Simple | Wirth-Weber precedence parser (auto)
- Eisner's algorithm | Eisner parsing (auto)
- Parser combinators (auto)

## Race condition
- Marpa | Marpa parser | Marpa algorithm (auto)
- Earley parser | Earley | Earley parsing | Earley algorithm (auto)
- Bounded-context parser (auto)
- Canonical LR(1) parser | Canonical LR (auto)
- GLL | GGLL (auto)
- ALL(*) | basis of ANTLR 4 | Adaptive LL(*) (auto)
- SLL (auto)
- Burke–Fisher error repair (auto)
- Scannerless parsing | lexerless parsing | Scannerless parser (auto)
- Aycock–Horspool algorithm | Aycock–Horspool (auto)
- Graham–Harrison–Ruzzo algorithm (auto)
- LALR(k) (auto)
- Samelson–Bauer algorithm | Bauer-Samelson algorithm (auto)
- head-corner parsing (auto)
- probabilistic CYK | probabilistic CKY (auto)
- A* parsing (auto)
- Chu-Liu/Edmonds algorithm (auto)
- Covington's algorithm (auto)
- SRNGLR | Scannerless right-nulled generalized LR (auto)
- arc-eager parsing (auto)
- arc-standard parsing (auto)

## Heisenbug
- tail recursive parser (auto)
- Pika parsing | Pika parser (auto)
- Unger's parsing method | Unger parser | Unger parsing (auto)
- Valiant's algorithm (auto)
- Frost-Hafiz-Callaghan parsing (auto)
- bounded-context parsing (auto)
- augmented transition network parsing | ATN parsing | ATN parser | ATN (auto)
- Pager's LR(1) algorithm | Pager's method | Pager LR(1) (auto)
- LR-regular parsing | LRR | LRR parsing (auto)
- canonical LR parser | canonical LR(1) | LR(1) parser | CLR | CLR(1) | LR(1) (auto)
- left corner parser | Left corner | Left corner parsing (auto)
- canonical LR(1) parsing | CLR parser | CLR parsing (auto)
- simple precedence parsing | Wirth-Weber precedence parsing (auto)
- GLR parser | GLR | Generalized LR | Tomita parser | Masaru Tomita | Scannerless GLR | Generalized LR parsing | Generalised LR parsing algorithms | SGLR | SDF /SGLR | Scannerless generalized LR parsing | GLR parsing | Generalized LR parser | generalized left-to-right rightmost derivation parser (auto)
- chart parser | chart parsing | Best-first chart parsing (auto)
- recursive ascent parser | recursive ascent parsing | Recursive ascent (auto)
- ALL(*) parsing | ALL(*) parser | Adaptive LL(*) parsing (auto)
- precedence climbing (auto)
- Kasami's algorithm (auto)
- IELR(1) parsing | IELR | IELR(1) parser | Inadequacy elimination LR (auto)
- packrat parser | packrat parsing | Packrat | left-recursive packrat (auto)
- GLL parser | GLL parsing | Generalized LL parser (auto)
- Left-corner chart parser | Chart Left corner (auto)
- Augmented transition network | simulates augmented recursive transition networks | Augmented transition network parser (auto)
- BRNGLR | binarised right-nulled GLR (auto)
- Irons' algorithm (auto)
- LC(k) (auto)
- LL-regular parsing (auto)
- Lang's algorithm (auto)
- Leo's algorithm (auto)
- RNGLR | right-nulled GLR (auto)
- SLL(k) (auto)
- Sakai's algorithm (auto)
- mixed strategy precedence parsing | mixed strategy precedence (auto)
- recursive ascent-descent parsing | recursive ascent-descent (auto)
- weak precedence parsing (auto)
- Bounded right context parsing | BRC parsing (auto)
- Floyd-Evans productions (auto)
- Lane tracing (auto)
- NQLALR | Not quite LALR (auto)
- Parsing with zippers (auto)
- RIGLR | Right-inside generalized LR (auto)
- Stolcke's algorithm (auto)
- arc-hybrid parsing (auto)
- easy-first parsing (auto)

## Bit Flip
- parsing with derivatives | Derivative parsing | Brzozowski derivative parsing
  note: Matt Might and David Darais extended Brzozowski's 1964 regular-expression derivatives to context-free grammars and first posted the work in 2010 under the provocative title "Yacc is dead"; it became the 2011 ICFP functional pearl "Parsing with Derivatives".

## Inbox
- PEG (parsing expression grammar) | PEG (suggested: leak)
- Data-oriented parsing (suggested: heisenbug)
- Monadic parsing (suggested: leak)
- Parser combinator | Combinator (suggested: race)
- LALR (look-ahead LR) | Look-ahead (suggested: leak)
