# Scope: Name a Java standard library class
id: java-stdlib-class · by: claude (draft: the owner may veto any line)

A public class or interface in the Java SE standard library, as listed under "All Classes and Interfaces" in the SE API docs. Despite the word "class", interfaces, enums, records and annotation interfaces count too, so the prompt reads best as "class or interface". Types from java.* and javax.* all count, from java.lang basics to java.awt and javax.swing. Exceptions and errors are not part of this category. Answers match by simple name, case-insensitively, or by fully qualified name, which normalizes to the simple name.

## Sub-kinds
- java.lang basics: Object, String, System, Math, Integer, Thread, StringBuilder, Runnable, Comparable
- collections and utilities: ArrayList, HashMap, List, Map, Optional, Random, Arrays, Collections, Scanner
- I/O and NIO: File, InputStream, BufferedReader, Files, Path, ByteBuffer, Channels
- concurrency: ExecutorService, ConcurrentHashMap, AtomicInteger, CompletableFuture, ReentrantLock
- streams and functional interfaces: Stream, Collectors, Function, Supplier, Predicate
- time, text and math: LocalDate, Duration, Instant, DateTimeFormatter, BigDecimal, BigInteger, NumberFormat
- networking, security and reflection: URL, HttpClient, Socket, MessageDigest, SecureRandom, Method, Class
- GUI, desktop and other javax types: JFrame, JButton, Graphics2D, java.awt.Robot, javax.swing.JTable, DataSource
- enums, records and annotations: TimeUnit, StandardCharsets, Override, FunctionalInterface, Thread.State

## In
- Interfaces such as List, Map, Runnable, Comparable and Iterable, counted as much as concrete classes.
- Enums, records and annotation interfaces in the SE API, such as TimeUnit, Override and FunctionalInterface.
- Any public type in java.* or javax.* in the SE API docs, including java.lang, java.io, java.nio, java.util, java.awt and javax.swing.
- Public nested types by their usual name, such as Map.Entry and Thread.State.
- Fully qualified names, such as java.util.ArrayList, which count as ArrayList.

## Out
- Exceptions and errors (Throwable subclasses such as NullPointerException, IOException, OutOfMemoryError). They are deferred to the pending java-exception category, and this rejection is deliberate.
- Third-party libraries (Spring, Guava, Apache Commons, JUnit).
- jdk.internal.* classes and sun.* classes such as sun.misc.Unsafe.
- Methods, fields and constants (ArrayList.add, Integer.MAX_VALUE): name the type, not its members.
- Packages and modules (java.util, java.base), and language keywords or primitives (int, class).
- Types that exist only in Jakarta EE or older Java EE, or in JavaFX, since they are not in the Java SE API.
- Non-public or package-private classes, and anonymous or lambda classes.
- Other JVM languages' libraries (Kotlin's kotlin.collections.List, Scala's Seq).

## Examples
- off-by-one: String, List, Object, Integer, Math
- npe: ArrayList, HashMap, Optional, Scanner, System
- leak: StringBuilder, Thread, File, Random, Arrays
- race: ConcurrentHashMap, AtomicInteger, ExecutorService, CompletableFuture, ReentrantLock
- heisenbug: Cleaner, VarHandle, StampedeLock, Phaser, ForkJoinPool
