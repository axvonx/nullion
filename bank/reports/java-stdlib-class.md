# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

## java-stdlib-class

782 candidates; 610 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| System | 7280 | 843746 | 289398 | 0.99 | off-by-one | counts | npe | — |
| Method | 1405 | 330579 | 425818 | 0.96 | off-by-one | counts | npe | — |
| Process ⚠ counts said off-by-one | 4296 | 198776 | 201966 | 0.95 | leak | judge (override) | leak | — |
| Set | 13835 | 91244 | 238164 | 0.95 | off-by-one | counts | off-by-one | — |
| Function | 7664 | 138370 | 151091 | 0.95 | off-by-one | counts | npe | — |
| Image ⚠ counts said off-by-one | 1384 | 368444 | 159996 | 0.94 | leak | judge (override) | leak | — |
| Object | 2136 | 156426 | 131185 | 0.92 | off-by-one | counts | off-by-one | — |
| Objects ⚠ counts said off-by-one | 2136 | 156426 | 131185 | 0.92 | leak | judge (override) | leak | — |
| Type ⚠ counts said off-by-one | 7858 | 60648 | 83130 | 0.90 | race | judge (override) | race | — |
| Number | 7046 | 39285 | 134847 | 0.90 | off-by-one | counts | npe | — |
| Map | 4279 | 94497 | 76703 | 0.90 | off-by-one | counts | off-by-one | — |
| Locale ⚠ counts said off-by-one | 1629 | 126983 | 107866 | 0.90 | leak | judge (override) | leak | — |
| Parameter ⚠ counts said off-by-one | 3963 | 58262 | 113978 | 0.90 | race | judge (override) | race | — |
| Field ⚠ counts said off-by-one | 3548 | 67969 | 83100 | 0.89 | leak | judge (override) | leak | — |
| Point | 2179 | 74579 | 101803 | 0.89 | off-by-one | counts | npe | — |
| Provider ⚠ counts said off-by-one | 5695 | 13195 | 281828 | 0.89 | race | judge (override) | race | — |
| Class | 2771 | 58665 | 85968 | 0.88 | npe | counts | npe | — |
| Channel | 2377 | 112918 | 44823 | 0.88 | npe | counts | leak | — |
| Channels ⚠ counts said npe | 2377 | 112918 | 44823 | 0.88 | race | judge (override) | race | — |
| Key ⚠ counts said npe | 3383 | 39441 | 96480 | 0.88 | race | judge (override) | race | — |
| Security ⚠ counts said npe | 1374 | 144769 | 43098 | 0.87 | race | judge (override) | race | — |
| Module ⚠ counts said npe | 3944 | 47556 | 56003 | 0.87 | race | judge (override) | race | — |
| Comparable | 517 | 48367 | 208276 | 0.87 | npe | counts | npe | — |
| Comparator | 517 | 48367 | 208276 | 0.87 | npe | counts | npe | — |
| Properties | 2363 | 41026 | 82874 | 0.86 | npe | counts | leak | — |
| Event ⚠ counts said npe | 4695 | 61822 | 30422 | 0.86 | race | judge (override) | race | — |
| Long | 1656 | 38236 | 68506 | 0.85 | npe | counts | npe | — |
| Path | 1724 | 58821 | 40866 | 0.85 | npe | counts | npe | — |
| Paths | 1724 | 58821 | 40866 | 0.85 | npe | counts | leak | — |
| Policy ⚠ counts said npe | 1094 | 47549 | 58762 | 0.84 | race | judge (override) | race | — |
| Label | 973 | 41982 | 70887 | 0.84 | npe | counts | leak | — |
| Flow ⚠ counts said npe | 751 | 74805 | 40791 | 0.84 | heisenbug | judge (override) | heisenbug | — |
| Component | 955 | 36666 | 64249 | 0.83 | npe | counts | leak | — |
| Random | 334 | 69687 | 65916 | 0.83 | npe | counts | npe | — |
| Action ⚠ counts said npe | 999 | 38618 | 54463 | 0.83 | race | judge (override) | race | — |
| Observable | 291 | 42991 | 105604 | 0.83 | npe | counts | leak | — |
| Observer | 291 | 42991 | 105604 | 0.83 | npe | counts | leak | — |
| Future | 689 | 34982 | 66320 | 0.83 | npe | counts | leak | — |
| Container | 4301 | 10823 | 55776 | 0.82 | npe | counts | leak | — |
| Executable ⚠ counts said npe | 1848 | 22435 | 48014 | 0.82 | heisenbug | judge (override) | heisenbug | — |
| Vector | 584 | 48983 | 44120 | 0.82 | npe | counts | npe | — |
| Stream | 1357 | 46995 | 22830 | 0.82 | npe | counts | npe | — |
| Collection | 523 | 30094 | 65525 | 0.81 | npe | counts | npe | — |
| Collections | 523 | 30094 | 65525 | 0.81 | npe | counts | npe | — |
| Iterable | 468 | 37195 | 54258 | 0.81 | npe | counts | npe | — |
| Iterator | 468 | 37195 | 54258 | 0.81 | npe | counts | npe | — |
| Normalizer ⚠ counts said npe | 1690 | 22366 | 32728 | 0.81 | race | judge (override) | race | — |
| Format ⚠ counts said npe | 3667 | 21898 | 19056 | 0.81 | race | judge (override) | race | — |
| Frame | 1915 | 19216 | 32980 | 0.81 | npe | counts | leak | — |
| Delayed ⚠ counts said npe | 838 | 60097 | 18316 | 0.81 | heisenbug | judge (override) | heisenbug | — |
| Record | 1121 | 21259 | 27107 | 0.79 | npe | counts | leak | — |
| Short | 487 | 28967 | 34837 | 0.79 | npe | counts | npe | — |
| Arrays | 1656 | 34589 | 11019 | 0.79 | npe | counts | npe | — |
| Array | 1656 | 34589 | 11019 | 0.79 | npe | counts | leak | — |
| File | 10037 | 12021 | 8919 | 0.79 | npe | counts | npe | — |
| Files | 10037 | 12021 | 8919 | 0.79 | npe | counts | npe | — |
| Modifier | 1104 | 20474 | 22920 | 0.78 | npe | counts | leak | — |
| Annotation ⚠ counts said npe | 265 | 24420 | 47002 | 0.78 | heisenbug | judge (override) | heisenbug | — |
| Period | 1147 | 20483 | 18387 | 0.78 | npe | counts | leak | — |
| Robot ⚠ counts said npe | 9 | 166891 | 51301 | 0.77 | race | judge (override) | race | — |
| Consumer | 831 | 13946 | 23019 | 0.77 | npe | counts | npe | — |
| List | 4968 | 8273 | 11407 | 0.77 | npe | counts | off-by-one | — |
| Color | 454 | 35607 | 13246 | 0.77 | npe | counts | npe | — |
| Identity ⚠ counts said npe | 398 | 18053 | 27020 | 0.76 | heisenbug | judge (override) | heisenbug | — |
| Shape | 70 | 45740 | 34697 | 0.76 | npe | counts | leak | — |
| Integer | 1155 | 13002 | 14686 | 0.76 | npe | counts | off-by-one | — |
| Optional | 4975 | 6614 | 9966 | 0.76 | npe | counts | npe | — |
| Composite ⚠ counts said npe | 133 | 33689 | 21422 | 0.75 | race | judge (override) | race | — |
| Adjustable ⚠ counts said npe | 575 | 10966 | 22010 | 0.75 | heisenbug | judge (override) | heisenbug | — |
| Year ⚠ counts said npe | 292 | 9847 | 38541 | 0.75 | race | judge (override) | race | — |
| Window | 866 | 13518 | 13441 | 0.75 | npe | counts | leak | — |
| Stack | 1112 | 12660 | 10257 | 0.74 | npe | counts | npe | — |
| Runtime | 1023 | 8476 | 15324 | 0.74 | npe | counts | leak | — |
| Choice ⚠ counts said npe | 192 | 12006 | 31603 | 0.74 | race | judge (override) | race | — |
| Box ⚠ counts said npe | 168 | 15427 | 24199 | 0.74 | race | judge (override) | race | — |
| Authenticator ⚠ counts said npe | 264 | 31384 | 8189 | 0.73 | race | judge (override) | race | — |
| Graphics | 342 | 20084 | 10342 | 0.73 | npe | counts | leak | — |
| Dimension | 42 | 18971 | 41084 | 0.73 | npe | counts | leak | — |
| Character | 612 | 13086 | 9134 | 0.73 | npe | counts | npe | — |
| Renderer ⚠ counts said npe | 213 | 12296 | 18669 | 0.73 | heisenbug | judge (override) | heisenbug | — |
| Queue | 1842 | 13105 | 3806 | 0.72 | npe | counts | npe | — |
| Date | 4805 | 2622 | 8458 | 0.72 | npe | counts | npe | — |
| Package | 652 | 12314 | 7135 | 0.72 | npe | counts | leak | — |
| Signature ⚠ counts said npe | 379 | 19694 | 6342 | 0.72 | race | judge (override) | race | — |
| String | 1511 | 7877 | 5951 | 0.72 | npe | counts | off-by-one | — |
| Exchanger ⚠ counts said npe | 210 | 13937 | 12762 | 0.72 | heisenbug | judge (override) | heisenbug | — |
| Double | 221 | 17487 | 9153 | 0.72 | npe | counts | npe | — |
| Transparency ⚠ counts said npe | 264 | 9926 | 13570 | 0.71 | heisenbug | judge (override) | heisenbug | — |
| Clock | 1614 | 8275 | 3393 | 0.70 | npe | counts | leak | — |
| Boolean | 480 | 10581 | 5959 | 0.70 | npe | counts | npe | — |
| IO ⚠ counts said npe | 1439 | 1570 | 13871 | 0.69 | race | judge (override) | race | — |
| Thread | 1420 | 4953 | 3658 | 0.69 | npe | counts | npe | — |
| Serial ⚠ counts said npe | 977 | 5493 | 3263 | 0.68 | heisenbug | judge (override) | heisenbug | — |
| Enumeration | 590 | 5121 | 4315 | 0.67 | npe | counts | leak | — |
| Principal ⚠ counts said npe | 163 | 7100 | 6576 | 0.67 | race | judge (override) | race | — |
| Duration | 263 | 4063 | 6295 | 0.66 | npe | counts | leak | — |
| Member ⚠ counts said npe | 700 | 2299 | 5368 | 0.66 | race | judge (override) | race | — |
| Proxy ⚠ counts said npe | 83 | 5840 | 8268 | 0.66 | race | judge (override) | race | — |
| Gatherer ⚠ counts said npe | 204 | 3436 | 7177 | 0.65 | heisenbug | judge (override) | heisenbug | — |
| Gatherers ⚠ counts said npe | 204 | 3436 | 7177 | 0.65 | heisenbug | judge (override) | heisenbug | — |
| Certificate ⚠ counts said npe | 120 | 6172 | 4936 | 0.65 | race | judge (override) | race | — |
| Reader | 390 | 2805 | 4233 | 0.65 | npe | counts | npe | — |
| Byte | 3395 | 1059 | 2029 | 0.64 | npe | counts | npe | — |
| Float | 124 | 5883 | 3439 | 0.64 | npe | counts | npe | — |
| Dictionary ⚠ counts said npe | 32 | 9268 | 4447 | 0.63 | race | judge (override) | race | — |
| Panel | 129 | 6435 | 2243 | 0.63 | npe | counts | leak | — |
| Permission ⚠ counts said npe | 483 | 2133 | 2385 | 0.62 | race | judge (override) | race | — |
| Permissions ⚠ counts said npe | 483 | 2133 | 2385 | 0.62 | heisenbug | judge (override) | heisenbug | — |
| URL | 336 | 1091 | 5480 | 0.62 | npe | counts | npe | — |
| Math | 86 | 2951 | 4953 | 0.62 | npe | counts | off-by-one | — |
| Readable ⚠ counts said npe | 223 | 1867 | 3508 | 0.61 | heisenbug | judge (override) | heisenbug | — |
| Guard ⚠ counts said npe | 163 | 2478 | 2313 | 0.60 | heisenbug | judge (override) | heisenbug | — |
| Timestamp ⚠ counts said npe | 734 | 935 | 2120 | 0.60 | heisenbug | judge (override) | heisenbug | — |
| Month | 192 | 586 | 3977 | 0.58 | npe | counts | leak | — |
| Pipe ⚠ counts said npe | 297 | 2446 | 683 | 0.58 | race | judge (override) | race | — |
| Predicate | 12 | 3832 | 3575 | 0.58 | npe | counts | npe | — |
| Void ⚠ counts said npe | 1691 | 654 | 674 | 0.57 | race | judge (override) | race | — |
| Desktop ⚠ counts said npe | 70 | 2615 | 1400 | 0.57 | race | judge (override) | race | — |
| Writer | 232 | 1422 | 1101 | 0.57 | npe | counts | npe | — |
| Scanner | 49 | 2388 | 1790 | 0.57 | npe | counts | npe | — |
| Polygon | 4 | 6227 | 2925 | 0.56 | npe | counts | leak | — |
| Toolkit ⚠ counts said npe | 4 | 5573 | 3220 | 0.56 | race | judge (override) | race | — |
| Rectangle | 161 | 1555 | 975 | 0.56 | npe | counts | leak | — |
| Stroke | 8 | 6264 | 1679 | 0.56 | leak | counts | race | — |
| Instant | 30 | 2151 | 2021 | 0.56 | leak | counts | leak | — |
| Dialog | 12 | 4126 | 1769 | 0.56 | leak | counts | leak | — |
| Socket | 1318 | 583 | 349 | 0.54 | leak | counts | npe | — |
| Selector | 91 | 745 | 1583 | 0.54 | leak | counts | race | — |
| Supplier | 54 | 3161 | 525 | 0.54 | leak | counts | npe | — |
| Font | 173 | 1092 | 570 | 0.53 | leak | counts | leak | — |
| Paint | 8 | 2972 | 1302 | 0.53 | leak | counts | race | — |
| Menu | 261 | 975 | 387 | 0.53 | leak | counts | leak | — |
| Button | 404 | 571 | 465 | 0.53 | leak | counts | leak | — |
| FileSystem | 2165 | 302 | 256 | 0.52 | leak | counts | race | — |
| FileSystems | 2165 | 302 | 256 | 0.52 | leak | counts | race | — |
| Timer | 795 | 532 | 233 | 0.52 | leak | counts | leak | — |
| Override | 365 | 233 | 761 | 0.51 | leak | counts | npe | — |
| Appendable | 226 | 192 | 1233 | 0.51 | leak | counts | race | — |
| Enum | 947 | 345 | 234 | 0.51 | leak | counts | npe | — |
| Spring ⚠ counts said leak | 4 | 2306 | 1092 | 0.50 | heisenbug | judge (override) | heisenbug | — |
| Icon | 22 | 1391 | 451 | 0.49 | leak | counts | leak | — |
| Collector | 31 | 858 | 480 | 0.48 | leak | counts | race | — |
| Collectors | 31 | 858 | 480 | 0.48 | leak | counts | npe | — |
| Console | 524 | 304 | 171 | 0.48 | leak | counts | leak | — |
| Cursor | 127 | 432 | 269 | 0.47 | leak | counts | race | — |
| Constructor | 44 | 324 | 423 | 0.46 | leak | counts | leak | — |
| KeyStroke | 15 | 1023 | 265 | 0.46 | leak | counts | race | — |
| Deprecated | 451 | 134 | 176 | 0.45 | leak | counts | leak | — |
| Calendar | 6 | 836 | 409 | 0.45 | leak | counts | npe | — |
| PEM ⚠ counts said leak | 28 | 418 | 195 | 0.43 | heisenbug | judge (override) | heisenbug | — |
| Currency | 0 | 1009 | 712 | 0.43 | leak | counts | leak | — |
| Canvas | 3 | 532 | 485 | 0.42 | leak | counts | leak | — |
| Executor | 6 | 158 | 799 | 0.41 | leak | counts | leak | — |
| Executors | 6 | 158 | 799 | 0.41 | leak | counts | leak | — |
| Signer ⚠ counts said leak | 8 | 247 | 281 | 0.40 | heisenbug | judge (override) | heisenbug | — |
| Runnable | 82 | 43 | 241 | 0.39 | leak | counts | npe | — |
| URI | 10 | 186 | 128 | 0.37 | leak | counts | leak | — |
| CodeSigner ⚠ counts said leak | 0 | 873 | 133 | 0.37 | heisenbug | judge (override) | heisenbug | — |
| Semaphore | 132 | 126 | 31 | 0.37 | leak | counts | leak | — |
| Collator | 2 | 107 | 222 | 0.34 | leak | counts | race | — |
| Serializable | 0 | 279 | 134 | 0.33 | leak | counts | npe | — |
| Callable | 7 | 29 | 121 | 0.31 | race | counts | leak | — |
| Painter | 0 | 131 | 115 | 0.31 | race | counts | heisenbug | — |
| TreeMap ⚠ counts said race | 1 | 204 | 28 | 0.29 | npe | judge (override) | npe | — |
| IDN | 3 | 72 | 48 | 0.29 | race | counts | heisenbug | — |
| UUID ⚠ counts said race | 235 | 12 | 14 | 0.29 | npe | judge (override) | npe | — |
| Hashtable ⚠ counts said race | 41 | 20 | 19 | 0.27 | npe | judge (override) | npe | — |
| Formattable | 15 | 38 | 14 | 0.26 | race | counts | heisenbug | — |
| Formatter | 15 | 38 | 14 | 0.26 | race | counts | race | — |
| Base64 | 11 | 21 | 29 | 0.26 | race | counts | leak | — |
| BitSet | 42 | 10 | 11 | 0.24 | race | counts | leak | — |
| Deque | 0 | 63 | 25 | 0.23 | race | counts | leak | — |
| Insets | 0 | 57 | 16 | 0.22 | heisenbug | counts | race | — |
| Phaser | 0 | 38 | 21 | 0.21 | heisenbug | counts | heisenbug | — |
| KeyStore | 11 | 14 | 9 | 0.21 | heisenbug | counts | race | — |
| Popup | 0 | 22 | 21 | 0.20 | heisenbug | counts | heisenbug | — |
| Checkbox ⚠ counts said heisenbug | 0 | 13 | 26 | 0.19 | leak | judge (override) | leak | — |
| BiFunction ⚠ counts said heisenbug | 0 | 59 | 5 | 0.19 | leak | judge (override) | leak | — |
| HashMap ⚠ counts said heisenbug | 1 | 12 | 15 | 0.18 | off-by-one | judge (override) | off-by-one | — |
| Bidi | 1 | 17 | 5 | 0.16 | heisenbug | counts | heisenbug | — |
| TimeZone | 2 | 4 | 9 | 0.15 | leak | judge | leak | — |
| Scrollbar | 0 | 14 | 6 | 0.15 | heisenbug | counts | race | — |
| Cloneable | 0 | 4 | 8 | 0.12 | leak | judge | leak | — |
| FileStore | 0 | 21 | 1 | 0.12 | heisenbug | counts | heisenbug | — |
| KeyPair | 5 | 0 | 9 | 0.11 | race | judge | race | — |
| LinkedList | 1 | 4 | 2 | 0.10 | npe | judge | npe | — |
| Scrollable | 0 | 4 | 3 | 0.09 | heisenbug | judge | heisenbug | — |
| RandomAccess | 0 | 3 | 3 | 0.09 | race | judge | race | — |
| ArrayList | 0 | 4 | 2 | 0.09 | npe | judge | npe | — |
| ThreadGroup | 2 | 1 | 2 | 0.08 | race | judge | race | — |
| LongStream | 0 | 2 | 3 | 0.08 | race | judge | race | — |
| HashSet | 0 | 3 | 2 | 0.08 | npe | judge | npe | — |
| OpenOption | 0 | 3 | 2 | 0.08 | race | judge | race | — |
| ClassLoader | 0 | 5 | 1 | 0.08 | leak | judge | leak | — |
| Watchable | 0 | 4 | 1 | 0.07 | heisenbug | judge | heisenbug | — |
| TextField | 0 | 2 | 2 | 0.07 | leak | judge | leak | — |
| Externalizable | 0 | 1 | 2 | 0.06 | race | judge | race | — |
| CountDownLatch | 0 | 1 | 2 | 0.06 | race | judge | race | — |
| PublicKey | 0 | 1 | 2 | 0.06 | race | judge | race | — |
| SecurityManager | 0 | 2 | 1 | 0.06 | leak | judge | leak | — |
| ActionMap | 0 | 2 | 1 | 0.06 | race | judge | race | — |
| ResourceBundle | 0 | 1 | 1 | 0.04 | leak | judge | leak | — |
| Spliterator | 0 | 1 | 1 | 0.04 | race | judge | race | — |
| Spliterators | 0 | 1 | 1 | 0.04 | heisenbug | judge | heisenbug | — |
| Closeable | 0 | 1 | 1 | 0.04 | leak | judge | leak | — |
| BlockingQueue | 0 | 1 | 1 | 0.04 | leak | judge | leak | — |
| IntStream | 0 | 2 | 0 | 0.03 | leak | judge | leak | — |
| EventQueue | 0 | 2 | 0 | 0.03 | race | judge | race | — |
| LayoutManager | 0 | 2 | 0 | 0.03 | leak | judge | leak | — |
| MenuBar | 0 | 2 | 0 | 0.03 | leak | judge | leak | — |
| TreeSet | 0 | 0 | 1 | 0.02 | npe | judge | npe | — |
| FileReader | 0 | 0 | 1 | 0.02 | npe | judge | npe | — |
| ConcurrentHashMap | 0 | 0 | 1 | 0.02 | leak | judge | leak | — |
| ConcurrentSkipListMap | 0 | 0 | 1 | 0.02 | heisenbug | judge | heisenbug | — |
| ForkJoinPool | 0 | 0 | 1 | 0.02 | race | judge | race | — |
| ThreadLocalRandom | 0 | 0 | 1 | 0.02 | race | judge | race | — |
| TransferQueue | 0 | 0 | 1 | 0.02 | heisenbug | judge | heisenbug | — |
| LocalTime | 0 | 0 | 1 | 0.02 | leak | judge | leak | — |
| URLEncoder | 0 | 0 | 1 | 0.02 | leak | judge | leak | — |
| CryptoPrimitive | 0 | 0 | 1 | 0.02 | heisenbug | judge | heisenbug | — |
| MessageDigest | 0 | 0 | 1 | 0.02 | leak | judge | leak | — |
| SecureRandom | 0 | 0 | 1 | 0.02 | leak | judge | leak | — |
| AbstractCollection | 0 | 1 | 0 | 0.02 | race | judge | race | — |
| TimerTask | 0 | 1 | 0 | 0.02 | leak | judge | leak | — |
| DataInput | 0 | 1 | 0 | 0.02 | race | judge | race | — |
| InputStream | 0 | 1 | 0 | 0.02 | npe | judge | npe | — |
| AccessMode | 0 | 1 | 0 | 0.02 | heisenbug | judge | heisenbug | — |
| ConcurrentLinkedQueue | 0 | 1 | 0 | 0.02 | race | judge | race | — |
| MediaTracker | 0 | 1 | 0 | 0.02 | race | judge | race | — |
| SplashScreen | 0 | 1 | 0 | 0.02 | heisenbug | judge | heisenbug | — |
| StackWalker | 1 | 0 | 0 | 0.02 | heisenbug | judge | heisenbug | — |
| EventObject | 1 | 0 | 0 | 0.02 | race | judge | race | — |
| AutoCloseable ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| CharSequence ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ClassValue ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FunctionalInterface ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| InheritableThreadLocal ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ModuleLayer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ProcessBuilder ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ProcessHandle ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| RuntimePermission ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SafeVarargs ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ScopedValue ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| StackTraceElement ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| StrictMath ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| StringBuffer ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| StringBuilder ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| SuppressWarnings ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ThreadLocal ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| AbstractList ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| AbstractMap ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| AbstractQueue ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| AbstractSequentialList ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AbstractSet ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ArrayDeque ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| DoubleSummaryStatistics ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| EnumMap ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| EnumSet ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| EventListener ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| EventListenerProxy ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FormattableFlags ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GregorianCalendar ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| HexFormat ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| IdentityHashMap ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| IntSummaryStatistics ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| LinkedHashMap ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| LinkedHashSet ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ListIterator ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ListResourceBundle ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| LongSummaryStatistics ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| NavigableMap ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| NavigableSet ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| OptionalDouble ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| OptionalInt ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| OptionalLong ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| PrimitiveIterator ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PriorityQueue ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| PropertyPermission ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PropertyResourceBundle ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SequencedCollection ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| SequencedMap ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| SequencedSet ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ServiceLoader ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| SimpleTimeZone ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SortedMap ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| SortedSet ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| SplittableRandom ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| StringJoiner ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| StringTokenizer ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| WeakHashMap ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| BufferedInputStream ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| BufferedOutputStream ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| BufferedReader ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| BufferedWriter ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ByteArrayInputStream ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ByteArrayOutputStream ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| CharArrayReader ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| CharArrayWriter ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| DataInputStream ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| DataOutput ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| DataOutputStream ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| FileDescriptor ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| FileFilter ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| FileInputStream ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| FileOutputStream ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| FilePermission ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FileWriter ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| FilenameFilter ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| FilterInputStream ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| FilterOutputStream ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| FilterReader ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FilterWriter ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Flushable ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| InputStreamReader ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| LineNumberInputStream ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LineNumberReader ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ObjectInput ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ObjectInputFilter ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ObjectInputStream ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ObjectInputValidation ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ObjectOutput ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ObjectOutputStream ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ObjectStreamClass ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ObjectStreamConstants ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ObjectStreamField ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| OutputStream ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| OutputStreamWriter ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| PipedInputStream ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| PipedOutputStream ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| PipedReader ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| PipedWriter ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| PrintStream ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| PrintWriter ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| PushbackInputStream ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| PushbackReader ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| RandomAccessFile ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| SequenceInputStream ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| SerializablePermission ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| StreamTokenizer ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| StringBufferInputStream | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| StringReader ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| StringWriter ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| CopyOption ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| DirectoryStream ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| FileVisitOption ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FileVisitResult ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| FileVisitor ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| LinkOption ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LinkPermission ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PathMatcher ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| SecureDirectoryStream ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SimpleFileVisitor ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| StandardCopyOption ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| StandardOpenOption ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| StandardWatchEventKinds ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| WatchEvent ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| WatchKey ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| WatchService ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| AsynchronousByteChannel ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AsynchronousChannel ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AsynchronousChannelGroup ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AsynchronousFileChannel ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| AsynchronousServerSocketChannel ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AsynchronousSocketChannel ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ByteChannel ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| CompletionHandler ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| DatagramChannel ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| FileChannel ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| FileLock ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| GatheringByteChannel ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| InterruptibleChannel ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MembershipKey ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MulticastChannel ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NetworkChannel ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ReadableByteChannel ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ScatteringByteChannel ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SeekableByteChannel ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| SelectableChannel ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| SelectionKey ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ServerSocketChannel ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| SocketChannel ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| WritableByteChannel ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| AbstractExecutorService ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ArrayBlockingQueue ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| BlockingDeque ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| CompletableFuture ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| CompletionService ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CompletionStage ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ConcurrentLinkedDeque ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ConcurrentMap ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ConcurrentNavigableMap ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ConcurrentSkipListSet ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CopyOnWriteArrayList ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| CopyOnWriteArraySet ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CountedCompleter ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CyclicBarrier ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| DelayQueue ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ExecutorCompletionService ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ExecutorService ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ForkJoinTask ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ForkJoinWorkerThread ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FutureTask ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| LinkedBlockingDeque ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| LinkedBlockingQueue ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| LinkedTransferQueue ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PriorityBlockingQueue ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| RecursiveAction ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| RecursiveTask ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| RejectedExecutionHandler ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| RunnableFuture ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RunnableScheduledFuture ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ScheduledExecutorService ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ScheduledFuture ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ScheduledThreadPoolExecutor ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| StructuredTaskScope ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SubmissionPublisher ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SynchronousQueue ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ThreadFactory ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ThreadPoolExecutor ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| TimeUnit ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| BaseStream ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DoubleStream ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| StreamSupport ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BiConsumer ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| BiPredicate ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| BinaryOperator ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| BooleanSupplier ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| DoubleBinaryOperator ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DoubleConsumer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DoubleFunction ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DoublePredicate ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DoubleSupplier ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DoubleToIntFunction ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DoubleToLongFunction ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DoubleUnaryOperator ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IntBinaryOperator ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| IntConsumer ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| IntFunction ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| IntPredicate ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| IntSupplier ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| IntToDoubleFunction ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IntToLongFunction ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IntUnaryOperator ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| LongBinaryOperator ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LongConsumer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LongFunction ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LongPredicate ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LongSupplier ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LongToDoubleFunction ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LongToIntFunction ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LongUnaryOperator ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ObjDoubleConsumer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ObjIntConsumer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ObjLongConsumer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ToDoubleBiFunction ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ToDoubleFunction ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ToIntBiFunction ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ToIntFunction ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ToLongBiFunction ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ToLongFunction ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| UnaryOperator ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| DayOfWeek ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| InstantSource ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LocalDate ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| LocalDateTime ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| MonthDay ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| OffsetDateTime ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| OffsetTime ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| YearMonth ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ZoneId ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ZoneOffset ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ZonedDateTime ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| AttributedCharacterIterator ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AttributedString ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BreakIterator ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| CharacterIterator ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ChoiceFormat ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| CollationElementIterator ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CollationKey ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CompactNumberFormat ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DateFormat ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| DateFormatSymbols ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DecimalFormat ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| DecimalFormatSymbols ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| FieldPosition ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MessageFormat ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| NumberFormat ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ParsePosition ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RuleBasedCollator ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SimpleDateFormat ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| StringCharacterIterator ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CacheRequest ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CacheResponse ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ContentHandler ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ContentHandlerFactory ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CookieHandler ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CookieManager ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| CookiePolicy ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CookieStore ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DatagramPacket ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| DatagramSocket ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| DatagramSocketImpl ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DatagramSocketImplFactory ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FileNameMap ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HttpCookie ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| HttpURLConnection ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Inet4Address ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Inet6Address ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| InetAddress ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| InetSocketAddress ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| InterfaceAddress ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| JarURLConnection ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MulticastSocket ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| NetPermission ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NetworkInterface ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| PasswordAuthentication ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ProtocolFamily ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ProxySelector ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ResponseCache ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SecureCacheResponse ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ServerSocket ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| SocketAddress ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| SocketImpl ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SocketImplFactory ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SocketOption ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SocketOptions ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SocketPermission ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| StandardProtocolFamily ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| StandardSocketOptions ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| URLClassLoader ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| URLConnection ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| URLDecoder ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| URLPermission ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| URLStreamHandler ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| URLStreamHandlerFactory ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| UnixDomainSocketAddress ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AccessControlContext ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AccessController ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| AlgorithmConstraints ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AlgorithmParameterGenerator ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AlgorithmParameterGeneratorSpi ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AlgorithmParameters ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AlgorithmParametersSpi ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AllPermission ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AsymmetricKey ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AuthProvider ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BasicPermission ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CodeSource ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DigestInputStream ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DigestOutputStream ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DomainCombiner ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DomainLoadStoreParameter ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DrbgParameters ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GuardedObject ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IdentityScope ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| KeyFactory ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| KeyFactorySpi ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| KeyPairGenerator ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| KeyPairGeneratorSpi ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| KeyRep ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| KeyStoreSpi ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MessageDigestSpi ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PKCS12Attribute ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PermissionCollection ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PolicySpi ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PrivateKey ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| PrivilegedAction ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| PrivilegedExceptionAction ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ProtectionDomain ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SecureClassLoader ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SecureRandomParameters ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SecureRandomSpi ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SecurityPermission ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SignatureSpi ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SignedObject ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| URIParameter ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| UnresolvedPermission ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AccessFlag ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AccessibleObject ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| AnnotatedArrayType ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AnnotatedElement ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| AnnotatedParameterizedType ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AnnotatedType ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AnnotatedTypeVariable ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AnnotatedWildcardType ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ClassFileFormatVersion ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GenericArrayType ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GenericDeclaration ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| InvocationHandler ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ParameterizedType ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| RecordComponent ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ReflectPermission ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TypeVariable ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| WildcardType ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AWTEvent ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| AWTEventMulticaster ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AWTKeyStroke ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AWTPermission ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ActiveEvent ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AlphaComposite ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| BasicStroke ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| BorderLayout ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| BufferCapabilities ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CardLayout ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| CheckboxGroup ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| CheckboxMenuItem ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ComponentOrientation ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CompositeContext ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ContainerOrderFocusTraversalPolicy ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DefaultFocusTraversalPolicy ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DefaultKeyboardFocusManager ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DisplayMode ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FileDialog ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| FlowLayout ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| FocusTraversalPolicy ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FontMetrics ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| GradientPaint ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Graphics2D ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| GraphicsConfigTemplate ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GraphicsConfiguration ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GraphicsDevice ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| GraphicsEnvironment ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| GridBagConstraints ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| GridBagLayout ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| GridLayout ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ImageCapabilities ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ItemSelectable ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| JobAttributes ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| KeyEventDispatcher ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| KeyEventPostProcessor ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| KeyboardFocusManager ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LayoutManager2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LinearGradientPaint ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MenuComponent ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| MenuContainer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MenuItem ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| MenuShortcut ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MouseInfo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MultipleGradientPaint ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PageAttributes ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PaintContext ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PointerInfo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PopupMenu ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| PrintGraphics ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PrintJob ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RadialGradientPaint ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RenderingHints ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ScrollPane ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| SecondaryLoop ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SystemColor ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SystemTray ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Taskbar ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TextArea ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| TextComponent ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| TexturePaint ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TrayIcon ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| AbstractAction ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| AbstractButton ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| AbstractCellEditor ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AbstractListModel ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| AbstractSpinnerModel ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BorderFactory ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| BoundedRangeModel ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BoxLayout ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ButtonGroup ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ButtonModel ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| CellEditor ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CellRendererPane ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ComboBoxEditor ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ComboBoxModel ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ComponentInputMap ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DebugGraphics ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DefaultBoundedRangeModel ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DefaultButtonModel ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DefaultCellEditor ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DefaultComboBoxModel ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| DefaultDesktopManager ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DefaultFocusManager ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DefaultListCellRenderer ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| DefaultListModel ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| DefaultListSelectionModel ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DefaultRowSorter ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DefaultSingleSelectionModel ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DesktopManager ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DropMode ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FocusManager ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GrayFilter ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GroupLayout ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ImageIcon ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| InputMap ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| InputVerifier ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| JButton ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| JCheckBox ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| JCheckBoxMenuItem ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| JColorChooser ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| JComboBox ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| JComponent ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| JDesktopPane ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| JDialog ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| JEditorPane ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| JFileChooser ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| JFormattedTextField ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| JFrame ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| JInternalFrame ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| JLabel ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| JLayer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| JLayeredPane ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| JList ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| JMenu ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| JMenuBar ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| JMenuItem ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| JOptionPane ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| JPanel ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| JPasswordField ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| JPopupMenu ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| JProgressBar ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| JRadioButton ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| JRadioButtonMenuItem ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| JRootPane ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| JScrollBar ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| JScrollPane ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| JSeparator ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| JSlider ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| JSpinner ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| JSplitPane ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| JTabbedPane ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| JTable ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| JTextArea ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| JTextField ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| JTextPane ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| JToggleButton ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| JToolBar ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| JToolTip ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| JTree ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| JViewport ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| JWindow ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| LayoutFocusTraversalPolicy ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LayoutStyle ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ListCellRenderer ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ListModel ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ListSelectionModel ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| LookAndFeel ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| MenuElement ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MenuSelectionManager ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MutableComboBoxModel ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| OverlayLayout ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PopupFactory ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ProgressMonitor ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ProgressMonitorInputStream ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RepaintManager ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| RootPaneContainer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RowFilter ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RowSorter ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ScrollPaneConstants ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ScrollPaneLayout ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SingleSelectionModel ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SizeRequirements ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SizeSequence ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SortOrder ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SortingFocusTraversalPolicy ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SpinnerDateModel ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SpinnerListModel ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SpinnerModel ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SpinnerNumberModel ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| SpringLayout ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| SwingConstants ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| SwingContainer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SwingUtilities ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| SwingWorker ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ToolTipManager ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TransferHandler ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| UIDefaults ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| UIManager ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ViewportLayout ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| WindowConstants ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LazyConstant ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ListFormat ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BinaryEncodable ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PEMDecoder ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PEMEncoder ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ScrollPaneAdjustable ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| InternalFrameFocusTraversalPolicy ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): IO (counts said npe, now race), Module (counts said npe, now race), Process (counts said off-by-one, now leak), Readable (counts said npe, now heisenbug), Void (counts said npe, now race), Dictionary (counts said npe, now race), HashMap (counts said heisenbug, now off-by-one), Hashtable (counts said race, now npe), Locale (counts said off-by-one, now leak), Objects (counts said off-by-one, now leak), TreeMap (counts said race, now npe), UUID (counts said race, now npe), Serial (counts said npe, now heisenbug), Channels (counts said npe, now race), Pipe (counts said npe, now race), Delayed (counts said npe, now heisenbug), Exchanger (counts said npe, now heisenbug), Flow (counts said npe, now heisenbug), Gatherer (counts said npe, now heisenbug), Gatherers (counts said npe, now heisenbug), BiFunction (counts said heisenbug, now leak), Year (counts said npe, now race), Annotation (counts said npe, now heisenbug), Format (counts said npe, now race), Normalizer (counts said npe, now race), Authenticator (counts said npe, now race), Proxy (counts said npe, now race), Certificate (counts said npe, now race), CodeSigner (counts said leak, now heisenbug), Guard (counts said npe, now heisenbug), Identity (counts said npe, now heisenbug), Key (counts said npe, now race), Permission (counts said npe, now race), Permissions (counts said npe, now heisenbug), Policy (counts said npe, now race), Principal (counts said npe, now race), Provider (counts said off-by-one, now race), Security (counts said npe, now race), Signature (counts said npe, now race), Signer (counts said leak, now heisenbug), Timestamp (counts said npe, now heisenbug), Executable (counts said npe, now heisenbug), Field (counts said off-by-one, now leak), Member (counts said npe, now race), Parameter (counts said off-by-one, now race), Type (counts said off-by-one, now race), Adjustable (counts said npe, now heisenbug), Checkbox (counts said heisenbug, now leak), Choice (counts said npe, now race), Composite (counts said npe, now race), Desktop (counts said npe, now race), Event (counts said npe, now race), Image (counts said off-by-one, now leak), Robot (counts said npe, now race), Toolkit (counts said npe, now race), Transparency (counts said npe, now heisenbug), Action (counts said npe, now race), Box (counts said npe, now race), Renderer (counts said npe, now heisenbug), Spring (counts said leak, now heisenbug), PEM (counts said leak, now heisenbug)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none


## Precision sample

20/20 sampled answers are members (100%); 18/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-12-06 09:14 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/java-stdlib-class.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine are PRELIMINARY (StringBufferInputStream; no Works on my machine): the owner confirms or swaps them (reasons and contenders in the report)
- scripts/bank/obvious-draft/java-stdlib-class.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 774, pass B kept 783 of 962 harvested lines |
| obvious coverage | PASS | 37/37 obvious answers accepted |
| head recall | PASS | head 35/37 well-known probe answers playable (95%, bar 80% for claude-sonnet-5-5); all depths 156/183 (85%); 0 Inbox-only, 27 added to the Inbox; misses: Cleaner, ByteBuffer, MappedByteBuffer, ReentrantLock, StampedLock, LongAdder, VarHandle, DateTimeFormatter, BigInteger, MathContext, TemporalAdjusters, HttpClient ... (design/recall/java-stdlib-class-probe.md) |
| link coverage | WARN | 1/779 answers have an article (1 found now) (0%); score.py looks up the rest itself |
| precision | PASS | 20/20 sampled answers are members (100%), 18/20 with acceptable tier |
| answer count | PASS | 779 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | no existing category shares 10% of its answers |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 9 | 9 |
| Works on my machine | 0 | 0 |
| Null pointer exception | 95 | 95 |
| Memory leak | 141 | 141 |
| Race condition | 244 | 244 |
| Heisenbug | 289 | 289 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 32.

Source gaps (report only, adopting a source is the owner's call): 28 listed answers the bank lacks; 23 proposed sources exist (design/source-audit/java-stdlib-class.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: StringBufferInputStream**: cautionary: It was deprecated in JDK 1.1 because it truncates each char to its low 8 bits instead of encoding it, and it was never removed from the JDK.
- **Works on my machine: none**: Nothing passes all three tests: Hashtable and Phaser are known but sincerely typed by many, and the rest are obscure or mid-depth rather than a known in-joke.

Contenders:

- Bit Flip: Spring: oddity: The standard library has its own class named Spring, javax.swing.Spring, a layout constraint for SpringLayout that is unrelated to the Spring Framework.
- Bit Flip: LineNumberInputStream: cautionary: It was deprecated in JDK 1.1 because it wrongly assumes bytes represent characters, and LineNumberReader replaced it, but it still ships in the JDK.
- Works on my machine: Hashtable: Its lowercase 't' (not HashTable) is the classic Java naming inconsistency people tease, but it is also a textbook answer many would type sincerely.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## java-stdlib-class
_Name a Java standard library class_

Works on my machine:
- [ ] Phaser
- [ ] Hashtable
- [ ] Exchanger
- [ ] ForkJoinPool
- [ ] other: 

Bit Flip:
- [ ] Robot
- [ ] SplashScreen
- [ ] ClassValue
- [ ] GrayFilter
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 44 |
| harvest | done | 4 |
| filter | done | 152 |
| compare | done | 0 |
| escalate | done | 9 |
| merge | done | 33 |
| aliases | done | 105 |
| recall | done | 83 |
| links | done | 0 |
| precision | done | 8 |
| search | done | 3 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 15:03 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (32): LazyConstant, BinaryEncodable, PEM, PEMDecoder, PEMEncoder, Cleaner, ByteBuffer, MappedByteBuffer, ReentrantLock, StampedLock, LongAdder, VarHandle, DateTimeFormatter, BigInteger, MathContext, TemporalAdjusters, HttpClient, Cipher, MethodHandle, MethodHandles, SSLContext, BufferedImage, DataSource, ImageIO, Connection, PreparedStatement, StandardCharsets, Thread.State, ChronoUnit, RoundingMode, RetentionPolicy, ElementType.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/java-stdlib-class.md: 0.
- Left for you in the Inbox: 0 (0 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-25 11:57 UTC (Sonnet; its 3 unsure to Opus, which answered 3; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (99): AbstractMap.SimpleEntry, ActionListener, AffineTransform, Arena, AtomicLong, AtomicReference, Base64.Encoder, BasicFileAttributes, ByteOrder, CRC32, CharBuffer, Character.UnicodeBlock, Charset, CharsetDecoder, ChronoField, Collector.Characteristics, Condition, DefaultMutableTreeNode, DefaultTableModel, DocumentBuilder, DocumentBuilderFactory, DriverManager, EmptyBorder, Flow.Subscriber, FormatStyle, GCMParameterSpec, GZIPInputStream, HijrahDate, HttpRequest, HttpResponse, InitialContext, IntBuffer, JTextComponent, JapaneseDate, JarFile, KeyEvent, KeyGenerator, KeyListener, LambdaMetafactory, Locale.Builder, LockSupport, Logger, MBeanServer, Mac, Map.Entry, Matcher, MemorySegment, ModuleDescriptor, MouseAdapter, MouseEvent, NimbusLookAndFeel, PKCS8EncodedKeySpec, Pattern, PhantomReference, PosixFilePermission, Preferences, ProcessBuilder.Redirect, RSAPublicKey, Rectangle2D, ReentrantReadWriteLock, ResultSet, Retention, SSLSocket, SecretKeySpec, SoftReference, Stream.Builder, Temporal, Thread.Builder, Thread.UncaughtExceptionHandler, ThreadPoolExecutor.CallerRunsPolicy, TitledBorder, WeakReference, X509Certificate, ZipFile, ZoneRules, AbstractMap.SimpleImmutableEntry, Base64.Decoder, Calendar.Builder, FormatProcessor, Formatter.BigDecimalLayoutForm, Locale.Category, Locale.FilteringMode, Locale.IsoCountryCode, Locale.LanguageRange, PrimitiveIterator.OfDouble, PrimitiveIterator.OfInt, PrimitiveIterator.OfLong, ResourceBundle.Control, ServiceLoader.Provider, Spliterator.OfDouble, Spliterator.OfInt, Spliterator.OfLong, Spliterator.OfPrimitive, Spliterators.AbstractDoubleSpliterator, Spliterators.AbstractIntSpliterator, Spliterators.AbstractLongSpliterator, Spliterators.AbstractSpliterator, StringTemplate, StringTemplate.Processor.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/java-stdlib-class.md: 0.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
