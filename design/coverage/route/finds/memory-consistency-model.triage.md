# Universe routing finds: memory-consistency-model

- Consistency model (×1): not an answer: A generic category name, not a specific named model.
- Eventual consistency (×1): not an answer: A replicated-database or service consistency level, which the scope excludes.
- Memory ordering (×1): not an answer: A general concept, not a named model.
- Relaxed sequential (×1): not an answer: Not a standard named memory consistency model; 'relaxed' alone is an atomic-operation ordering, which is out of scope.
- Safe semantics (×1): **to the Inbox** (judge unsure) as Safe semantics (heisenbug): Lamport's safe register semantics are a literature concept about concurrent reads, but it is unclear whether they count as a shared-memory ordering model.
- X86 memory models (×1): the model's name 'x86-TSO' is already in the bank: The x86 memory model is the TSO model used by x86 CPUs, a named hardware ISA model in scope.
