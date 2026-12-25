# Scoring: java-exception (Name a Java exception or error)

271 answers (Bit Flip and Works on my machine left out); 19 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 11 (4%) | 11 | 0 |
| npe | 40 (15%) | 38 | 0 |
| leak | 13 (5%) | 9 | 0 |
| race | 8 (3%) | 42 | 0 |
| heisenbug | 199 (73%) | 171 | 0 |

Same tier as today: 235/271 (87%).

## Off-by-one (11)

NullPointerException 6.1 [0c 15994q 0f 0s 0p], IOException 5.5 [0c 1453q 0f 0s 0p], StackOverflowError 5.4 [1540c 4220q 0f 0s 0p], OutOfMemoryError 5.4 [2556c 8481q 0f 0s 0p], ArrayIndexOutOfBoundsException 5.1 [0c 2863q 0f 0s 0p], IndexOutOfBoundsException 5.0 [0c 2863q 0f 0s 0p], Exception 5.0* [0c 0q 0f 0s 0p], RuntimeException 5.0* [0c 1062q 0f 0s 0p], ArithmeticException 5.0 [9378c 542q 0f 0s 0p], FileNotFoundException 5.0 [1167c 1722q 0f 0s 0p], IllegalArgumentException 4.5 [0c 975q 0f 0s 0p]

## Null pointer exception (40)

NumberFormatException 4.3 [0c 2864q 0f 0s 0p], ClassCastException 4.2 [0c 1706q 0f 0s 0p], StringIndexOutOfBoundsException 4.2 [0c 66q 0f 0s 0p], ClassNotFoundException 4.0 [0c 2233q 0f 0s 0p], IllegalStateException 4.0* [0c 1122q 0f 0s 0p], Throwable 4.0* [0c 166q 0f 0s 0p], UnsupportedOperationException 4.0* [0c 91q 0f 0s 0p], SQLException 4.0* [0c 883q 0f 0s 0p], InterruptedException 4.0* [0c 216q 0f 0s 0p], ConcurrentModificationException 4.0* [0c 628q 0f 0s 0p], NoClassDefFoundError 4.0* [0c 2206q 0f 0s 0p], SecurityException 3.0 [0c 333q 0f 0s 0p], Error 3.0* [8460c 0q 1f 0s 0p], NoSuchElementException 3.0* [0c 580q 0f 0s 0p], UnknownHostException 3.0* [0c 144q 0f 0s 0p], TimeoutException 3.0* [0c 437q 0f 0s 0p], ParseException 3.0* [0c 186q 0f 0s 0p], NoSuchFileException 2.9 [0c 73q 0f 0s 0p], SocketException 2.9 [0c 619q 0f 0s 0p], MalformedURLException 2.9 [0c 92q 0f 0s 0p], SocketTimeoutException 2.7 [0c 262q 0f 0s 0p], RemoteException 2.6 [0c 27q 0f 0s 0p], NoRouteToHostException 2.5 [0c 0q 0f 0s 0p], SSLException 2.5 [0c 93q 0f 0s 0p], AssertionError 2.5 [0c 0q 0f 0s 0p], AccessControlException 2.4 [0c 130q 0f 0s 0p], InputMismatchException 2.3 [0c 262q 0f 0s 0p], BufferOverflowException 2.3 [0c 0q 0f 0s 0p], IllegalAccessException 2.3 [0c 79q 0f 0s 0p], AccessDeniedException 2.3 [0c 0q 0f 0s 0p], ConnectException 2.2 [0c 78q 0f 0s 0p], NoSuchFieldException 2.2 [0c 32q 0f 0s 0p], DateTimeParseException 2.1 [0c 16q 0f 0s 0p], EOFException 2.1 [0c 1847q 0f 0s 0p], SSLHandshakeException 2.1 [0c 528q 0f 0s 0p], URISyntaxException 2.0 [0c 0q 0f 0s 0p], EmptyStackException 2.0 [0c 0q 0f 0s 0p], UnsupportedClassVersionError 2.0 [0c 0q 0f 0s 0p], NoSuchMethodException 2.0* [0c 0q 0f 0s 0p], NoSuchMethodError 2.0* [0c 689q 0f 0s 0p]

## Memory leak (13)

InstantiationException 1.8 [0c 62q 0f 0s 0p], NotSerializableException 1.7 [0c 120q 0f 0s 0p], SAXParseException 1.6 [0c 127q 0f 0s 0p], BadPaddingException 1.6 [0c 75q 0f 0s 0p], InvocationTargetException 1.5 [0c 237q 0f 0s 0p], ProtocolException 1.5 [0c 41q 0f 0s 0p], UnsatisfiedLinkError 1.3 [0c 499q 0f 0s 0p], LinkageError 1.3 [0c 104q 0f 0s 0p], CommunicationException 1.1 [0c 47q 0f 0s 0p], IOError 1.0* [0c 352q 0f 0s 0p], VerifyError 1.0 [0c 205q 0f 0s 0p], DOMException 0.6 [0c 119q 0f 0s 0p], InstantiationError 0.6 [0c 88q 0f 0s 0p]

## Race condition (8)

BufferUnderflowException 1.8 [0c 15q 0f 0s 0p], ArrayStoreException 1.8 [0c 10q 0f 0s 0p], ExecutionException 1.7 [0c 18q 0f 0s 0p], ZipException 1.5 [0c 13q 0f 0s 0p], AbstractMethodError 1.4 [0c 22q 0f 0s 0p], PatternSyntaxException 1.2 [0c 26q 0f 0s 0p], FileSystemException 1.2 [0c 18q 0f 0s 0p], ClassFormatError 1.1 [0c 20q 0f 0s 0p]

## Heisenbug (199)

FileAlreadyExistsException 2.0 [0c 0q 0f 0s 0p], BindException 1.9 [0c 0q 0f 0s 0p], InternalError 1.9 [0c 0q 0f 0s 0p], ServiceUnavailableException 1.9 [0c 0q 0f 0s 0p], NoSuchAlgorithmException 1.9 [0c 0q 0f 0s 0p], MissingFormatArgumentException 1.9 [0c 0q 0f 0s 0p], CertificateException 1.8 [0c 0q 0f 0s 0p], NegativeArraySizeException 1.8 [0c 0q 0f 0s 0p], DateTimeException 1.8 [0c 0q 0f 0s 0p], SSLProtocolException 1.8 [0c 0q 0f 0s 0p], SQLTimeoutException 1.8 [0c 0q 0f 0s 0p], PortUnreachableException 1.8 [0c 0q 0f 0s 0p], NoSuchFieldError 1.8 [0c 0q 0f 0s 0p], DirectoryNotEmptyException 1.7 [0c 0q 0f 0s 0p], SQLDataException 1.7 [0c 0q 0f 0s 0p], NameNotFoundException 1.7 [0c 0q 0f 0s 0p], InvalidPathException 1.7 [0c 0q 0f 0s 0p], RejectedExecutionException 1.7 [0c 0q 0f 0s 0p], SQLIntegrityConstraintViolationException 1.7 [0c 0q 0f 0s 0p], SSLKeyException 1.6 [0c 0q 0f 0s 0p], IllegalFormatException 1.6 [0c 0q 0f 0s 0p], MissingResourceException 1.6 [0c 0q 0f 0s 0p], StreamCorruptedException 1.6 [0c 0q 0f 0s 0p], SAXException 1.6 [0c 0q 0f 0s 0p], SQLTransientException 1.6 [0c 0q 0f 0s 0p], UncheckedIOException 1.6 [0c 0q 0f 0s 0p], ClosedChannelException 1.6 [0c 0q 0f 0s 0p], ExceptionInInitializerError 1.6 [0c 0q 0f 0s 0p], SQLSyntaxErrorException 1.6 [0c 0q 0f 0s 0p], InvalidParameterException 1.6 [0c 0q 0f 0s 0p], IllegalFormatConversionException 1.5 [0c 0q 0f 0s 0p], DataFormatException 1.5 [0c 0q 0f 0s 0p], CompletionException 1.5 [0c 0q 0f 0s 0p], GeneralSecurityException 1.5 [0c 0q 0f 0s 0p], InterruptedIOException 1.5 [0c 0q 0f 0s 0p], CloneNotSupportedException 1.5 [0c 0q 0f 0s 0p], InvalidClassException 1.5 [0c 0q 0f 0s 0p], VirtualMachineError 1.5 [0c 0q 0f 0s 0p], AWTException 1.4 [0c 0q 0f 0s 0p], CharacterCodingException 1.4 [0c 0q 0f 0s 0p], UnsupportedCharsetException 1.4 [0c 0q 0f 0s 0p], CancellationException 1.4 [0c 0q 0f 0s 0p], KeyStoreException 1.4 [0c 0q 0f 0s 0p], UnmarshalException 1.4 [0c 0q 0f 0s 0p], FileSystemNotFoundException 1.4 [0c 0q 0f 0s 0p], SignatureException 1.4 [0c 0q 0f 0s 0p], XMLStreamException 1.4 [0c 0q 0f 0s 0p], IllegalAccessError 1.4 [0c 0q 0f 0s 0p], NotBoundException 1.4 [0c 0q 0f 0s 0p], ProviderNotFoundException 1.4 [0c 0q 0f 0s 0p], SQLTransactionRollbackException 1.3 [0c 0q 0f 0s 0p], SSLPeerUnverifiedException 1.3 [0c 0q 0f 0s 0p], CertificateExpiredException 1.3 [0c 0q 0f 0s 0p], InvalidKeyException 1.3 [0c 0q 0f 0s 0p], ClosedFileSystemException 1.3 [0c 0q 0f 0s 0p], DigestException 1.3 [0c 0q 0f 0s 0p], SQLTransientConnectionException 1.3 [0c 0q 0f 0s 0p], IllegalThreadStateException 1.3 [0c 0q 0f 0s 0p], UnknownFormatConversionException 1.3 [0c 0q 0f 0s 0p], InvalidObjectException 1.2 [0c 0q 0f 0s 0p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
