# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: .NET, C#, System.

## dotnet-class

314 candidates; 251 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Type | 1702 | 7012 | 27145 | 0.97 | off-by-one | counts | npe | — |
| Memory ⚠ counts said off-by-one | 1221 | 8158 | 19782 | 0.96 | race | judge (override) | race | — |
| Task | 381 | 8734 | 67671 | 0.96 | off-by-one | counts | npe | — |
| Object | 264 | 11848 | 34740 | 0.96 | off-by-one | counts | off-by-one | — |
| Activator ⚠ counts said off-by-one | 285 | 9435 | 21650 | 0.93 | leak | judge (override) | leak | — |
| Single ⚠ counts said off-by-one | 288 | 5334 | 33843 | 0.92 | leak | judge (override) | leak | — |
| Environment | 71 | 11346 | 36011 | 0.92 | off-by-one | counts | npe | — |
| Monitor ⚠ counts said off-by-one | 277 | 16833 | 12529 | 0.92 | race | judge (override) | race | — |
| File | 1892 | 4145 | 3986 | 0.87 | npe | counts | npe | — |
| Range ⚠ counts said npe | 262 | 2169 | 22492 | 0.87 | race | judge (override) | race | — |
| Comparer ⚠ counts said npe | 59 | 3411 | 62425 | 0.86 | race | judge (override) | race | — |
| Group | 181 | 4292 | 12129 | 0.86 | npe | counts | leak | — |
| Capture ⚠ counts said npe | 243 | 1395 | 26736 | 0.85 | race | judge (override) | race | — |
| Match | 152 | 2736 | 16503 | 0.85 | npe | counts | leak | — |
| Path | 175 | 3065 | 12541 | 0.85 | npe | counts | npe | — |
| Guid | 96 | 3438 | 15798 | 0.85 | npe | counts | leak | — |
| Stream | 155 | 3480 | 7790 | 0.83 | npe | counts | leak | — |
| Random | 35 | 4035 | 16342 | 0.83 | npe | counts | npe | — |
| Encoder ⚠ counts said npe | 122 | 1583 | 18341 | 0.83 | race | judge (override) | race | — |
| Encoding | 122 | 1583 | 18341 | 0.83 | npe | counts | leak | — |
| Attribute | 363 | 1578 | 7957 | 0.82 | npe | counts | npe | — |
| Index ⚠ counts said npe | 223 | 2339 | 5962 | 0.82 | race | judge (override) | race | — |
| Decoder ⚠ counts said npe | 111 | 2249 | 10207 | 0.82 | race | judge (override) | race | — |
| Array | 176 | 2907 | 4632 | 0.81 | npe | counts | off-by-one | — |
| Version | 338 | 969 | 9386 | 0.81 | npe | counts | leak | — |
| Convert | 85 | 2155 | 6006 | 0.79 | npe | counts | npe | — |
| Queue | 246 | 2357 | 1891 | 0.78 | npe | counts | npe | — |
| Progress ⚠ counts said npe | 53 | 1158 | 11706 | 0.77 | race | judge (override) | race | — |
| Buffer | 503 | 934 | 1616 | 0.75 | npe | counts | leak | — |
| List | 594 | 355 | 3587 | 0.74 | npe | counts | off-by-one | — |
| Stack | 130 | 854 | 3988 | 0.74 | npe | counts | npe | — |
| Lock | 391 | 711 | 1139 | 0.72 | npe | counts | leak | — |
| Double | 19 | 1708 | 2973 | 0.71 | npe | counts | npe | — |
| Thread | 200 | 534 | 1542 | 0.70 | npe | counts | leak | — |
| String | 151 | 473 | 1449 | 0.68 | npe | counts | off-by-one | — |
| Overlapped ⚠ counts said npe | 24 | 492 | 3987 | 0.67 | heisenbug | judge (override) | heisenbug | — |
| Span ⚠ counts said npe | 15 | 204 | 7578 | 0.65 | race | judge (override) | race | — |
| Boolean | 30 | 478 | 1466 | 0.64 | npe | counts | npe | — |
| Half ⚠ counts said npe | 27 | 278 | 2407 | 0.63 | race | judge (override) | race | — |
| Volatile ⚠ counts said npe | 26 | 338 | 1055 | 0.61 | race | judge (override) | race | — |
| Byte | 345 | 82 | 680 | 0.60 | npe | counts | npe | — |
| Directory | 302 | 159 | 173 | 0.57 | npe | counts | npe | — |
| Delegate | 7 | 204 | 966 | 0.55 | leak | counts | leak | — |
| Math ⚠ counts said leak | 8 | 166 | 1067 | 0.55 | off-by-one | judge (override) | off-by-one | — |
| Dictionary | 1 | 367 | 1054 | 0.54 | leak | counts | npe | — |
| Socket | 135 | 81 | 179 | 0.53 | leak | counts | leak | — |
| Timer | 118 | 70 | 116 | 0.50 | leak | counts | leak | — |
| Lazy ⚠ counts said leak | 7 | 142 | 294 | 0.49 | heisenbug | judge (override) | heisenbug | — |
| Tuple | 8 | 72 | 569 | 0.49 | leak | counts | npe | — |
| Timeout | 73 | 37 | 148 | 0.47 | leak | counts | race | — |
| Void | 115 | 21 | 173 | 0.46 | leak | counts | race | — |
| Decimal | 24 | 50 | 128 | 0.44 | leak | counts | npe | — |
| Enum | 148 | 26 | 55 | 0.44 | leak | counts | npe | — |
| Interlocked | 3 | 163 | 78 | 0.42 | leak | counts | race | — |
| GC | 6 | 50 | 188 | 0.42 | leak | counts | leak | — |
| Calendar | 2 | 39 | 150 | 0.38 | leak | counts | leak | — |
| Char | 76 | 7 | 48 | 0.36 | leak | counts | npe | — |
| Mutex | 50 | 11 | 36 | 0.35 | leak | counts | leak | — |
| Semaphore | 15 | 16 | 15 | 0.31 | race | counts | leak | — |
| Marshal | 1 | 27 | 37 | 0.30 | race | counts | race | — |
| SpinLock | 27 | 3 | 7 | 0.23 | race | counts | race | — |
| Regex ⚠ counts said heisenbug | 3 | 0 | 90 | 0.21 | npe | judge (override) | npe | — |
| Rune | 0 | 3 | 6 | 0.13 | race | judge | race | — |
| TimeSpan ⚠ counts said heisenbug | 0 | 1 | 11 | 0.12 | npe | judge (override) | npe | — |
| Int16 ⚠ counts said heisenbug | 0 | 0 | 13 | 0.10 | npe | judge (override) | npe | — |
| Nullable | 0 | 1 | 5 | 0.10 | leak | judge | leak | — |
| Int32 | 1 | 0 | 5 | 0.09 | npe | judge | npe | — |
| TimeZone | 1 | 0 | 3 | 0.07 | leak | judge | leak | — |
| UInt32 | 4 | 0 | 1 | 0.07 | leak | judge | leak | — |
| UInt16 | 1 | 0 | 2 | 0.06 | leak | judge | leak | — |
| DateTime | 0 | 0 | 3 | 0.05 | npe | judge | npe | — |
| Int64 | 1 | 0 | 1 | 0.05 | npe | judge | npe | — |
| HashCode | 0 | 0 | 2 | 0.04 | race | judge | race | — |
| UInt64 | 2 | 0 | 0 | 0.03 | leak | judge | leak | — |
| UIntPtr | 2 | 0 | 0 | 0.03 | race | judge | race | — |
| FileInfo | 2 | 0 | 0 | 0.03 | leak | judge | leak | — |
| FileStream | 0 | 1 | 0 | 0.03 | leak | judge | leak | — |
| OperatingSystem | 0 | 0 | 1 | 0.03 | race | judge | race | — |
| RandomAccess | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| ExecutionContext | 0 | 0 | 1 | 0.03 | race | judge | race | — |
| MemoryManager | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| HttpClient | 0 | 0 | 1 | 0.03 | leak | judge | leak | — |
| AppContext ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| AppDomain ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| AppDomainSetup ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ApplicationId ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ArraySegment ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| AssemblyLoadEventArgs ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AttributeUsageAttribute ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| BitConverter ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| CLSCompliantAttribute ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CharEnumerator ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DBNull ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| DateOnly ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| DateTimeOffset ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| EventArgs ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| FlagsAttribute ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| FormattableString ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| GCMemoryInfo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Int128 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| IntPtr ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| LocalDataStoreSlot ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MarshalByRefObject ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| MathF ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| MemoryExtensions ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| MulticastDelegate ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| NonSerializedAttribute ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ObsoleteAttribute ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ParamArrayAttribute ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ReadOnlyMemory ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ReadOnlySpan ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ResolveEventArgs ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SByte ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| SerializableAttribute ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| StringComparer ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ThreadStaticAttribute ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| TimeOnly ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| TimeZoneInfo ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| TypedReference | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| UInt128 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ValueTuple ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| WeakReference ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BinaryReader ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| BinaryWriter ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| BufferedStream ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| DirectoryInfo ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| EnumerationOptions ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FileStreamOptions ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FileSystemInfo ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| MemoryStream ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| StreamReader ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| StreamWriter ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| StringReader ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| StringWriter ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| TextReader ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| TextWriter ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| UnmanagedMemoryAccessor ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| UnmanagedMemoryStream ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CollectionExtensions ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| EqualityComparer ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| HashSet ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| KeyValuePair ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ReferenceEqualityComparer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LinkedList ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| OrderedDictionary ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| PriorityQueue ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| SortedDictionary ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| SortedList ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| SortedSet ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ImmutableArray ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ImmutableDictionary ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ImmutableHashSet ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ImmutableInterlocked ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ImmutableList ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ImmutableQueue ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ImmutableSortedDictionary ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ImmutableSortedSet ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ImmutableStack ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| AsyncLocal ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| AutoResetEvent ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| CancellationToken ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| CancellationTokenRegistration ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CancellationTokenSource ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| CompressedStack ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| EventWaitHandle ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| LazyInitializer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ManualResetEvent ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ManualResetEventSlim ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NativeOverlapped ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PeriodicTimer ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ReaderWriterLockSlim ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| SemaphoreSlim ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| SpinWait ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| SynchronizationContext ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ThreadLocal ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| WaitHandle ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ConcurrentExclusiveSchedulerPair ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TaskCompletionSource ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| TaskExtensions ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TaskFactory ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| TaskScheduler ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ValueTask ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ASCIIEncoding ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| CompositeFormat ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DecoderFallback ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DecoderReplacementFallback ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| EncoderFallback ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| EncoderReplacementFallback ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| EncodingInfo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| EncodingProvider ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| StringBuilder ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| UTF32Encoding ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| UTF7Encoding ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| UTF8Encoding ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| UnicodeEncoding ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ArrayPool ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MemoryHandle ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| StandardFormat ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CharUnicodeInfo ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ChineseLunisolarCalendar ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CompareInfo ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| CultureInfo ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| DateTimeFormatInfo ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| DaylightTime ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| EastAsianLunisolarCalendar ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GlobalizationExtensions ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GregorianCalendar ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| HebrewCalendar ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| HijriCalendar ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| IdnMapping ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| JapaneseCalendar ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| JapaneseLunisolarCalendar ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| JulianCalendar ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| KoreanCalendar ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| KoreanLunisolarCalendar ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NumberFormatInfo ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| PersianCalendar ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| RegionInfo ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| SortKey ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SortVersion ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| StringInfo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TaiwanCalendar ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| TaiwanLunisolarCalendar ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TextElementEnumerator ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TextInfo ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ThaiBuddhistCalendar ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| UmAlQuraCalendar ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ArrayWithOffset ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BStrWrapper ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CLong ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CULong ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CollectionsMarshal ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ComWrappers ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CriticalHandle ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CurrencyWrapper ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DispatchWrapper ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ErrorWrapper ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GCHandle ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| HandleRef ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MemoryMarshal ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NFloat ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NativeLibrary ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NativeMemory ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| OSPlatform ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PosixSignalRegistration ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RuntimeInformation ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| SafeBuffer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SafeHandle ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| UnknownWrapper ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| VariantWrapper ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DllImportAttribute ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| StructLayoutAttribute ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| MarshalAsAttribute ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| FieldOffsetAttribute ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| GuidAttribute ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| InAttribute ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| OutAttribute ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| OptionalAttribute ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LibraryImportAttribute ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| UnmanagedCallersOnlyAttribute ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ComVisibleAttribute ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PreserveSigAttribute ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ByteArrayContent ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| DelegatingHandler ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| FormUrlEncodedContent ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| HttpClientHandler ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| HttpContent ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| HttpMessageHandler ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| HttpMessageInvoker ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HttpMethod ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| HttpRequestMessage ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| HttpRequestOptions ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HttpResponseMessage ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| MessageProcessingHandler ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MultipartContent ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MultipartFormDataContent ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ReadOnlyMemoryContent ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| StreamContent ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| StringContent ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| LingerOption ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MulticastOption ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NetworkStream ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| SafeSocketHandle ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SendPacketsElement ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SocketAsyncEventArgs ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| SocketTaskExtensions ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TcpClient ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| TcpListener ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| UdpClient ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| UnixDomainSocketEndPoint ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CaptureCollection ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GeneratedRegexAttribute ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| GroupCollection ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| MatchCollection ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| RegexCompilationInfo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RegexRunner ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RegexRunnerFactory ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ValueMatch ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LoaderOptimizationAttribute ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TaskAsyncEnumerableExtensions ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SpanLineEnumerator ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SpanRuneEnumerator ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| StringRuneEnumerator ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PosixSignalContext ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ComImportAttribute ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| DefaultParameterValueAttribute ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DispIdAttribute ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HttpRequestOptionsKey ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SocketInformation ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SocketReceiveFromResult ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SocketReceiveMessageFromResult ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| UdpReceiveResult ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| StringNormalizationExtensions ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TupleExtensions ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): Activator (counts said off-by-one, now leak), Half (counts said npe, now race), Index (counts said npe, now race), Int16 (counts said heisenbug, now npe), Lazy (counts said leak, now heisenbug), Math (counts said leak, now off-by-one), Memory (counts said off-by-one, now race), Progress (counts said npe, now race), Range (counts said npe, now race), Single (counts said off-by-one, now leak), Span (counts said npe, now race), TimeSpan (counts said heisenbug, now npe), Comparer (counts said npe, now race), Monitor (counts said off-by-one, now race), Overlapped (counts said npe, now heisenbug), Volatile (counts said npe, now race), Decoder (counts said npe, now race), Encoder (counts said npe, now race), Capture (counts said npe, now race), Regex (counts said heisenbug, now npe)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none


## Precision sample

20/20 sampled answers are members (100%); 13/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-12-06 09:20 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/dotnet-class.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine are PRELIMINARY (TypedReference; no Works on my machine): the owner confirms or swaps them (reasons and contenders in the report)
- scripts/bank/obvious-draft/dotnet-class.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 314, pass B kept 301 of 617 harvested lines |
| obvious coverage | PASS | 34/34 obvious answers accepted |
| head recall | PASS | head 18/18 well-known probe answers playable (100%, bar 80% for claude-sonnet-5-5); all depths 68/83 (82%); 0 Inbox-only, 15 added to the Inbox; misses: Unsafe, RuntimeHelpers, BitOperations, ConditionalWeakTable, AssemblyLoadContext, ConcurrentDictionary, FrozenDictionary, Utf8JsonReader, SocketsHttpHandler, PipeReader, MemoryMappedFile, Barrier ... (design/recall/dotnet-class-probe.md) |
| link coverage | WARN | 1/317 answers have an article (1 found now) (0%); score.py looks up the rest itself |
| precision | PASS | 20/20 sampled answers are members (100%), 13/20 with acceptable tier |
| answer count | PASS | 317 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | java-stdlib-class: 37/317 (12%) already score there, e.g. math, object, type, console, array |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 6 | 6 |
| Works on my machine | 0 | 0 |
| Null pointer exception | 36 | 36 |
| Memory leak | 59 | 59 |
| Race condition | 103 | 103 |
| Heisenbug | 112 | 112 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 16.

Source gaps (report only, adopting a source is the owner's call): 15 listed answers the bank lacks; 16 proposed sources exist (design/source-audit/dotnet-class.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: TypedReference**: oddity: TypedReference is the type behind C#'s undocumented hidden keywords __makeref, __refvalue, __reftype and __arglist.
- **Works on my machine: none**: None of the proposed names has a nameable reputation as the clever answer. Lazy, Interlocked, WeakReference, ArrayPool and SpinLock are real threading and memory types that experienced devs type sincerely, and none is a field in-joke or shibboleth.

Contenders:

- Bit Flip: JapaneseCalendar: cautionary: When Japan's Reiwa era began on 1 May 2019, Microsoft had to ship updates to Windows and .NET so that JapaneseCalendar could handle the new era name, an event dubbed a mini-Y2K.
- Bit Flip: UTF7Encoding: cautionary: In .NET 5, Microsoft marked UTF-7 support obsolete (warning SYSLIB0001) because UTF-7 is insecure and almost never needed.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## dotnet-class
_Name a .NET class_

Works on my machine:
- [ ] Lazy
- [ ] Interlocked
- [ ] WeakReference
- [ ] ArrayPool
- [ ] SpinLock
- [ ] other: 

Bit Flip:
- [ ] TypedReference
- [ ] LocalDataStoreSlot
- [ ] UmAlQuraCalendar
- [ ] ConcurrentExclusiveSchedulerPair
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 59 |
| harvest | done | 4 |
| filter | done | 67 |
| compare | done | 0 |
| escalate | done | 11 |
| merge | done | 25 |
| aliases | done | 42 |
| recall | done | 65 |
| links | done | 0 |
| precision | done | 10 |
| search | done | 3 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 15:07 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (15): SpanLineEnumerator, Unsafe, RuntimeHelpers, BitOperations, ConditionalWeakTable, AssemblyLoadContext, ConcurrentDictionary, FrozenDictionary, Utf8JsonReader, SocketsHttpHandler, MemoryMappedFile, Barrier, ReadOnlySequence, MemoryPool, SearchValues.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/dotnet-class.md: 0.
- Left for you in the Inbox: 1 (1 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-25 07:51 UTC (Sonnet; its 3 unsure to Opus, which answered 3; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (106): PipeReader, Activity, ActivitySource, Aes, AesGcm, ArrayList, Assembly, AsyncTaskMethodBuilder, BigInteger, BinaryExpression, BitArray, BlockingCollection, BrotliStream, CallerMemberNameAttribute, Channel, Complex, ConcurrentBag, ConcurrentQueue, ConcurrentStack, ConfiguredTaskAwaitable, ConstructorInfo, CookieContainer, CryptoStream, DataSet, DataTable, DbConnection, Debug, Debugger, DefaultInterpolatedStringHandler, DeflateStream, Dns, DynamicMethod, ECDsa, Enumerable, EventSource, Expression, ExpressionVisitor, FieldInfo, FileSystemWatcher, GZipStream, HMACSHA256, Hashtable, HttpListener, ILGenerator, IPAddress, IPEndPoint, InternalsVisibleToAttribute, JsonArray, JsonDocument, JsonElement, JsonNode, JsonObject, JsonPropertyNameAttribute, JsonSerializer, JsonSerializerOptions, KeyedCollection, LambdaExpression, MD5, Matrix4x4, MemberInfo, MethodCallExpression, MethodImplAttribute, MethodInfo, NameValueCollection, NamedPipeClientStream, NamedPipeServerStream, NetworkCredential, ObservableCollection, ParallelEnumerable, ParameterExpression, ParameterInfo, Partitioner, Ping, Process, ProcessStartInfo, PropertyInfo, Quaternion, Queryable, RSA, RandomNumberGenerator, ReadOnlyCollection, Rfc2898DeriveBytes, SHA256, SmtpClient, SslStream, StackFrame, StackTrace, TaskAwaiter, TypeBuilder, Utf8JsonWriter, Vector2, Vector3, WebClient, X509Certificate2, XAttribute, XDocument, XElement, XPathNavigator, XmlDocument, XmlNode, XmlReader, XmlSerializer, XmlWriter, XslCompiledTransform, ZipArchive, ZipFile.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/dotnet-class.md: 0.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 13:14 UTC (Sonnet; its 0 unsure to Opus, which answered 0; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): SerialPort.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/dotnet-class.md: 0.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
