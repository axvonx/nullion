# Scope: Name a C++ standard library component
id: cpp-stdlib-name · by: claude (draft: the owner may veto any line)

A class, class template, function or object declared in a C++ standard library header and listed in the cppreference Symbol index, named with or without the std:: prefix (vector, cout, sort, unique_ptr). It must be a real std:: name. Header names, concepts and names inherited from C do not count unless they equal a std:: symbol. Removed or deprecated names such as auto_ptr count, marked as such.

## Sub-kinds
- containers: sequence, associative and adaptor types (vector, array, list, deque, map, set, unordered_map, stack, queue, priority_queue)
- strings and views: string, string_view, wstring, basic_string, span
- smart pointers and memory: unique_ptr, shared_ptr, weak_ptr, make_unique, allocator, auto_ptr (removed)
- streams and I/O objects: cout, cin, cerr, ostream, ifstream, stringstream, iostream
- algorithms: sort, find, transform, accumulate, copy, for_each
- concurrency: thread, mutex, atomic, condition_variable, future, async, lock_guard
- utilities and vocabulary types: pair, tuple, optional, variant, any, function, move, forward, chrono::duration
- iterators and functors: iterator (deprecated), back_inserter, plus, less, hash
- exceptions: exception, runtime_error, bad_alloc, out_of_range

## In
- Any std:: class, class template, function template, function or object in the cppreference Symbol index, with or without std::.
- A header-style guess (iostream, string, vector, array) only when it equals a real std:: symbol, and it is accepted as that symbol.
- iterator, accepted as the deprecated std::iterator.
- Removed or deprecated names such as auto_ptr, marked as such.
- Nested std:: names people say on their own (chrono::duration, filesystem::path).

## Out
- Header names with no matching symbol (algorithm, cmath, cstdio, stdio).
- Components inherited from C (printf, malloc, strlen, cstdio, cmath, math): they belong to c-stdlib-function.
- Language keywords (new, const, static_cast, nullptr).
- Concept-only terms that are not std:: names (smart pointer, container, STL, RAII).
- Third-party libraries (Boost, Qt, Eigen, Abseil).
- Member functions and members (push_back, size, begin).
- Compilers, build tools and other tools that make or run C++ (g++, CMake, libstdc++ as an implementation).

## Examples
- off-by-one: vector, string, cout, map, sort
- npe: unique_ptr, shared_ptr, optional, thread, mutex, iostream
- leak: weak_ptr, string_view, unordered_map, atomic, condition_variable, iterator
- race: priority_queue, back_inserter, packaged_task, bad_alloc, filesystem::path, auto_ptr
- heisenbug: owner_less, bad_weak_ptr, scoped_allocator_adaptor, hardware_destructive_interference_size, launder
