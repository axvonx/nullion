# Scope: Name a quantum algorithm
id: quantum-algorithm · by: claude (draft: the owner may veto any line)

A named algorithm, method or subroutine for a quantum computer, as researchers, textbooks and quantum software documentation name it. This covers the algorithms behind factoring, search, simulation, linear algebra, optimisation and estimation, whether they are eponymous (Shor's, Grover's) or descriptive (quantum phase estimation). It excludes the gates, protocols, error-correcting codes and hardware that surround the algorithms, and the classical algorithms that quantum ones are compared against.

## Sub-kinds
- Factoring and period finding: Shor's algorithm, Shor's discrete logarithm variant, Kuperberg's algorithm for the dihedral hidden subgroup problem.
- Search and amplitude methods: Grover's algorithm, amplitude amplification, amplitude estimation, quantum counting (Brassard–Høyer–Tapp).
- Oracle-query algorithms: Deutsch's algorithm, Deutsch–Jozsa, Bernstein–Vazirani, Simon's algorithm.
- Phase estimation and the Fourier transform: quantum phase estimation, iterative phase estimation (Kitaev), the quantum Fourier transform as a named subroutine.
- Linear algebra: HHL (Harrow–Hassidim–Lloyd), quantum singular value transformation, quantum linear systems solvers.
- Simulation: Lloyd's Hamiltonian simulation, Trotter-based simulation, qDRIFT (Campbell).
- Variational and hybrid: VQE (variational quantum eigensolver), QAOA (quantum approximate optimization algorithm), variational quantum imaginary time evolution.
- Walks and minimum finding: Szegedy quantum walk, quantum walk search, Dürr–Høyer minimum finding.

## In
- Named algorithms, methods and subroutines that experts call by name, in a paper, a textbook (Nielsen & Chuang), a quantum SDK's documentation or a survey.
- Eponymous forms: "Shor", "Grover" and "HHL" count as the algorithm's own name, as do possessive forms and "Shor's algorithm".
- Named variants with their own paper and name (Kitaev's iterative phase estimation, qDRIFT).

## Out
- Gates and circuit primitives: Hadamard, CNOT, Toffoli, T gate, controlled-NOT.
- Error-correcting codes: the Shor code, Steane code, surface code. The Shor code is a near miss for "Shor".
- Communication protocols: BB84, E91, quantum teleportation, superdense coding, quantum key distribution.
- Classical algorithms and cryptosystems, including post-quantum schemes such as Kyber and NTRU.
- Hardware, metrics and software: superconducting qubits, Quantum Volume, Qiskit, Cirq, and API calls like `qiskit.algorithms.Grover`.
- Generic phrasings ("quantum search", "quantum speedup") and single components such as an oracle or a mixer. These are phrasings of an entry or not entries at all.

## Examples
- off-by-one: Shor's algorithm, Grover's algorithm, quantum Fourier transform
- npe: Deutsch–Jozsa algorithm, Bernstein–Vazirani algorithm, quantum phase estimation
- leak: Simon's algorithm, HHL, Dürr–Høyer algorithm
- race: QAOA, VQE, quantum counting
- heisenbug: Kuperberg's algorithm, qDRIFT, Szegedy quantum walk
