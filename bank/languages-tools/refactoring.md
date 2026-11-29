# Name a refactoring
id: refactoring · domain: languages-tools · status: draft
> Any named behaviour-preserving code transformation from Martin Fowler's refactoring catalogue or an equivalent published catalogue.

## Off-by-one
- Inline Variable | Inline Temp | inline var (auto)
- Rename Variable | rename var | rename a variable (auto)

## Works on my machine
- Introduce Null Object | Introduce Special Case | null object | null object pattern
- Strangler Fig | strangler fig pattern | strangler pattern
- Parallel Change | Expand and Contract

## Null pointer exception
- Rename Method | Change Function Declaration | Change Signature | Rename Function | Add Parameter | Remove Parameter | rename fn (auto)
- Extract Method | Extract Function (auto)
- Extract Variable | Introduce Explaining Variable | extract var (auto)
- Move Method | Move Function | move fn (auto)
- Inline Method | Inline Function | inline fn (auto)
- Extract Class | extract object | split class (auto)
- Remove Dead Code | dead code removal | delete dead code (auto)
- Replace Nested Conditional with Guard Clauses | guard clauses | guard clause | early return (auto)
- Replace Conditional with Polymorphism | polymorphism (auto)

## Memory leak
- Rename Field (auto)
- Encapsulate Field | Encapsulate Variable | Self-Encapsulate Field | self encapsulation (auto)
- Introduce Assertion (auto)
- Extract Superclass | extract base class | extract parent class (auto)
- Hide Delegate (auto)
- Inline Class (auto)
- Pull Up Field (auto)
- Pull Up Method | pull up (auto)
- Push Down Field (auto)
- Push Down Method | push down (auto)
- Move Field (auto)
- Collapse Hierarchy (auto)
- Remove Middle Man (auto)
- Replace Temp with Query | temp to query (auto)
- Replace Error Code with Exception (auto)
- Replace Magic Literal | Replace Magic Number with Symbolic Constant | magic number | extract constant | replace magic number (auto)
- Replace Primitive with Object | Replace Data Value with Object | Replace Type Code with Class (auto)
- Replace Inheritance with Delegation | Replace Superclass with Delegate (auto)
- Consolidate Conditional Expression (auto)
- Split Variable | Remove Assignments to Parameters | Split Temp (auto)
- Substitute Algorithm (auto)
- Introduce Parameter Object | parameter object | param object (auto)
- Split Table (auto)
- Extract Interface | extract iface | extract interface refactoring (auto)

## Race condition
- Encapsulate Record | Replace Record with Data Class (auto)
- Encapsulate Collection (auto)
- Pull Up Constructor Body (auto)
- Combine Functions into Class (auto)
- Combine Functions into Transform (auto)
- Remove Subclass | Replace Subclass with Fields (auto)
- Remove Setting Method | Remove Setter (auto)
- Remove Flag Argument | Replace Parameter with Explicit Methods (auto)
- Replace Parameter with Query (auto)
- Replace Query with Parameter (auto)
- Replace Derived Variable with Query (auto)
- Replace Constructor with Factory Function | Replace Constructor with Factory Method (auto)
- Replace Control Flag with Break | Remove Control Flag (auto)
- Replace Exception with Precheck | Replace Exception with Test (auto)
- Replace Function with Command | Replace Method with Method Object (auto)
- Replace Command with Function (auto)
- Replace Inline Code with Function Call (auto)
- Replace Subclass with Delegate (auto)
- Replace Type Code with Subclasses | Extract Subclass | Replace Type Code with State/Strategy (auto)
- Return Modified Value (auto)
- Separate Query from Modifier (auto)
- Slide Statements | Consolidate Duplicate Conditional Fragments (auto)
- Split Phase (auto)
- Change Reference to Value (auto)
- Change Value to Reference (auto)
- Move Statements into Function (auto)
- Move Statements to Callers (auto)
- Branch by Abstraction | branch by abstraction pattern | bba (auto)

## Heisenbug
- Replace Loop with Pipeline (auto)
- Decompose Conditional | extract conditional | decompose condition (auto)
- Split Loop (auto)
- Parameterize Function | Parameterize Method (auto)

## Bit Flip
- Preserve Whole Object

## Inbox
- Rename Column (suggested: npe)
- Introduce Surrogate Key (suggested: leak)
- Form Template Method (suggested: leak)
- Move Column (suggested: race)
- Replace Column with Table (suggested: race)
- Encapsulate Table with View (suggested: race)
- Introduce Foreign Key (suggested: leak)
- Drop Column (suggested: race)
