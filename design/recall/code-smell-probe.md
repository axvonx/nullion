# Head-recall probe: code-smell (Name a code smell)

Head (common and mid): 100% playable. All depths: 51 of 56 real probe answers are playable (91%); 1 only in the Inbox; 4 new ones added to the Inbox; 2 probe answers judged not members (out of scope or not real).

## Misses by sub-kind
- Domain smells that experts name: Fear of the Unknown, Lazy Test, Indirect Testing, Fragile Fixture, Fear of Adding Checks
- Folk and anti-pattern smells: Swiss Army Knife, Input Kludge

## Inbox only (rejected in play until promoted)
- Fear of the Unknown

## Judged
- Swiss Army Knife (×1): **to the Inbox** as Swiss Army Knife (race): A class that offers far too many unrelated interfaces, named as an anti-pattern in AntiPatterns-style lists.
- Input Kludge (×1): not an answer: "Kludge" is a general word for a hack, not a named smell in any standard catalogue.
- Lazy Test (×1): **to the Inbox** as Lazy Test (heisenbug): A named test smell in van Deursen et al.'s test-smell catalogue, where many tests exercise one method.
- Indirect Testing (×1): **to the Inbox** as Indirect Testing (heisenbug): A named test smell in van Deursen et al.'s catalogue, where a test reaches the object under test only through other objects.
- Fragile Fixture (×1): **to the Inbox** as Fragile Fixture (heisenbug): A named test smell in Meszaros's xUnit Test Patterns, where shared test setup breaks when unrelated code changes.
- Fear of Adding Checks (×1): not an answer: I could not confirm this as a standard named smell in any catalogue or reference, so I am not certain it is a member.

## Covered
- Long Method
- Large Class
- Long Parameter List
- Primitive Obsession
- Data Clumps
- Blob
- Switch Statements
- Refused Bequest
- Temporary Field
- Alternative Classes with Different Interfaces
- Shotgun Surgery
- Divergent Change
- Parallel Inheritance Hierarchies
- Duplicated Code
- Dead Code
- Comments
- Lazy Class
- Data Class
- Speculative Generality
- Feature Envy
- Message Chains
- Middle Man
- Inappropriate Intimacy
- Incomplete Library Class
- Poltergeist
- Spaghetti Code
- Cargo Cult Programming
- Copy-Paste Programming
- Golden Hammer
- Lava Flow
- Boat Anchor
- Action at a Distance
- Yo-yo Problem
- Lasagna Code
- Ravioli Code
- Big Ball of Mud
- Reinventing the Wheel
- Assertion Roulette
- Mystery Guest
- Eager Test
- Conditional Test Logic
- Sensitive Equality
- Test Code Duplication
- General Fixture
- Obscure Test
- Slow Tests
- Spaghetti Query
- Jaywalking
- Naive Trees
- Index Shotgun
- Ambiguous Groups
