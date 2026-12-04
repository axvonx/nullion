# Scoring: refactoring (Name a refactoring)

75 answers (Bit Flip and Works on my machine left out); 20 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 8 (11%) | 8 | 0 |
| npe | 42 (56%) | 42 | 0 |
| leak | 0 (0%) | 0 | 0 |
| race | 0 (0%) | 0 | 0 |
| heisenbug | 25 (33%) | 25 | 0 |

Same tier as today: 75/75 (100%).

## Off-by-one (8)

Rename Variable 5.9 [0c 0q 0f 0s], Remove Dead Code 5.5 [288c 0q 0f 0s], Extract Method 5.1 [0c 9q 0f 0s], Rename Method 5.1 [0c 0q 0f 0s], Extract Variable 4.9 [0c 0q 0f 0s], Rename Field 4.9 [0c 0q 0f 0s], Replace Magic Literal 4.5 [9715c 0q 0f 0s], Inline Method 4.5 [0c 183q 0f 0s]

## Null pointer exception (42)

Move Method 4.2 [0c 0q 0f 0s], Inline Variable 4.2 [0c 37q 0f 0s], Replace Nested Conditional with Guard Clauses 4.2 [0c 64q 0f 0s], Drop Column 4.0* [0c 0q 0f 0s], Extract Class 3.9 [0c 0q 0f 0s], Replace Conditional with Polymorphism 3.0* [0c 0q 0f 0s], Encapsulate Field 3.0* [0c 0q 0f 0s], Extract Superclass 3.0* [0c 0q 0f 0s], Extract Interface 3.0* [0c 0q 0f 0s], Decompose Conditional 3.0* [0c 0q 0f 0s], Replace Primitive with Object 2.9 [0c 0q 0f 0s], Rename Column 2.8 [0c 0q 0f 0s], Collapse Hierarchy 2.8 [0c 0q 0f 0s], Remove Setting Method 2.8 [0c 0q 0f 0s], Consolidate Conditional Expression 2.7 [0c 0q 0f 0s], Introduce Parameter Object 2.7 [0c 14q 0f 0s], Encapsulate Collection 2.7 [0c 0q 0f 0s], Pull Up Field 2.6 [0c 0q 0f 0s], Replace Constructor with Factory Function 2.6 [0c 0q 0f 0s], Replace Inheritance with Delegation 2.6 [0c 0q 0f 0s], Push Down Field 2.5 [0c 0q 0f 0s], Inline Class 2.5 [0c 0q 0f 0s], Replace Control Flag with Break 2.4 [0c 0q 0f 0s], Replace Parameter with Query 2.4 [0c 0q 0f 0s], Replace Temp with Query 2.3 [0c 0q 0f 0s], Split Table 2.3 [0c 0q 0f 0s], Strangler Fig 2.3 [2996c 0q 0f 0s], Introduce Assertion 2.2 [0c 0q 0f 0s], Encapsulate Record 2.2 [0c 0q 0f 0s], Introduce Surrogate Key 2.2 [0c 0q 0f 0s], Replace Command with Function 2.2 [0c 0q 0f 0s], Separate Query from Modifier 2.1 [0c 0q 0f 0s], Introduce Null Object 2.1 [791c 87q 0f 0s], Split Loop 2.1 [0c 0q 0f 0s], Combine Functions into Class 2.1 [0c 0q 0f 0s], Pull Up Method 2.0* [0c 0q 0f 0s], Move Field 2.0* [0c 0q 0f 0s], Replace Error Code with Exception 2.0* [0c 0q 0f 0s], Substitute Algorithm 2.0* [0c 0q 0f 0s], Remove Flag Argument 2.0* [0c 0q 0f 0s], Parameterize Function 2.0* [0c 0q 0f 0s], Form Template Method 2.0* [0c 0q 0f 0s]

## Memory leak (0)



## Race condition (0)



## Heisenbug (25)

Replace Derived Variable with Query 1.9 [0c 0q 0f 0s], Replace Function with Command 1.9 [0c 0q 0f 0s], Remove Subclass 1.9 [0c 0q 0f 0s], Move Statements to Callers 1.9 [0c 0q 0f 0s], Hide Delegate 1.8 [0c 0q 0f 0s], Change Reference to Value 1.8 [0c 0q 0f 0s], Replace Subclass with Delegate 1.8 [0c 0q 0f 0s], Replace Column with Table 1.8 [0c 0q 0f 0s], Replace Query with Parameter 1.7 [0c 0q 0f 0s], Parallel Change 1.6 [0c 0q 0f 0s], Replace Exception with Precheck 1.6 [0c 0q 0f 0s], Pull Up Constructor Body 1.5 [0c 0q 0f 0s], Branch by Abstraction 1.5 [0c 0q 0f 0s], Combine Functions into Transform 1.4 [0c 0q 0f 0s], Replace Loop with Pipeline 1.4 [0c 0q 0f 0s], Slide Statements 1.3 [0c 0q 0f 0s], Split Phase 1.2 [0c 0q 0f 0s], Push Down Method 1.0* [0c 0q 0f 0s], Remove Middle Man 1.0* [0c 0q 0f 0s], Split Variable 1.0* [0c 0q 0f 0s], Replace Inline Code with Function Call 1.0* [0c 0q 0f 0s], Replace Type Code with Subclasses 1.0* [0c 0q 0f 0s], Move Statements into Function 1.0* [0c 0q 0f 0s], Return Modified Value 1.0 [0c 0q 0f 0s], Change Value to Reference 0.0* [0c 0q 0f 0s]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]
