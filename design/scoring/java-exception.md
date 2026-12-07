# Scoring: java-exception (Name a Java exception or error)

184 answers (Bit Flip and Works on my machine left out); 17 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 11 (6%) | 4 | 0 |
| npe | 37 (20%) | 14 | 0 |
| leak | 9 (5%) | 34 | 0 |
| race | 7 (4%) | 54 | 0 |
| heisenbug | 120 (65%) | 78 | 0 |

Same tier as today: 90/184 (49%).

## Off-by-one (11)

NullPointerException 6.1 [0c 15994q 0f 0s], IOException 5.5 [0c 1453q 0f 0s], StackOverflowError 5.4 [1540c 4220q 0f 0s], OutOfMemoryError 5.4 [2556c 8481q 0f 0s], ArrayIndexOutOfBoundsException 5.1 [0c 2863q 0f 0s], IndexOutOfBoundsException 5.0 [0c 2863q 0f 0s], Exception 5.0* [0c 0q 0f 0s], RuntimeException 5.0* [0c 1062q 0f 0s], ArithmeticException 5.0 [9378c 542q 0f 0s], FileNotFoundException 5.0 [1167c 1722q 0f 0s], IllegalArgumentException 4.5 [0c 975q 0f 0s]

## Null pointer exception (37)

NumberFormatException 4.3 [0c 2864q 0f 0s], StringIndexOutOfBoundsException 4.2 [0c 66q 0f 0s], ClassCastException 4.2 [0c 1706q 0f 0s], ClassNotFoundException 4.0 [0c 2233q 0f 0s], IllegalStateException 4.0* [0c 1122q 0f 0s], Throwable 4.0* [0c 166q 0f 0s], UnsupportedOperationException 4.0* [0c 91q 0f 0s], SQLException 4.0* [0c 883q 0f 0s], InterruptedException 4.0* [0c 216q 0f 0s], ConcurrentModificationException 4.0* [0c 628q 0f 0s], NoClassDefFoundError 4.0* [0c 2206q 0f 0s], SecurityException 3.0 [0c 333q 0f 0s], Error 3.0* [8460c 0q 1f 0s], NoSuchElementException 3.0* [0c 580q 0f 0s], UnknownHostException 3.0* [0c 144q 0f 0s], TimeoutException 3.0* [0c 437q 0f 0s], NoSuchFileException 2.9 [0c 73q 0f 0s], SocketException 2.9 [0c 619q 0f 0s], MalformedURLException 2.9 [0c 92q 0f 0s], SocketTimeoutException 2.7 [0c 262q 0f 0s], NoRouteToHostException 2.5 [0c 0q 0f 0s], SSLException 2.5 [0c 93q 0f 0s], AssertionError 2.5 [0c 0q 0f 0s], AccessControlException 2.4 [0c 130q 0f 0s], InputMismatchException 2.3 [0c 262q 0f 0s], IllegalAccessException 2.3 [0c 79q 0f 0s], AccessDeniedException 2.3 [0c 0q 0f 0s], ConnectException 2.2 [0c 78q 0f 0s], NoSuchFieldException 2.2 [0c 32q 0f 0s], DateTimeParseException 2.1 [0c 16q 0f 0s], EOFException 2.1 [0c 213q 0f 0s], SSLHandshakeException 2.1 [0c 528q 0f 0s], URISyntaxException 2.0 [0c 0q 0f 0s], EmptyStackException 2.0 [0c 0q 0f 0s], UnsupportedClassVersionError 2.0 [0c 0q 0f 0s], NoSuchMethodException 2.0* [0c 0q 0f 0s], NoSuchMethodError 2.0* [0c 689q 0f 0s]

## Memory leak (9)

InstantiationException 1.8 [0c 62q 0f 0s], NotSerializableException 1.7 [0c 120q 0f 0s], InvocationTargetException 1.5 [0c 237q 0f 0s], ProtocolException 1.5 [0c 41q 0f 0s], UnsatisfiedLinkError 1.3 [0c 499q 0f 0s], LinkageError 1.3 [0c 104q 0f 0s], IOError 1.0* [0c 352q 0f 0s], VerifyError 1.0 [0c 205q 0f 0s], InstantiationError 0.6 [0c 88q 0f 0s]

## Race condition (7)

ArrayStoreException 1.8 [0c 10q 0f 0s], ExecutionException 1.7 [0c 18q 0f 0s], ZipException 1.5 [0c 13q 0f 0s], AbstractMethodError 1.4 [0c 22q 0f 0s], PatternSyntaxException 1.2 [0c 26q 0f 0s], FileSystemException 1.2 [0c 18q 0f 0s], ClassFormatError 1.1 [0c 20q 0f 0s]

## Heisenbug (120)

FileAlreadyExistsException 2.0 [0c 0q 0f 0s], BindException 1.9 [0c 0q 0f 0s], InternalError 1.9 [0c 0q 0f 0s], NoSuchAlgorithmException 1.9 [0c 0q 0f 0s], MissingFormatArgumentException 1.9 [0c 0q 0f 0s], NegativeArraySizeException 1.8 [0c 0q 0f 0s], DateTimeException 1.8 [0c 0q 0f 0s], SSLProtocolException 1.8 [0c 0q 0f 0s], SQLTimeoutException 1.8 [0c 0q 0f 0s], PortUnreachableException 1.8 [0c 0q 0f 0s], NoSuchFieldError 1.8 [0c 0q 0f 0s], DirectoryNotEmptyException 1.7 [0c 0q 0f 0s], SQLDataException 1.7 [0c 0q 0f 0s], InvalidPathException 1.7 [0c 0q 0f 0s], RejectedExecutionException 1.7 [0c 0q 0f 0s], SQLIntegrityConstraintViolationException 1.7 [0c 0q 0f 0s], IllegalFormatException 1.6 [0c 0q 0f 0s], SSLKeyException 1.6 [0c 0q 0f 0s], MissingResourceException 1.6 [0c 0q 0f 0s], StreamCorruptedException 1.6 [0c 0q 0f 0s], UncheckedIOException 1.6 [0c 0q 0f 0s], SQLTransientException 1.6 [0c 0q 0f 0s], ExceptionInInitializerError 1.6 [0c 0q 0f 0s], SQLSyntaxErrorException 1.6 [0c 0q 0f 0s], InvalidParameterException 1.6 [0c 0q 0f 0s], IllegalFormatConversionException 1.5 [0c 0q 0f 0s], CompletionException 1.5 [0c 0q 0f 0s], GeneralSecurityException 1.5 [0c 0q 0f 0s], DataFormatException 1.5 [0c 0q 0f 0s], InterruptedIOException 1.5 [0c 0q 0f 0s], CloneNotSupportedException 1.5 [0c 0q 0f 0s], InvalidClassException 1.5 [0c 0q 0f 0s], VirtualMachineError 1.5 [0c 0q 0f 0s], CancellationException 1.4 [0c 0q 0f 0s], UnsupportedCharsetException 1.4 [0c 0q 0f 0s], KeyStoreException 1.4 [0c 0q 0f 0s], SignatureException 1.4 [0c 0q 0f 0s], FileSystemNotFoundException 1.4 [0c 0q 0f 0s], IllegalAccessError 1.4 [0c 0q 0f 0s], ProviderNotFoundException 1.4 [0c 0q 0f 0s], SQLTransactionRollbackException 1.3 [0c 0q 0f 0s], SSLPeerUnverifiedException 1.3 [0c 0q 0f 0s], InvalidKeyException 1.3 [0c 0q 0f 0s], ClosedFileSystemException 1.3 [0c 0q 0f 0s], DigestException 1.3 [0c 0q 0f 0s], IllegalThreadStateException 1.3 [0c 0q 0f 0s], UnknownFormatConversionException 1.3 [0c 0q 0f 0s], SQLTransientConnectionException 1.3 [0c 0q 0f 0s], InvalidObjectException 1.2 [0c 0q 0f 0s], InvalidAlgorithmParameterException 1.2 [0c 0q 0f 0s], UnknownServiceException 1.2 [0c 0q 0f 0s], BatchUpdateException 1.2 [0c 0q 0f 0s], ReflectiveOperationException 1.2 [0c 0q 0f 0s], BrokenBarrierException 1.2 [0c 0q 0f 0s], HttpRetryException 1.1 [0c 0q 0f 0s], FileSystemAlreadyExistsException 1.1 [0c 0q 0f 0s], SQLFeatureNotSupportedException 1.1 [0c 0q 0f 0s], ReadOnlyFileSystemException 1.1 [0c 0q 0f 0s], KeyManagementException 1.1 [0c 0q 0f 0s], NoSuchProviderException 1.1 [0c 7q 0f 0s] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]
