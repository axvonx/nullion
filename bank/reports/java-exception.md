# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: Java, exception, JDK.

## java-exception

185 candidates; 181 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Error | 70 | 79 | 1046 | 0.80 | npe | counts | npe | — |
| Exception | 1325 | 2272 | 8149 | 0.80 | npe | counts | npe | — |
| NullPointerException | 0 | 1 | 1 | 0.80 | npe | judge | npe | — |
| AbstractMethodError ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ArithmeticException ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| ArrayIndexOutOfBoundsException ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| ArrayStoreException ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| AssertionError ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| BootstrapMethodError ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ClassCastException ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| ClassCircularityError ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ClassFormatError ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ClassNotFoundException ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| CloneNotSupportedException ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| EnumConstantNotPresentException ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ExceptionInInitializerError ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| IllegalAccessError ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IllegalAccessException ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| IllegalArgumentException ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| IllegalCallerException ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IllegalMonitorStateException ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IllegalStateException ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| IllegalThreadStateException ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| IncompatibleClassChangeError ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IndexOutOfBoundsException ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| InstantiationError ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| InstantiationException ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| InternalError ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| InterruptedException ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| LayerInstantiationException ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LinkageError ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| MatchException ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| NegativeArraySizeException ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| NoClassDefFoundError ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NoSuchFieldError ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NoSuchFieldException ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| NoSuchMethodError ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| NoSuchMethodException ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| NumberFormatException ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| OutOfMemoryError ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ReflectiveOperationException ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| RuntimeException ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| SecurityException ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| StackOverflowError ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| StringIndexOutOfBoundsException ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| ThreadDeath | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| Throwable ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| TypeNotPresentException ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| UnknownError ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| UnsatisfiedLinkError ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| UnsupportedClassVersionError ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| UnsupportedOperationException ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| VerifyError ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| VirtualMachineError ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| WrongThreadException ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ConcurrentModificationException ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| DuplicateFormatFlagsException ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| EmptyStackException ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| FormatFlagsConversionMismatchException ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FormatterClosedException ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IllegalFormatArgumentIndexException ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IllegalFormatCodePointException ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IllegalFormatConversionException ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| IllegalFormatException ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| IllegalFormatFlagsException ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IllegalFormatPrecisionException ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IllegalFormatWidthException ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IllformedLocaleException ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| InputMismatchException ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| InvalidPropertiesFormatException ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MissingFormatArgumentException ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| MissingFormatWidthException ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MissingResourceException ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| NoSuchElementException ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| TooManyListenersException ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| UnknownFormatConversionException ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| UnknownFormatFlagsException ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BrokenBarrierException ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| CancellationException ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| CompletionException ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ExecutionException ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| RejectedExecutionException ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| StructureViolationException ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TimeoutException ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| CharConversionException ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| EOFException ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| FileNotFoundException ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| IOError ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| IOException ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| InterruptedIOException ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| InvalidClassException ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| InvalidObjectException ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| NotActiveException ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NotSerializableException ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ObjectStreamException ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| OptionalDataException ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| StreamCorruptedException ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| SyncFailedException ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| UTFDataFormatException ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| UncheckedIOException ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| UnsupportedEncodingException ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| WriteAbortedException ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AccessDeniedException ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| AtomicMoveNotSupportedException ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ClosedDirectoryStreamException ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ClosedFileSystemException ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ClosedWatchServiceException ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DirectoryIteratorException ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DirectoryNotEmptyException ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| FileAlreadyExistsException ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| FileSystemAlreadyExistsException ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FileSystemException ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| FileSystemLoopException ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FileSystemNotFoundException ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| InvalidPathException ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| NoSuchFileException ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| NotDirectoryException ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NotLinkException ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ProviderMismatchException ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ProviderNotFoundException ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ReadOnlyFileSystemException ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BindException ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ConnectException ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| HttpRetryException ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MalformedURLException ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| NoRouteToHostException ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| PortUnreachableException ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ProtocolException ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| SocketException ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| SocketTimeoutException ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| URISyntaxException ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| UnknownHostException ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| UnknownServiceException ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AccessControlException ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| DigestException ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GeneralSecurityException ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| InvalidAlgorithmParameterException ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| InvalidKeyException ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| InvalidParameterException ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| KeyException ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| KeyManagementException ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| KeyStoreException ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| NoSuchAlgorithmException ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| NoSuchProviderException ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| PrivilegedActionException ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ProviderException ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SignatureException ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| UnrecoverableEntryException ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| UnrecoverableKeyException ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GenericSignatureFormatError ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| InaccessibleObjectException ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| InvocationTargetException ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| MalformedParameterizedTypeException ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MalformedParametersException ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| UndeclaredThrowableException ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| SSLException ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| SSLHandshakeException ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| SSLKeyException ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SSLPeerUnverifiedException ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| SSLProtocolException ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| BatchUpdateException ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| SQLClientInfoException ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SQLDataException ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SQLException ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| SQLFeatureNotSupportedException ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| SQLIntegrityConstraintViolationException ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| SQLInvalidAuthorizationSpecException ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SQLNonTransientConnectionException ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SQLNonTransientException ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SQLRecoverableException ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SQLSyntaxErrorException ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| SQLTimeoutException ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| SQLTransactionRollbackException ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SQLTransientConnectionException ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SQLTransientException ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ZipException ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| DataFormatException ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ServiceConfigurationError ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| UnsupportedCharsetException ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IllegalCharsetNameException ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PatternSyntaxException ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| DateTimeException ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| JarException ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ReadOnlyBufferException ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IdentityException ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): none

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none


## Precision sample

20/20 sampled answers are members (100%); 17/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-12-05 19:47 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/java-exception.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine are PRELIMINARY (ThreadDeath; no Works on my machine): the owner confirms or swaps them (reasons and contenders in the report)
- scripts/bank/obvious-draft/java-exception.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 248, pass B kept 249 of 1457 harvested lines |
| obvious coverage | PASS | 34/34 obvious answers accepted |
| head recall | PASS | head 9/9 well-known probe answers playable (100%, bar 80% for claude-sonnet-5-5); all depths 97/102 (95%); 0 Inbox-only, 5 added to the Inbox; misses: LambdaConversionException, BufferOverflowException, BufferUnderflowException, UnsupportedTemporalTypeException, ZoneRulesException (design/recall/java-exception-probe.md) |
| link coverage | WARN | 5/185 answers have an article (5 found now) (3%); score.py looks up the rest itself |
| precision | PASS | 20/20 sampled answers are members (100%), 17/20 with acceptable tier |
| answer count | PASS | 185 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | no existing category shares 10% of its answers |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 4 | 4 |
| Works on my machine | 0 | 0 |
| Null pointer exception | 14 | 14 |
| Memory leak | 34 | 34 |
| Race condition | 54 | 54 |
| Heisenbug | 78 | 78 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 6.

Source gaps (report only, adopting a source is the owner's call): 5 listed answers the bank lacks; 12 proposed sources exist (design/source-audit/java-exception.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: ThreadDeath**: cautionary: It was the Error injected into a thread by Thread.stop(). That method was deprecated in Java 1.2 because unwinding a thread at an arbitrary point can leave locked objects in a damaged state, and since JDK 20 it throws UnsupportedOperationException.
- **Works on my machine: none**: No Java exception is known as the in-joke answer: the common ones (NullPointerException, StackOverflowError) are sincere answers, and the rest are only obscure with no nameable reputation.

Contenders:

- Bit Flip: UnknownError: oddity: Its official Javadoc describes it as thrown 'when an unknown but serious exception has occurred in the Java Virtual Machine', so the JDK ships an error whose whole meaning is 'we don't know'.
- Bit Flip: ClassCircularityError: oddity: The JVM throws it when it detects a circularity in the superclass hierarchy of a class being loaded, for example a class that ends up as its own superclass through separately compiled class files.
- Works on my machine: ArrayStoreException: Showing off Java's covariant-array hole, but it is a textbook item that many tech-literate players would type sincerely.
- Works on my machine: IllegalMonitorStateException: A concurrency deep cut people mention to show they know wait/notify, but it has no real in-joke reputation.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## java-exception
_Name a Java exception or error_

Works on my machine:
- [ ] ThreadDeath
- [ ] VerifyError
- [ ] IllegalMonitorStateException
- [ ] ArrayStoreException
- [ ] CloneNotSupportedException
- [ ] other: 

Bit Flip:
- [ ] TooManyListenersException
- [ ] UnknownError
- [ ] ClassCircularityError
- [ ] IllformedLocaleException
- [ ] WrongThreadException
- [ ] StructureViolationException
- [ ] FormatterClosedException
- [ ] IdentityException
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 21 |
| harvest | done | 5 |
| filter | done | 42 |
| compare | done | 0 |
| escalate | done | 6 |
| merge | done | 29 |
| aliases | done | 28 |
| recall | done | 62 |
| links | done | 0 |
| precision | done | 7 |
| search | done | 2 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 15:08 UTC (Sonnet; precision check 5/5)

- Accepted into their suggested tiers as (auto), no source names them (5): LambdaConversionException, BufferOverflowException, BufferUnderflowException, UnsupportedTemporalTypeException, ZoneRulesException.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/java-exception.md: 0.
- Left for you in the Inbox: 1 (1 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-25 11:55 UTC (Sonnet; its 0 unsure to Opus, which answered 0; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (82): IdentityException, AEADBadTagException, AWTError, AWTException, AbsentInformationException, AgentInitializationException, AgentLoadException, AlreadyBoundException, AnnotationFormatError, AnnotationTypeMismatchException, AsynchronousCloseException, AttachNotSupportedException, BadLocationException, BadPaddingException, CancelledKeyException, CertPathValidatorException, CertificateException, CertificateExpiredException, CertificateNotYetValidException, CharacterCodingException, ClosedByInterruptException, ClosedChannelException, CommunicationException, DOMException, DatatypeConfigurationException, FactoryConfigurationError, FailedLoginException, FindException, FontFormatException, HeadlessException, IIOException, IllegalBlockSizeException, IllegalComponentStateException, IncompatibleThreadStateException, IncompleteAnnotationException, InstanceAlreadyExistsException, InstanceNotFoundException, InvalidKeySpecException, InvalidMarkException, InvalidSearchFilterException, InvalidStackFrameException, LdapReferralException, LineUnavailableException, LoginException, MBeanException, MBeanRegistrationException, MalformedObjectNameException, MidiUnavailableException, NameAlreadyBoundException, NameNotFoundException, NamingException, NoInitialContextException, NoSuchObjectException, NoSuchPaddingException, NotBoundException, NotCompliantMBeanException, NotYetConnectedException, ObjectCollectedException, OverlappingFileLockException, ParseException, ParserConfigurationException, PrinterException, PropertyVetoException, RemoteException, SAXException, SAXNotRecognizedException, SAXParseException, ServiceUnavailableException, ShortBufferException, SizeLimitExceededException, TransformerConfigurationException, TransformerException, TransformerFactoryConfigurationError, UnmarshalException, UnresolvedReferenceException, UnsupportedAudioFileException, UnsupportedFlavorException, UnsupportedLookAndFeelException, VMDisconnectedException, WrongMethodTypeException, XMLStreamException, XPathExpressionException.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/java-exception.md: 0.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
