# Source audit: java-stdlib-class (Name a Java standard library class)

Status draft, 779 tiered answers, scope spec: yes.
Missing members are only those no bank name or alias matches; sources are checked (exists, size, names new to the bank).

## enums, records and annotations · ~10 in bank · 7 verified missing

Missing: StandardCharsets, Thread.State, ChronoUnit, RoundingMode, Retention, RetentionPolicy, ElementType

- ~ github `openjdk/jdk src/java.base/share/classes/java/lang/annotation`: 13 entries, 1 already in the bank, 12 new, 8% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category); lists 3 of the missing (Retention, RetentionPolicy, ElementType). New: AnnotationFormatError, AnnotationTypeMismatchException, Documented, ElementType, IncompleteAnnotationException, Inherited, Native, Repeatable, Retention, RetentionPolicy
- ~ github `openjdk/jdk src/java.base/share/classes/java/nio/charset`: 12 entries, 0 already in the bank, 12 new, 0% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category); lists 1 of the missing (StandardCharsets). New: CharacterCodingException, Charset, Charset X Coder, CoderMalfunctionError, CoderResult, CodingErrorAction, IllegalCharsetNameException, MalformedInputException, StandardCharsets, UnmappableCharacterException
- ~ github `openjdk/jdk src/java.base/share/classes/java/time/temporal`: 17 entries, 0 already in the bank, 17 new, 0% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category); lists 1 of the missing (ChronoUnit). New: ChronoField, ChronoUnit, IsoFields, JulianFields, Temporal, TemporalAccessor, TemporalAdjuster, TemporalAdjusters, TemporalAmount, TemporalField

## networking, security and reflection · ~19 in bank · 5 verified missing

Missing: HttpClient, Cipher, MethodHandle, MethodHandles, SSLContext

- ✓ github `openjdk/jdk src/java.base/share/classes/java/net`: 75 entries, 52 already in the bank, 23 new, 69% of it already in the tiers. New: BindException, ConnectException, DelegatingSocketImpl, HostPortrange, HttpConnectSocketImpl, HttpRetryException, InMemoryCookieStore, Inet4AddressImpl, Inet6AddressImpl, InetAddressImpl
- ✓ github `openjdk/jdk src/java.base/share/classes/java/security`: 83 entries, 65 already in the bank, 18 new, 74% of it already in the tiers. New: AccessControlException, DigestException, GeneralSecurityException, InvalidAlgorithmParameterException, InvalidKeyException, InvalidParameterException, KeyException, KeyManagementException, KeyStoreException, NoSuchAlgorithmException
- ✓ github `openjdk/jdk src/java.base/share/classes/java/lang/reflect`: 36 entries, 27 already in the bank, 9 new, 75% of it already in the tiers. New: GenericSignatureFormatError, InaccessibleObjectException, InvocationTargetException, MalformedParameterizedTypeException, MalformedParametersException, ProxyGenerator, ReflectAccess, UndeclaredThrowableException, package info

## GUI, desktop and other javax types · ~15 in bank · 5 verified missing

Missing: BufferedImage, DataSource, ImageIO, Connection, PreparedStatement

- ✓ github `openjdk/jdk src/java.desktop/share/classes/java/awt`: 125 entries, 103 already in the bank, 22 new, 82% of it already in the tiers. New: AWTError, AWTException, AttributeValue, ColorPaintContext, Conditional, EventDispatchThread, EventFilter, FontFormatException, GradientPaintContext, GraphicsCallback
- ✓ github `openjdk/jdk src/java.desktop/share/classes/javax/swing`: 153 entries, 131 already in the bank, 22 new, 86% of it already in the tiers. New: ActionPropertyChangeListener, AncestorNotifier, ArrayTable, Autoscroller, BufferStrategyPaintManager, ClientPropertyKey, DebugGraphicsFilter, DebugGraphicsInfo, DebugGraphicsObserver, DelegatingDefaultFocusManager
- ✓ github `openjdk/jdk src/java.sql/share/classes/java/sql`: 57 entries, 3 already in the bank, 54 new, 5% of it already in the tiers; lists 2 of the missing (Connection, PreparedStatement). New: BatchUpdateException, Blob, CallableStatement, ClientInfoStatus, Clob, Connection, ConnectionBuilder, DataTruncation, DatabaseMetaData, Driver

## concurrency · ~15 in bank · 4 verified missing

Missing: ReentrantLock, StampedLock, LongAdder, VarHandle

- ✓ github `openjdk/jdk src/java.base/share/classes/java/util/concurrent`: 68 entries, 55 already in the bank, 13 new, 81% of it already in the tiers. New: BrokenBarrierException, CancellationException, CompletionException, DelayScheduler, ExecutionException, Helpers, Joiners, RejectedExecutionException, StructureViolationException, StructuredTaskScopeImpl
- ~ github `openjdk/jdk src/java.base/share/classes/java/util/concurrent/atomic`: 18 entries, 1 already in the bank, 17 new, 6% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category); lists 1 of the missing (LongAdder). New: AtomicBoolean, AtomicIntegerArray, AtomicIntegerFieldUpdater, AtomicLong, AtomicLongArray, AtomicLongFieldUpdater, AtomicMarkableReference, AtomicReference, AtomicReferenceArray, AtomicReferenceFieldUpdater
- ~ github `openjdk/jdk src/java.base/share/classes/java/util/concurrent/locks`: 11 entries, 0 already in the bank, 11 new, 0% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category); lists 2 of the missing (ReentrantLock, StampedLock). New: AbstractOwnableSynchronizer, AbstractQueuedLongSynchronizer, AbstractQueuedSynchronizer, Condition, Lock, LockSupport, ReadWriteLock, ReentrantLock, ReentrantReadWriteLock, StampedLock

## time, text and math · ~14 in bank · 4 verified missing

Missing: DateTimeFormatter, BigInteger, MathContext, TemporalAdjusters

- ✓ github `openjdk/jdk src/java.base/share/classes/java/time`: 22 entries, 18 already in the bank, 4 new, 82% of it already in the tiers. New: DateTimeException, Ser, ZoneRegion, package info
- ✓ github `openjdk/jdk src/java.base/share/classes/java/text`: 38 entries, 25 already in the bank, 13 new, 66% of it already in the tiers. New: CalendarBuilder, CharacterIteratorFieldDelegate, DigitList, DontCareFieldPosition, EntryPair, MergeCollation, ParseException, PatternEntry, RBCollationTables, RBTableBuilder
- ~ github `openjdk/jdk src/java.base/share/classes/java/math`: 8 entries, 1 already in the bank, 7 new, 12% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category); lists 2 of the missing (BigInteger, MathContext). New: BigInteger, BitSieve, MathContext, MutableBigInteger, RoundingMode, SignedMutableBigInteger, package info

## I/O and NIO · ~17 in bank · 2 verified missing

Missing: ByteBuffer, MappedByteBuffer

- ✓ github `openjdk/jdk src/java.base/share/classes/java/io`: 90 entries, 64 already in the bank, 26 new, 71% of it already in the tiers. New: CharConversionException, ClassCache, DeleteOnExitHook, EOFException, FileCleanable, FileNotFoundException, IOError, IOException, InterruptedIOException, InvalidClassException
- ✓ github `openjdk/jdk src/java.base/share/classes/java/nio/file`: 50 entries, 25 already in the bank, 25 new, 50% of it already in the tiers. New: AccessDeniedException, AtomicMoveNotSupportedException, ClosedDirectoryStreamException, ClosedFileSystemException, ClosedWatchServiceException, CopyMoveHelper, DirectoryIteratorException, DirectoryNotEmptyException, FileAlreadyExistsException, FileChannelLinesSpliterator
- ✓ github `openjdk/jdk src/java.base/share/classes/java/nio/channels`: 54 entries, 28 already in the bank, 26 new, 52% of it already in the tiers. New: AcceptPendingException, AlreadyBoundException, AlreadyConnectedException, AsynchronousCloseException, CancelledKeyException, ClosedByInterruptException, ClosedChannelException, ClosedSelectorException, ConnectionPendingException, FileLockInterruptionException

## java.lang basics · ~22 in bank · 1 verified missing

Missing: Cleaner

- ✓ github `openjdk/jdk src/java.base/share/classes/java/lang`: 143 entries, 53 already in the bank, 90 new, 36% of it already in the tiers. New: AbstractMethodError, AbstractStringBuilder, ApplicationShutdownHooks, ArithmeticException, ArrayIndexOutOfBoundsException, ArrayStoreException, AssertionError, AssertionStatusDirectives, BaseVirtualThread, BootstrapMethodError
- ~ github `openjdk/jdk src/java.base/share/classes/java/lang/ref`: 10 entries, 0 already in the bank, 10 new, 0% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category); lists 1 of the missing (Cleaner). New: Cleaner, FinalReference, Finalizer, FinalizerHistogram, PhantomReference, Reference, ReferenceQueue, SoftReference, WeakReference, package info

## collections and utilities · ~29 in bank · 0 verified missing

- ✓ github `openjdk/jdk src/java.base/share/classes/java/util`: 129 entries, 87 already in the bank, 42 new, 67% of it already in the tiers. New: ArrayPrefixHelpers, ArraysParallelSortHelpers, ComparableTimSort, Comparators, ConcurrentModificationException, DualPivotQuicksort, DuplicateFormatFlagsException, EmptyStackException, FormatFlagsConversionMismatchException, FormatterClosedException

## streams and functional interfaces · ~15 in bank · 0 verified missing

- ✓ github `openjdk/jdk src/java.base/share/classes/java/util/stream`: 40 entries, 10 already in the bank, 30 new, 25% of it already in the tiers. New: AbstractPipeline, AbstractShortCircuitTask, AbstractSpinedBuffer, AbstractTask, DistinctOps, DoublePipeline, FindOps, ForEachOps, GathererOp, IntPipeline
- ✓ github `openjdk/jdk src/java.base/share/classes/java/util/function`: 44 entries, 43 already in the bank, 1 new, 98% of it already in the tiers. New: package info
