# Source audit: java-exception (Name a Java exception or error)

Status draft, 185 tiered answers, scope spec: yes.
Missing members are only those no bank name or alias matches; sources are checked (exists, size, names new to the bank).

## package-specific exceptions · ~19 in bank · 4 verified missing

Missing: BufferOverflowException, BufferUnderflowException, UnsupportedTemporalTypeException, ZoneRulesException

- ✓ github `openjdk/jdk src/java.base/share/classes/java/nio/file`: 50 entries, 19 already in the bank, 31 new, 38% of it already in the tiers. New: AccessMode, CopyMoveHelper, CopyOption, DirectoryStream, FileChannelLinesSpliterator, FileStore, FileSystem, FileSystems, FileTreeIterator, FileTreeWalker
- ✓ github `openjdk/jdk src/java.base/share/classes/java/net`: 75 entries, 12 already in the bank, 63 new, 16% of it already in the tiers. New: Authenticator, CacheRequest, CacheResponse, ContentHandler, ContentHandlerFactory, CookieHandler, CookieManager, CookiePolicy, CookieStore, DatagramPacket
- ✓ github `openjdk/jdk src/java.sql/share/classes/java/sql`: 57 entries, 15 already in the bank, 42 new, 26% of it already in the tiers. New: Array, Blob, CallableStatement, ClientInfoStatus, Clob, Connection, ConnectionBuilder, DataTruncation, DatabaseMetaData, Date

## checked exceptions · ~22 in bank · 1 verified missing

Missing: LambdaConversionException

- ✓ github `openjdk/jdk src/java.base/share/classes/java/io`: 90 entries, 18 already in the bank, 72 new, 20% of it already in the tiers. New: BufferedInputStream, BufferedOutputStream, BufferedReader, BufferedWriter, ByteArrayInputStream, ByteArrayOutputStream, CharArrayReader, CharArrayWriter, ClassCache, Closeable
- ✓ github `openjdk/jdk src/java.base/share/classes/java/lang`: 143 entries, 56 already in the bank, 87 new, 38% of it already in the tiers. New: AbstractStringBuilder, Appendable, ApplicationShutdownHooks, AssertionStatusDirectives, AutoCloseable, BaseVirtualThread, Boolean, Byte, CharSequence, Character
- ✓ github `openjdk/jdk src/java.base/share/classes/java/security`: 83 entries, 16 already in the bank, 67 new, 19% of it already in the tiers. New: AccessControlContext, AccessController, AlgorithmConstraints, AlgorithmParameterGenerator, AlgorithmParameterGeneratorSpi, AlgorithmParameters, AlgorithmParametersSpi, AllPermission, AsymmetricKey, AuthProvider

## unchecked runtime exceptions · ~21 in bank · 0 verified missing

- ✓ github `openjdk/jdk src/java.base/share/classes/java/lang`: 143 entries, 56 already in the bank, 87 new, 38% of it already in the tiers. New: AbstractStringBuilder, Appendable, ApplicationShutdownHooks, AssertionStatusDirectives, AutoCloseable, BaseVirtualThread, Boolean, Byte, CharSequence, Character
- ✓ github `openjdk/jdk src/java.base/share/classes/java/lang/reflect`: 36 entries, 6 already in the bank, 30 new, 17% of it already in the tiers. New: AccessFlag, AccessibleObject, AnnotatedArrayType, AnnotatedElement, AnnotatedParameterizedType, AnnotatedType, AnnotatedTypeVariable, AnnotatedWildcardType, Array, ClassFileFormatVersion

## errors · ~21 in bank · 0 verified missing

- ✓ github `openjdk/jdk src/java.base/share/classes/java/lang`: 143 entries, 56 already in the bank, 87 new, 38% of it already in the tiers. New: AbstractStringBuilder, Appendable, ApplicationShutdownHooks, AssertionStatusDirectives, AutoCloseable, BaseVirtualThread, Boolean, Byte, CharSequence, Character
- ✓ github `openjdk/jdk src/java.base/share/classes/java/io`: 90 entries, 18 already in the bank, 72 new, 20% of it already in the tiers. New: BufferedInputStream, BufferedOutputStream, BufferedReader, BufferedWriter, ByteArrayInputStream, ByteArrayOutputStream, CharArrayReader, CharArrayWriter, ClassCache, Closeable

## concurrency and collection exceptions · ~14 in bank · 0 verified missing

- ✓ github `openjdk/jdk src/java.base/share/classes/java/util/concurrent`: 68 entries, 7 already in the bank, 61 new, 10% of it already in the tiers. New: AbstractExecutorService, ArrayBlockingQueue, BlockingDeque, BlockingQueue, Callable, CompletableFuture, CompletionService, CompletionStage, ConcurrentHashMap, ConcurrentLinkedDeque
- ✓ github `openjdk/jdk src/java.base/share/classes/java/util`: 129 entries, 23 already in the bank, 106 new, 18% of it already in the tiers. New: AbstractCollection, AbstractList, AbstractMap, AbstractQueue, AbstractSequentialList, AbstractSet, ArrayDeque, ArrayList, ArrayPrefixHelpers, Arrays
