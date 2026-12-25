# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: book, textbook, programming, computer science, software.

## cs-book

118 candidates; 58 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Refactoring | 3 | 528 | 636 | 0.94 | off-by-one | counts | npe | — |
| The C Programming Language | 18 | 39 | 55 | 0.85 | npe | counts | off-by-one | — |
| The C++ Programming Language | 18 | 39 | 55 | 0.85 | npe | counts | npe | — |
| Design Patterns | 0 | 376 | 244 | 0.80 | npe | counts | off-by-one | — |
| Perceptrons ⚠ counts said npe | 0 | 33 | 186 | 0.72 | race | judge (override) | race | — |
| Code Complete | 0 | 16 | 252 | 0.67 | npe | counts | npe | — |
| AntiPatterns ⚠ counts said npe | 0 | 62 | 28 | 0.64 | race | judge (override) | race | — |
| Unifying Theories of Programming ⚠ counts said leak | 0 | 43 | 13 | 0.56 | heisenbug | judge (override) | heisenbug | — |
| Code Reading | 1 | 15 | 15 | 0.54 | leak | counts | race | — |
| The Art of Computer Programming ⚠ counts said leak | 0 | 15 | 14 | 0.46 | off-by-one | judge (override) | off-by-one | — |
| The Practice of Programming | 6 | 3 | 4 | 0.45 | race | judge | race | — |
| Modern Operating Systems | 0 | 2 | 23 | 0.34 | leak | counts | leak | — |
| Clean Code ⚠ counts said leak | 0 | 3 | 15 | 0.34 | off-by-one | judge (override) | off-by-one | — |
| Pattern-Oriented Software Architecture | 0 | 6 | 5 | 0.32 | race | judge | race | — |
| On Lisp | 0 | 10 | 1 | 0.28 | race | counts | race | — |
| Structure and Interpretation of Computer Programs | 0 | 6 | 2 | 0.27 | npe | judge | npe | — |
| Introduction to Algorithms | 0 | 2 | 7 | 0.26 | npe | judge | npe | — |
| Types and Programming Languages | 0 | 4 | 3 | 0.26 | race | judge | race | — |
| Essentials of Programming Languages | 0 | 5 | 1 | 0.22 | race | judge | race | — |
| Turtle Geometry | 0 | 5 | 1 | 0.22 | heisenbug | judge | heisenbug | — |
| Introduction to the Theory of Computation | 0 | 3 | 2 | 0.21 | leak | judge | leak | — |
| Quantum Computation and Quantum Information | 0 | 1 | 5 | 0.20 | race | judge | race | — |
| Quantum Supremacy | 0 | 0 | 14 | 0.20 | heisenbug | counts | heisenbug | — |
| Programming Perl | 0 | 6 | 0 | 0.19 | npe | judge | npe | — |
| How to Design Programs | 0 | 2 | 2 | 0.19 | race | judge | race | — |
| A New Kind of Science | 0 | 3 | 1 | 0.18 | leak | judge | leak | — |
| Numerical Recipes | 0 | 3 | 1 | 0.18 | leak | judge | leak | — |
| The Elements of Programming Style | 0 | 5 | 0 | 0.17 | race | judge | race | — |
| Real World Haskell | 0 | 1 | 3 | 0.17 | leak | judge | leak | — |
| Computers and Intractability | 0 | 0 | 8 | 0.16 | race | judge | race | — |
| Object-Oriented Software Construction | 0 | 4 | 0 | 0.16 | race | judge | race | — |
| The Unix System | 0 | 4 | 0 | 0.16 | heisenbug | judge | heisenbug | — |
| Enterprise Integration Patterns | 0 | 1 | 2 | 0.15 | race | judge | race | — |
| The Mythical Man-Month | 0 | 1 | 2 | 0.15 | npe | judge | npe | — |
| Concepts, Techniques, and Models of Computer Programming | 0 | 3 | 0 | 0.13 | heisenbug | judge | heisenbug | — |
| Object-Oriented Programming in Common Lisp | 0 | 3 | 0 | 0.13 | heisenbug | judge | heisenbug | — |
| Concrete Mathematics | 0 | 3 | 0 | 0.13 | race | judge | race | — |
| Artificial Minds | 0 | 1 | 1 | 0.12 | heisenbug | judge | heisenbug | — |
| The Cathedral and the Bazaar | 0 | 1 | 1 | 0.12 | leak | judge | leak | — |
| The Alignment Problem | 0 | 0 | 4 | 0.12 | race | judge | race | — |
| Advanced Perl Programming | 0 | 2 | 0 | 0.11 | race | judge | race | — |
| Advanced Programming in the Unix Environment | 0 | 2 | 0 | 0.11 | leak | judge | leak | — |
| Programming Languages: History and Fundamentals | 0 | 2 | 0 | 0.11 | heisenbug | judge | heisenbug | — |
| Programming Ruby | 0 | 2 | 0 | 0.11 | leak | judge | leak | — |
| The AWK Programming Language | 0 | 2 | 0 | 0.11 | leak | judge | leak | — |
| The Pragmatic Programmer | 0 | 2 | 0 | 0.11 | npe | judge | npe | — |
| Peopleware: Productive Projects and Teams | 0 | 2 | 0 | 0.11 | race | judge | race | — |
| Computer Organization and Design | 0 | 2 | 0 | 0.11 | leak | judge | leak | — |
| Hacker's Delight | 0 | 0 | 2 | 0.08 | leak | judge | leak | — |
| A Commentary on the UNIX Operating System | 1 | 0 | 0 | 0.07 | womm | pin | heisenbug | — |
| Learning Perl | 0 | 1 | 0 | 0.07 | leak | judge | leak | — |
| Paradigms of AI Programming | 0 | 1 | 0 | 0.07 | race | judge | race | — |
| Programming Languages: Application and Interpretation | 0 | 1 | 0 | 0.07 | race | judge | race | — |
| The Unix Programming Environment | 0 | 1 | 0 | 0.07 | race | judge | race | — |
| Operating System Concepts | 0 | 1 | 0 | 0.07 | leak | judge | leak | — |
| The B-Book | 0 | 1 | 0 | 0.07 | heisenbug | judge | heisenbug | — |
| The Wiki Way | 0 | 1 | 0 | 0.07 | heisenbug | judge | heisenbug | — |
| Artificial Intelligence: A Modern Approach | 0 | 1 | 0 | 0.07 | leak | judge | leak | — |
| Modern C++ Design | 0 | 0 | 1 | 0.05 | race | judge | race | — |
| Calendrical Calculations | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| Human Compatible | 0 | 0 | 1 | 0.05 | race | judge | race | — |
| Introduction to Automata Theory, Languages, and Computation | 0 | 0 | 1 | 0.05 | race | judge | race | — |
| Principles of Model Checking | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| Society of Mind | 0 | 0 | 1 | 0.05 | race | judge | race | — |
| Algorithms + Data Structures = Programs ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| C Traps and Pitfalls ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| C: The Complete Reference ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Code: The Hidden Language of Computer Hardware and Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Coders at Work ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Common Lisp the Language ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Core Python Programming ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Effective Perl Programming ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Higher-Order Perl ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Intermediate Perl ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Learn BASIC Now ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Perl Cookbook ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Practical Common Lisp ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Programmers at Work ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Programming the Z80 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| The Art of Unix Programming ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| The Design of an Optimizing Compiler ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| The Linux Programming Interface ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| The Preparation of Programs for an Electronic Digital Computer | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| Thinking in Java ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Why's (poignant) Guide to Ruby ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| AI Snake Oil ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Absolute OpenBSD ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Algorithms Unlocked ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Artificial Intelligence: A Guide for Thinking Humans ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Artificial Reality ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Compilers: Principles, Techniques, and Tools ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Computer Graphics: Principles and Practice ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Data Science and Predictive Analytics ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Firewalls and Internet Security ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Hacking: The Art of Exploitation ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Handbook of Automated Reasoning ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| How to Solve it by Computer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| In the Beginning... Was the Command Line ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Jewels of Stringology ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Operating Systems: Design and Implementation ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Principles of Compiler Design ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Reversing: Secrets of Reverse Engineering ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Rise and Resurrection of the American Programmer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| The Emotion Machine ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| The Hacker's Handbook ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| The Master Algorithm ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| The Oracle J2EE Companion ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| The Pattern on the Stone ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| The Rootkit Arsenal ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| The Tao of Programming ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| The Visualization Handbook ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Walls and Mirrors ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| You Look Like a Thing and I Love You ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Inside Macintosh ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| TCP/IP Illustrated ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Quantum Computing Since Democritus ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Artificial Unintelligence: How Computers Misunderstand the World ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Gödel, Escher, Bach ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): The Art of Computer Programming (counts said leak, now off-by-one), AntiPatterns (counts said npe, now race), Perceptrons (counts said npe, now race), Unifying Theories of Programming (counts said leak, now heisenbug), Clean Code (counts said leak, now off-by-one)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## cs-book
_Name a famous book about computer science or programming_

Works on my machine:
- [ ] Structure and Interpretation of Computer Programs
- [ ] Compilers: Principles, Techniques, and Tools
- [ ] The Mythical Man-Month
- [ ] Gödel, Escher, Bach
- [ ] other: 

Bit Flip:
- [ ] The Preparation of Programs for an Electronic Digital Computer
- [ ] A Commentary on the UNIX Operating System
- [ ] Why's (poignant) Guide to Ruby
- [ ] Jewels of Stringology
- [ ] Calendrical Calculations
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 51 |
| harvest | done | 0 |
| filter | done | 128 |
| compare | done | 0 |
| escalate | done | 11 |
| merge | done | 47 |
| aliases | done | 27 |
| recall | failed | 84 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## cs-book
_Name a famous book about computer science or programming_

Works on my machine:
- [ ] Structure and Interpretation of Computer Programs
- [ ] Compilers: Principles, Techniques, and Tools
- [ ] The Mythical Man-Month
- [ ] Gödel, Escher, Bach
- [ ] other: 

Bit Flip:
- [ ] The Preparation of Programs for an Electronic Digital Computer
- [ ] A Commentary on the UNIX Operating System
- [ ] Why's (poignant) Guide to Ruby
- [ ] Jewels of Stringology
- [ ] Calendrical Calculations
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 51 |
| harvest | done | 0 |
| filter | done | 128 |
| compare | done | 0 |
| escalate | done | 11 |
| merge | done | 47 |
| aliases | done | 27 |
| recall | failed | 23 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-25 11:44 UTC (Sonnet; its 67 unsure to Opus, which answered 61; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (11): A Discipline of Programming, The Annotated Turing, The Design of the UNIX Operating System, Superintelligence: Paths, Dangers, Strategies, Computer Power and Human Reason, Cybernetics: Or Control and Communication in the Animal and the Machine, The Elements of Computing Systems, Algorithms to Live By, Computer Lib/Dream Machines, The Computer and the Brain, Fluid Concepts and Creative Analogies.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/cs-book.md: 58.
- Left for you in the Inbox: 6 (6 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 15:03 UTC (Sonnet; its 2 unsure to Opus, which answered 2; precision check 9/10; flagged (rejected): Scrum: The Art of Doing Twice the Work in Half the Time (Sutherland's book is real, but it is a general business and management book, not mainly about CS, programming or software engineering.))

- Accepted into their suggested tiers as (auto), no source names them (65): The Science of Programming, Data Structures and Algorithms, The Design and Analysis of Computer Algorithms, Information Theory, Inference, and Learning Algorithms, Purely Functional Data Structures, Computability and Logic, Computer Networks, Engineering a Compiler, Modern Compiler Implementation in ML, Advanced Compiler Design and Implementation, Computer Networking: A Top-Down Approach, Structured Computer Organization, The Design and Implementation of the FreeBSD Operating System, Linux Device Drivers, Understanding the Linux Kernel, Operating Systems: Three Easy Pieces, Windows Internals, Pattern Recognition and Machine Learning, The Elements of Statistical Learning, Reinforcement Learning: An Introduction, Computers and Thought, Computer Vision: Algorithms and Applications, What Computers Can't Do, Learning Python, The Java Programming Language, The Go Programming Language, The Little Schemer, Learn You a Haskell for Great Good!, Land of Lisp, Programming in Lua, Programming in Scala, Programming Language Pragmatics, Fluent Python, Python Crash Course, Automate the Boring Stuff with Python, Eloquent JavaScript, You Don't Know JS, Structured Design, A Philosophy of Software Design, The Art of Readable Code, Software Craftsmanship, Pattern Languages of Program Design, Smalltalk Best Practice Patterns, Effective C++, Structured Programming, Rapid Development, Accelerate, The DevOps Handbook, Site Reliability Engineering, Continuous Delivery, Release It!, Agile Software Development, Principles, Patterns, and Practices, Software Engineering: A Practitioner's Approach, Facts and Fallacies of Software Engineering, The Psychology of Computer Programming, Agile Estimating and Planning, User Stories Applied, Software Estimation: Demystifying the Black Art, Software Architecture in Practice, Building Microservices, But How Do It Know?, The Nature of Code, The Annotated C# Standard, Algorithms, Software Engineering.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/cs-book.md: 1.
- Left for you in the Inbox: 6 (6 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

## cs-book
_Name a famous book about computer science or programming_

Works on my machine:
- [ ] Structure and Interpretation of Computer Programs
- [ ] Compilers: Principles, Techniques, and Tools
- [ ] The Mythical Man-Month
- [ ] Gödel, Escher, Bach
- [ ] other: 

Bit Flip:
- [ ] The Preparation of Programs for an Electronic Digital Computer
- [ ] A Commentary on the UNIX Operating System
- [ ] Why's (poignant) Guide to Ruby
- [ ] Jewels of Stringology
- [ ] Calendrical Calculations
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 51 |
| harvest | done | 0 |
| filter | done | 128 |
| compare | done | 0 |
| escalate | done | 11 |
| merge | done | 47 |
| aliases | done | 20 |
| recall | failed | 27 |
| links | done | 0 |
| precision | pending |  |
| search | done | 1 |
| report | pending |  |

## cs-book
_Name a famous book about computer science or programming_

Works on my machine:
- [ ] Structure and Interpretation of Computer Programs
- [ ] Compilers: Principles, Techniques, and Tools
- [ ] The Mythical Man-Month
- [ ] Gödel, Escher, Bach
- [ ] other: 

Bit Flip:
- [ ] The Preparation of Programs for an Electronic Digital Computer
- [ ] A Commentary on the UNIX Operating System
- [ ] Why's (poignant) Guide to Ruby
- [ ] Jewels of Stringology
- [ ] Calendrical Calculations
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 51 |
| harvest | done | 0 |
| filter | done | 128 |
| compare | done | 0 |
| escalate | done | 11 |
| merge | done | 47 |
| aliases | done | 20 |
| recall | failed | 12 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## Precision sample

20/20 sampled answers are members (100%); 16/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-12-25 15:05 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/cs-book.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine are PRELIMINARY (The Preparation of Programs for an Electronic Digital Computer; A Commentary on the UNIX Operating System): the owner confirms or swaps them (reasons and contenders in the report)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 113, pass B kept 116 of 1159 harvested lines |
| obvious coverage | PASS | 37/37 obvious answers accepted |
| head recall | PASS | head 32/34 well-known probe answers playable (94%, bar 80% for claude-sonnet-5-5); all depths 149/155 (96%); 6 Inbox-only, 0 added to the Inbox; 1 already rejected, not counted: Scrum: The Art of Doing Twice the Work in Half the Time; misses: JavaScript: The Definitive Guide, Patterns of Enterprise Application Architecture, Extreme Programming Explained, Software Tools, Writing Solid Code, Expert C Programming (design/recall/cs-book-probe.md) |
| link coverage | WARN | 83/215 answers have an article (3 found now) (39%); score.py looks up the rest itself |
| precision | PASS | 20/20 sampled answers are members (100%), 16/20 with acceptable tier |
| answer count | PASS | 215 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | no existing category shares 10% of its answers |
| picks (owner) | PASS | 1 Bit Flip, 1 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |
| source kinds the card promises | PASS | every promised kind has a source, or the card promises none |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 2 | 2 |
| Works on my machine | 1 | 0 |
| Null pointer exception | 26 | 26 |
| Memory leak | 30 | 30 |
| Race condition | 77 | 77 |
| Heisenbug | 78 | 78 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 6.

Source gaps (report only, adopting a source is the owner's call): 17 listed answers the bank lacks; 15 proposed sources exist (design/source-audit/cs-book.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: The Preparation of Programs for an Electronic Digital Computer**: first: Published in 1951 by Wilkes, Wheeler and Gill, it is generally regarded as the first book on computer programming, and it described the EDSAC subroutine library.
- **Works on my machine: A Commentary on the UNIX Operating System** (insider): Unix veterans name the Lions Book to show lineage, since its licence-restricted annotated kernel source circulated for years as samizdat photocopies.

Contenders:

- Bit Flip: You Look Like a Thing and I Love You: oddity: Its title is a pickup line generated by a neural network that Janelle Shane trained.
- Works on my machine: The Tao of Programming: A programmer might type this parody of Taoist scripture to show they know hacker koan humour, though its reputation as a go-to answer is thinner than the Lions Book's.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## cs-book
_Name a famous book about computer science or programming_

Works on my machine:
- [ ] Structure and Interpretation of Computer Programs
- [ ] Compilers: Principles, Techniques, and Tools
- [ ] The Mythical Man-Month
- [ ] Gödel, Escher, Bach
- [ ] other: 

Bit Flip:
- [ ] The Preparation of Programs for an Electronic Digital Computer
- [ ] A Commentary on the UNIX Operating System
- [ ] Why's (poignant) Guide to Ruby
- [ ] Jewels of Stringology
- [ ] Calendrical Calculations
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 51 |
| harvest | done | 0 |
| filter | done | 128 |
| compare | done | 0 |
| escalate | done | 11 |
| merge | done | 47 |
| aliases | done | 42 |
| recall | done | 15 |
| links | done | 0 |
| precision | done | 11 |
| search | done | 2 |
| report | running |  |
