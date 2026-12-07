# Scoring: python-builtin (Name a Python built-in)

140 answers (Bit Flip and Works on my machine left out); 49 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 41 (29%) | 14 | 0 |
| npe | 59 (42%) | 53 | 0 |
| leak | 6 (4%) | 50 | 0 |
| race | 0 (0%) | 6 | 0 |
| heisenbug | 34 (24%) | 17 | 0 |

Same tier as today: 65/140 (46%).

## Off-by-one (41)

None 7.0* [394c 1351q 0f 0s 0p], True 7.0* [0c 0q 0f 0s 0p], False 7.0* [0c 0q 0f 0s 0p], print 6.6 [0c 0q 0f 0s 0p], len 6.4 [4203c 0q 0f 0s 0p], input 6.0 [0c 0q 1f 0s 0p], int 5.9 [22453c 0q 0f 0s 0p], range 5.9 [0c 0q 0f 0s 0p], list 5.9 [3277c 0q 0f 0s 0p], open 5.8 [0c 0q 6f 0s 0p], sum 5.7 [0c 0q 0f 0s 0p], dict 5.7 [654c 86055q 0f 0s 0p], type 5.6 [0c 0q 0f 0s 0p], round 5.6 [0c 0q 2f 0s 0p], str 5.5 [847c 0q 0f 0s 0p], min 5.4 [0c 0q 0f 0s 0p], max 5.4 [0c 0q 0f 0s 0p], float 5.3 [0c 0q 0f 0s 0p], abs 5.3 [0c 0q 0f 0s 0p], sorted 5.3 [0c 0q 0f 0s 0p], set 5.1 [0c 0q 0f 0s 0p], map 5.0 [13414c 0q 0f 0s 0p], bool 5.0 [3461c 11758q 4f 0s 0p], object 5.0* [0c 0q 0f 0s 0p], super 5.0* [0c 0q 0f 0s 0p], format 5.0* [0c 0q 0f 0s 0p], ValueError 5.0* [0c 1789q 0f 0s 0p], IndexError 5.0* [0c 649q 0f 0s 0p], AttributeError 5.0* [0c 2545q 0f 0s 0p], all 5.0* [0c 0q 0f 0s 0p], KeyError 5.0* [0c 1186q 0f 0s 0p], tuple 4.9 [6536c 12048q 2f 0s 0p], isinstance 4.9 [0c 234q 0f 0s 0p], enumerate 4.9 [0c 0q 1f 0s 0p], filter 4.7 [0c 0q 1f 0s 0p], zip 4.7 [0c 0q 0f 0s 0p], eval 4.5 [452c 5010q 0f 0s 0p], dir 4.5 [0c 0q 0f 0s 0p], Exception 4.5 [0c 0q 0f 0s 0p], TypeError 4.5 [8222c 7782q 0f 0s 0p], bytes 4.4 [22971c 7793q 0f 0s 0p]

## Null pointer exception (59)

next 4.1 [0c 0q 1f 0s 0p], property 4.0* [5435c 0q 0f 0s 0p], NameError 4.0* [65c 1280q 0f 0s 0p], getattr 4.0* [0c 379q 0f 0s 0p], id 4.0* [0c 0q 0f 0s 0p], ZeroDivisionError 4.0* [0c 0q 0f 0s 0p], AssertionError 4.0* [0c 0q 0f 0s 0p], exec 4.0* [0c 6370q 0f 0s 0p], FileNotFoundError 4.0* [0c 110q 0f 0s 0p], hex 3.4 [0c 0q 0f 0s 0p], setattr 3.1 [0c 202q 0f 0s 0p], locals 3.0* [19662c 1314q 0f 0s 0p], OSError 3.0* [147c 352q 0f 0s 0p], repr 3.0* [0c 283q 2f 0s 0p], complex 3.0* [0c 0q 0f 0s 0p], hasattr 3.0* [0c 41q 0f 0s 0p], pow 3.0* [0c 0q 0f 0s 0p], ord 3.0* [0c 0q 0f 0s 0p], chr 3.0* [0c 0q 0f 0s 0p], hash 3.0* [0c 0q 3f 0s 0p], RuntimeError 3.0* [0c 9882q 0f 0s 0p], SyntaxError 3.0* [0c 9573q 0f 0s 0p], ImportError 3.0* [0c 3469q 0f 0s 0p], ModuleNotFoundError 3.0* [0c 816q 0f 0s 0p], KeyboardInterrupt 3.0* [0c 285q 0f 0s 0p], classmethod 3.0* [0c 914q 0f 0s 0p], vars 3.0* [0c 53914q 0f 0s 0p], globals 3.0* [0c 4708q 0f 0s 0p], bin 3.0* [0c 0q 0f 0s 0p], reversed 3.0* [0c 0q 0f 0s 0p], frozenset 2.8 [946c 84q 0f 0s 0p], compile 2.8 [17385c 0q 1f 0s 0p], PermissionError 2.8 [0c 44q 0f 0s 0p], issubclass 2.7 [0c 0q 0f 0s 0p], RecursionError 2.7 [0c 33q 0f 0s 0p], bytearray 2.7 [0c 416718q 0f 0s 0p], divmod 2.6 [14995c 20q 0f 0s 0p], staticmethod 2.6 [0c 2816q 0f 0s 0p], ConnectionError 2.5 [0c 0q 0f 0s 0p], EOFError 2.5 [0c 154q 0f 0s 0p], iter 2.5 [13908c 0q 0f 0s 0p], UnicodeDecodeError 2.5 [0c 0q 0f 0s 0p], NotImplementedError 2.5 [0c 0q 0f 0s 0p], ArithmeticError 2.4 [0c 0q 0f 0s 0p], oct 2.4 [0c 0q 0f 0s 0p], DeprecationWarning 2.4 [0c 573q 0f 0s 0p], OverflowError 2.3 [0c 0q 0f 0s 0p], callable 2.2 [331c 0q 0f 0s 0p], FileExistsError 2.2 [0c 0q 0f 0s 0p], UserWarning 2.1 [0c 23q 0f 0s 0p], ConnectionResetError 2.1 [0c 0q 0f 0s 0p], SystemExit 2.0 [0c 73q 0f 0s 0p], ascii 2.0* [56697c 0q 22f 0s 0p], breakpoint 2.0* [716c 2979q 0f 0s 0p], MemoryError 2.0* [0c 43q 0f 0s 0p], slice 2.0* [0c 0q 0f 0s 0p], TimeoutError 2.0* [0c 16q 0f 0s 0p], Warning 2.0* [0c 0q 0f 0s 0p], IndentationError 2.0* [0c 0q 0f 0s 0p]

## Memory leak (6)

FutureWarning 1.9 [0c 30q 0f 0s 0p], SystemError 1.9 [0c 92q 0f 0s 0p], StopIteration 1.6 [0c 73q 0f 0s 0p], Ellipsis 1.4 [17646c 0q 1f 0s 0p], memoryview 1.4 [0c 146q 0f 0s 0p], ReferenceError 1.0* [0c 552q 0f 0s 0p]

## Race condition (0)



## Heisenbug (34)

BrokenPipeError 1.9 [0c 0q 0f 0s 0p], UnicodeError 1.9 [0c 0q 0f 0s 0p], FloatingPointError 1.9 [0c 0q 0f 0s 0p], aiter 1.8 [0c 0q 0f 0s 0p], UnboundLocalError 1.8 [0c 0q 0f 0s 0p], RuntimeWarning 1.8 [0c 0q 0f 0s 0p], LookupError 1.8 [0c 0q 0f 0s 0p], delattr 1.7 [0c 0q 0f 0s 0p], NotImplemented 1.7 [0c 0q 0f 0s 0p], ConnectionAbortedError 1.6 [0c 0q 0f 0s 0p], InterruptedError 1.6 [0c 0q 0f 0s 0p], BaseException 1.6 [0c 0q 0f 0s 0p], BlockingIOError 1.6 [0c 0q 0f 0s 0p], PendingDeprecationWarning 1.5 [0c 0q 0f 0s 0p], ChildProcessError 1.4 [0c 0q 0f 0s 0p], ResourceWarning 1.4 [0c 0q 0f 0s 0p], TabError 1.3 [0c 0q 0f 0s 0p], ExceptionGroup 1.3 [0c 0q 0f 0s 0p], UnicodeTranslateError 1.1 [0c 0q 0f 0s 0p], ProcessLookupError 1.1 [0c 0q 0f 0s 0p], NotADirectoryError 1.1 [0c 0q 0f 0s 0p], SyntaxWarning 1.1 [0c 0q 0f 0s 0p], BufferError 1.0 [0c 0q 0f 0s 0p], UnicodeEncodeError 1.0* [0c 0q 0f 0s 0p], ConnectionRefusedError 1.0* [0c 0q 0f 0s 0p], IsADirectoryError 1.0* [0c 0q 0f 0s 0p], UnicodeWarning 0.9 [0c 0q 0f 0s 0p], GeneratorExit 0.8 [0c 0q 0f 0s 0p], EncodingWarning 0.8 [0c 0q 0f 0s 0p], ImportWarning 0.8 [0c 0q 0f 0s 0p], BaseExceptionGroup 0.7 [0c 0q 0f 0s 0p], BytesWarning 0.7 [0c 0q 0f 0s 0p], StopAsyncIteration 0.6 [0c 0q 0f 0s 0p], PythonFinalizationError 0.3 [0c 0q 0f 0s 0p]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
