# Source audit: dotnet-class (Name a .NET class)

Status draft, 317 tiered answers, scope spec: yes.
Missing members are only those no bank name or alias matches; sources are checked (exists, size, names new to the bank).

## static utility classes · ~9 in bank · 3 verified missing

Missing: Unsafe, RuntimeHelpers, BitOperations

- ✓ github `dotnet/runtime src/libraries/System.Private.CoreLib/src/System`: 297 entries, 103 already in the bank, 194 new, 30% of it already in the tiers. New: AccessViolationException, Action, Activator.RuntimeType, AggregateException, AppContext.Browser, AppContextConfigHelper, AppDomain.Windows, AppDomainUnloadedException, ApplicationException, ArgIterator.PlatformNotSupported
- ✓ github `dotnet/runtime src/libraries/System.Private.CoreLib/src/System/Runtime/InteropServices`: 121 entries, 47 already in the bank, 74 new, 33% of it already in the tiers. New: AllowReversePInvokeCallsAttribute, Architecture, BestFitMappingAttribute, COMException, CallingConvention, CharSet, ClassInterfaceAttribute, ClassInterfaceType, CoClassAttribute, ComAwareWeakReference.ComWrappers

## I/O and networking · ~9 in bank · 3 verified missing

Missing: SocketsHttpHandler, PipeReader, MemoryMappedFile

- ✓ github `dotnet/runtime src/libraries/System.Private.CoreLib/src/System/IO`: 81 entries, 28 already in the bank, 53 new, 28% of it already in the tiers. New: Directory.Windows, DirectoryNotFoundException, DisableMediaInsertionPrompt, DriveInfoInternal.Browser, DriveInfoInternal, DriveInfoInternal.Windows, EncodingCache, EndOfStreamException, File.Windows, FileAccess
- ✓ github `dotnet/runtime src/libraries/System.Net.Http/src/System/Net/Http`: 53 entries, 19 already in the bank, 34 new, 36% of it already in the tiers. New: BrotliCompressedContent, CancellationHelper, ClientCertificateOption, CompressedContentCore, DiagnosticsHandler, DiagnosticsHandlerLoggingStrings, DiagnosticsHelper, EmptyContent, EmptyReadStream, GZipCompressedContent
- ✓ github `dotnet/runtime src/libraries/System.Net.Sockets/src/System/Net/Sockets`: 46 entries, 22 already in the bank, 24 new, 35% of it already in the tiers. New: ConnectAlgorithm, DynamicWinsockMethods, IOControlCode, IOControlKeepAlive.Windows, IPPacketInformation, IPProtectionLevel, NetEventSource.Sockets, SafeSocketHandle.Unix.OptionTracking, SafeSocketHandle.Windows, SelectMode

## memory and value types · ~7 in bank · 3 verified missing

Missing: ReadOnlySequence, MemoryPool, SearchValues

- ✓ github `dotnet/runtime src/libraries/System.Private.CoreLib/src/System/Buffers`: 11 entries, 4 already in the bank, 7 new, 36% of it already in the tiers. New: ArrayPoolEventSource, ConfigurableArrayPool, IMemoryOwner, IPinnable, OperationStatus, SharedArrayPool, Utilities
- ✓ github `dotnet/runtime src/libraries/System.Private.CoreLib/src/System`: 297 entries, 103 already in the bank, 194 new, 30% of it already in the tiers. New: AccessViolationException, Action, Activator.RuntimeType, AggregateException, AppContext.Browser, AppContextConfigHelper, AppDomain.Windows, AppDomainUnloadedException, ApplicationException, ArgIterator.PlatformNotSupported

## core and base types · ~12 in bank · 2 verified missing

Missing: ConditionalWeakTable, AssemblyLoadContext

- ✓ github `dotnet/runtime src/libraries/System.Private.CoreLib/src/System`: 297 entries, 103 already in the bank, 194 new, 30% of it already in the tiers. New: AccessViolationException, Action, Activator.RuntimeType, AggregateException, AppContext.Browser, AppContextConfigHelper, AppDomain.Windows, AppDomainUnloadedException, ApplicationException, ArgIterator.PlatformNotSupported

## collections · ~11 in bank · 2 verified missing

Missing: ConcurrentDictionary, FrozenDictionary

- ✓ github `dotnet/runtime src/libraries/System.Private.CoreLib/src/System/Collections/Generic`: 35 entries, 9 already in the bank, 26 new, 26% of it already in the tiers. New: ArraySortHelper, DebugViewDictionaryItem, HashSetEqualityComparer, IAlternateEqualityComparer, IAsyncEnumerable, IAsyncEnumerator, ICollection, ICollectionDebugView, IComparer, IDictionary
- ✓ github `dotnet/runtime src/libraries/System.Collections.Immutable/src/System/Collections/Immutable`: 68 entries, 20 already in the bank, 48 new, 25% of it already in the tiers. New: AllocFreeConcurrentStack, DictionaryEnumerator, DisposableEnumeratorAdapter 2, IImmutableArray, IImmutableDictionary, IImmutableDictionaryInternal, IImmutableList, IImmutableQueue, IImmutableSet, IImmutableStack
- ✓ github `dotnet/runtime src/libraries/System.Collections/src/System/Collections/Generic`: 12 entries, 7 already in the bank, 5 new, 58% of it already in the tiers. New: OrderedDictionaryDebugView, PriorityQueueDebugView, SortedSet.TreeSubSet, SortedSetEqualityComparer, StackDebugView

## text and formatting · ~8 in bank · 1 verified missing

Missing: Utf8JsonReader

- ✓ github `dotnet/runtime src/libraries/System.Private.CoreLib/src/System/Text`: 51 entries, 22 already in the bank, 29 new, 39% of it already in the tiers. New: Ascii.CaseConversion, Ascii.Equality, Ascii.Transcoding, Ascii.Trimming, Ascii.Utility, Ascii.Utility.Helpers, CodePageDataItem, DecoderExceptionFallback, DecoderNLS, EncoderExceptionFallback
- ✓ github `dotnet/runtime src/libraries/System.Private.CoreLib/src/System/Globalization`: 96 entries, 43 already in the bank, 53 new, 31% of it already in the tiers. New: CalendarAlgorithmType, CalendarData, CalendarData, CalendarData, CalendarData, CalendarData.Windows, CalendarData, CalendarWeekRule, CalendricalCalculationsHelper, CharUnicodeInfoData
- ✓ github `dotnet/runtime src/libraries/System.Text.RegularExpressions/src/System/Text/RegularExpressions`: 50 entries, 17 already in the bank, 33 new, 24% of it already in the tiers. New: CollectionDebuggerProxy, CompiledRegexRunner, CompiledRegexRunnerFactory, Regex.EnumerateMatches, Regex.EnumerateSplits, Regex.Replace, Regex.Timeout, RegexAssemblyCompiler, RegexCaseBehavior, RegexCaseEquivalences

## threading and tasks · ~12 in bank · 1 verified missing

Missing: Barrier

- ✓ github `dotnet/runtime src/libraries/System.Private.CoreLib/src/System/Threading`: 161 entries, 38 already in the bank, 123 new, 19% of it already in the tiers. New: AbandonedMutexException, ApartmentState, AutoreleasePool, Backoff, CompleteWaitThreadPoolWorkItem, Condition, Condition.SingleThreading, DeferredDisposableLifetime, EventResetMode, EventWaitHandle.Windows
- ✓ github `dotnet/runtime src/libraries/System.Private.CoreLib/src/System/Threading/Tasks`: 28 entries, 9 already in the bank, 19 new, 32% of it already in the tiers. New: AsyncCausalityTracerConstants, ConfigureAwaitOptions, LoggingExtensions, Task.MultiThreading, Task.SingleThreading, TaskAsyncEnumerableExtensions.ToBlockingEnumerable, TaskAsyncEnumerableExtensions.ToBlockingEnumerable.MultiThreading, TaskAsyncEnumerableExtensions.ToBlockingEnumerable.SingleThreading, TaskCache, TaskCanceledException
