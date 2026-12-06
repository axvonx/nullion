# Scope: Name a Python built-in
id: python-builtin · by: claude (draft: the owner may veto any line)

A name defined in Python's `builtins` module, available in every module without an import: the built-in functions, the built-in types (classes), the built-in constants, and the built-in exceptions and warnings. Names are those of CPython's documented builtins (the Built-in Functions, Built-in Constants, Built-in Types and Built-in Exceptions pages of the standard library reference), current or removed in Python 3 (aiter, anext, breakpoint). Standard library modules and keywords are not built-ins.

## Sub-kinds
- functions: callables documented as built-in functions (print, len, enumerate, sorted, breakpoint, aiter, anext, isinstance, open)
- types: built-in classes used to build or convert values (int, str, list, dict, set, frozenset, bytes, bytearray, memoryview, range, slice, property, type, object, super)
- constants: names built into the namespace as constants (None, True, False, Ellipsis, NotImplemented, __debug__)
- exceptions: built-in exception classes (ValueError, KeyError, StopIteration, OSError, ExceptionGroup, BaseExceptionGroup)
- warnings: built-in warning categories (DeprecationWarning, UserWarning, ResourceWarning, SyntaxWarning, EncodingWarning)

## In
- Any name that `dir(builtins)` lists and the Python docs document as a built-in, in current Python 3.
- Built-in types that look like functions (int, map, zip, filter, range, enumerate, reversed).
- Exception and warning classes in `builtins`, including OS-error aliases (IOError, EnvironmentError) and subclasses such as FileNotFoundError.
- The constants None, True, False, Ellipsis, NotImplemented and `__debug__`.
- Names added in newer Python 3 versions once they are in `builtins` (aiter, anext, ExceptionGroup, PythonFinalizationError).

## Out
- Keywords and soft keywords (if, def, lambda, match, async, await, class).
- Standard library modules and their members (os, sys, math.sqrt, collections.OrderedDict, itertools.chain, typing.List).
- Methods and attributes of built-in types (list.append, str.join, dict.items, `__init__`).
- Exceptions that are not in `builtins` (json.JSONDecodeError, subprocess.CalledProcessError, socket.timeout).
- Names added to builtins by other tools (the REPL's `exit`, `quit`, `copyright`, `credits`, `license`, `help` from `site`, and IPython's `get_ipython`) unless the docs list them as built-ins.
- Python 2-only built-ins (raw_input, xrange, unicode, basestring, reduce, cmp, long, execfile).
- Built-ins of other languages or other Python implementations' extras (JavaScript's Array, PyPy-only names).
- Third-party functions and types (numpy.array, pandas.DataFrame).
- Dunder special methods and magic names other than `__debug__` (`__name__`, `__file__`, `__import__` as a protocol hook).

## Examples
- off-by-one: print, len, range, int, list
- npe: None, str, dict, sorted, ValueError
- leak: open, memoryview, enumerate, KeyError, StopIteration
- race: aiter, anext, breakpoint, NotImplemented, ExceptionGroup
- heisenbug: Ellipsis, frozenset, BaseExceptionGroup, EncodingWarning, PythonFinalizationError
