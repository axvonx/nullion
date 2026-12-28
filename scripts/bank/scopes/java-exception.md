# Scope: Name a Java exception or error
id: java-exception · by: claude (draft: the owner may veto any line)

A Throwable subclass (checked exception, unchecked exception or error) declared in the public Java SE / JDK API, named by its simple class name, such as NullPointerException, OutOfMemoryError or ConcurrentModificationException. Only classes shipped in the JDK's own packages count; exceptions from third-party libraries, Spring or Android do not.

## Sub-kinds
- unchecked runtime exceptions: RuntimeException subclasses such as NullPointerException, IllegalArgumentException, IllegalStateException, ArrayIndexOutOfBoundsException, ClassCastException, ArithmeticException, UnsupportedOperationException
- checked exceptions: Exception subclasses that must be declared or caught, such as IOException, FileNotFoundException, InterruptedException, SQLException, ClassNotFoundException, TimeoutException
- errors: Error subclasses signalling serious JVM or linkage problems, such as OutOfMemoryError, StackOverflowError, NoClassDefFoundError, AssertionError, UnsatisfiedLinkError
- concurrency and collection exceptions: java.util and java.util.concurrent types such as ConcurrentModificationException, NoSuchElementException, ExecutionException, CancellationException, RejectedExecutionException
- package-specific exceptions: JDK types from java.io, java.nio, java.net, java.sql, java.time, javax.* and similar, such as UncheckedIOException, SocketTimeoutException, DateTimeParseException, SSLException

## In
- Any public Throwable subclass in the Java SE API or JDK modules, by simple name.
- Deprecated or rarely seen JDK classes (ThreadDeath, the Java SE "Exception" and "Error" classes themselves).
- Throwable, Exception, Error and RuntimeException themselves, as the base classes of the hierarchy.
- A fully qualified name (java.lang.NullPointerException) is that exception. (owner, 2026-12-27)

## Out
- Exceptions from third-party libraries (Guava, Apache Commons, Hibernate), Spring or Android.
- Custom, application-defined exceptions (MyAppException, UserNotFoundException).
- Non-Throwable types and methods around exceptions (StackTraceElement, printStackTrace, try-with-resources, Thread.UncaughtExceptionHandler).
- Error messages and HTTP or OS error codes ("Connection refused", ENOENT).
- Non-public or internal JDK classes (sun.* or jdk.internal.* exceptions).
- Exceptions from other languages, such as C#'s NullReferenceException or Python's KeyError.
- Static analysis tools, linters and logging frameworks that report or handle exceptions.

## Examples
- off-by-one: ArrayIndexOutOfBoundsException, StringIndexOutOfBoundsException, IndexOutOfBoundsException, NegativeArraySizeException
- npe: NullPointerException, IllegalArgumentException, IllegalStateException, NumberFormatException, ClassCastException
- leak: OutOfMemoryError, StackOverflowError, FileNotFoundException, IOException, UncheckedIOException
- race: ConcurrentModificationException, InterruptedException, ExecutionException, TimeoutException, BrokenBarrierException
- heisenbug: IllegalMonitorStateException, ThreadDeath, NoClassDefFoundError, VerifyError, AbstractMethodError
