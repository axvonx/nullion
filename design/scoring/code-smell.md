# Scoring: code-smell (Name a code smell)

108 answers (Bit Flip and Works on my machine left out); 35 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 11 (10%) | 11 | 0 |
| npe | 33 (31%) | 33 | 0 |
| leak | 0 (0%) | 0 | 0 |
| race | 0 (0%) | 0 | 0 |
| heisenbug | 64 (59%) | 64 | 0 |

Same tier as today: 108/108 (100%).

## Off-by-one (11)

Duplicated Code 6.0 [0c 716q 0f 0s], Spaghetti Code 5.8 [3650c 7787q 2f 0s], Dead Code 5.4 [288c 243q 0f 0s], Magic Number 5.4 [9715c 194q 0f 0s], Long Method 5.1 [0c 0q 0f 0s], Switch Statements 5.0* [0c 11784q 0f 0s], Copy-Paste Programming 4.8 [0c 4763q 0f 0s], Large Class 4.6 [1441c 27q 1f 0s], Callback Hell 4.6 [0c 0q 0f 0s], Long Parameter List 4.5 [0c 9q 0f 0s], Global Data 4.4 [402c 0q 0f 0s]

## Null pointer exception (33)

Hard Code 4.0* [1236c 155q 0f 0s], Big Ball of Mud 4.0* [0c 0q 0f 0s], Magic String 3.0* [0c 37q 0f 0s], Interface Bloat 3.0 [0c 0q 0f 0s], Uncommunicative Name 3.0* [0c 0q 0f 0s], Data Class 3.0* [0c 391q 0f 0s], Inappropriate Intimacy 3.0 [0c 0q 0f 0s], Feature Envy 3.0 [0c 4q 2f 0s], Anemic Domain Model 2.9 [660c 67q 0f 0s], Shotgun Surgery 2.9 [0c 0q 4f 0s], Data Clumps 2.9 [0c 0q 0f 0s], Base Class Depends on Subclass 2.9 [0c 0q 0f 0s], Primitive Obsession 2.8 [0c 0q 0f 0s], Divergent Change 2.8 [0c 0q 0f 0s], Status Variable 2.8 [0c 0q 0f 0s], Test Code Duplication 2.7 [0c 0q 0f 0s], Cargo Cult Programming 2.5 [2592c 0q 0f 0s], Poltergeist 2.4 [268c 0q 0f 0s], Obscured Intent 2.4 [0c 0q 0f 0s], Temporary Field 2.3 [0c 0q 0f 0s], Action at a Distance 2.3 [474c 0q 0f 0s], Refused Bequest 2.3 [0c 0q 0f 0s], Lazy Class 2.2 [0c 0q 0f 0s], Parallel Inheritance Hierarchies 2.2 [0c 0q 0f 0s], Constant Interface 2.1 [0c 0q 0f 0s], Golden Hammer 2.0 [0c 0q 0f 0s], Spaghetti Query 2.0 [0c 0q 0f 0s], Reinvent the Wheel 2.0* [1185c 0q 0f 0s], Message Chains 2.0* [0c 0q 0f 0s], Middle Man 2.0* [0c 551q 1f 0s], Mutable Data 2.0* [0c 0q 0f 0s], Flag Argument 2.0* [0c 0q 0f 0s], Inconsistent Names 2.0* [0c 0q 0f 0s]

## Memory leak (0)



## Race condition (0)



## Heisenbug (64)

Speculative Generality 2.0 [0c 0q 0f 0s], Alternative Classes with Different Interfaces 1.9 [0c 0q 0f 0s], Stovepipe System 1.9 [148c 0q 0f 0s], Sequential Coupling 1.9 [77c 0q 0f 0s], High Test Maintenance Cost 1.8 [0c 0q 0f 0s], Incomplete Library Class 1.7 [0c 0q 0f 0s], Combinatorial Explosion 1.6 [0c 0q 0f 0s], Implicit Columns 1.6 [0c 0q 0f 0s], Assertion Roulette 1.6 [0c 0q 0f 0s], Abstraction Inversion 1.6 [231c 0q 0f 0s], Tramp Data 1.6 [0c 0q 0f 0s], Ravioli Code 1.6 [0c 0q 0f 0s], Analysis Paralysis 1.5 [0c 0q 0f 0s], Frequent Debugging 1.5 [0c 0q 0f 0s], Index Shotgun 1.4 [0c 0q 0f 0s], Manual Intervention 1.3 [0c 0q 0f 0s], Inner-platform Effect 1.3 [748c 0q 0f 0s], Object Orgy 1.3 [0c 0q 0f 0s], Sensitive Equality 1.3 [0c 0q 0f 0s], Fallacious Comment 1.2 [0c 0q 0f 0s], Eager Test 1.2 [0c 0q 0f 0s], Indecent Exposure 1.2 [0c 0q 0f 0s], Boolean Blindness 1.1 [0c 0q 0f 0s], General Fixture 1.1 [0c 0q 0f 0s], Boat Anchor 1.1 [105c 0q 0f 0s], Lava Flow 1.1 [205c 0q 0f 0s], Binary Operator in Name 1.0 [0c 0q 0f 0s], Magic Pushbutton 1.0 [0c 0q 0f 0s], Conditional Test Logic 1.0* [0c 0q 0f 0s], Obscure Test 1.0* [0c 0q 0f 0s], Erratic Test 1.0* [0c 0q 0f 0s], Buggy Tests 1.0* [0c 0q 0f 0s], Developers Not Writing Tests 1.0* [0c 0q 0f 0s], Hard-to-Test Code 1.0* [0c 0q 0f 0s], Slow Tests 1.0* [0c 0q 0f 0s], Test Logic in Production 1.0* [0c 0q 0f 0s], Dubious Abstraction 1.0* [0c 0q 0f 0s], Fallacious Method Name 1.0* [0c 0q 0f 0s], Inappropriate Static 1.0* [0c 0q 0f 0s], Conditional Complexity 1.0* [0c 0q 0f 0s], Complicated Boolean Expression 1.0* [0c 0q 0f 0s], Complicated Regex Expression 1.0* [0c 0q 0f 0s], What Comment 1.0* [0c 0q 0f 0s], Error Hiding 1.0* [0c 0q 0f 0s], Fragile Test 1.0* [0c 0q 0f 0s], Hidden Dependencies 1.0* [0c 0q 0f 0s], Type Embedded in Name 1.0* [0c 0q 0f 0s], Lasagna Code 1.0* [0c 0q 0f 0s], Ambiguous Groups 1.0 [0c 0q 0f 0s], Imperative Loops 0.9 [0c 0q 0f 0s], Jaywalking 0.8 [0c 0q 0f 0s], Vertical Separation 0.8 [0c 0q 0f 0s], Mystery Guest 0.8 [0c 0q 0f 0s], Oddball Solution 0.8 [0c 0q 0f 0s], Continuous Obsolescence 0.7 [0c 0q 0f 0s], Fate over Action 0.7 [0c 0q 0f 0s], Yo-yo Problem 0.6 [0c 0q 0f 0s], Mock Trainwreck 0.6 [0c 0q 0f 0s], Insider Trading 0.5 [0c 0q 0f 0s], Metadata Tribbles 0.5 [0c 0q 0f 0s] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]
