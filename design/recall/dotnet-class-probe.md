# Head-recall probe: dotnet-class (Name a .NET class)

Head (18 probe answers with >= 1000 monthly Wikipedia views; probe written by claude-sonnet-5-5): 100% playable, bar 80%. All depths: 68 of 83 real probe answers are playable (82%); 0 only in the Inbox; 15 new ones added to the Inbox; 0 probe answers judged not members (out of scope or not real).

## Misses by sub-kind
- I/O and networking: SocketsHttpHandler, PipeReader, MemoryMappedFile
- collections: ConcurrentDictionary, FrozenDictionary
- core and base types: ConditionalWeakTable, AssemblyLoadContext
- memory and value types: ReadOnlySequence, MemoryPool, SearchValues
- static utility classes: Unsafe, RuntimeHelpers, BitOperations
- text and formatting: Utf8JsonReader
- threading and tasks: Barrier

## Inbox only (rejected in play until promoted)

## Judged
- Unsafe (×1): **to the Inbox** as Unsafe (heisenbug): System.Runtime.CompilerServices.Unsafe is a public static class in the BCL, and the scope lists it as an example.
- RuntimeHelpers (×1): **to the Inbox** as RuntimeHelpers (race): System.Runtime.CompilerServices.RuntimeHelpers is a public static BCL class, known mainly to advanced developers.
- BitOperations (×1): **to the Inbox** as BitOperations (race): System.Numerics.BitOperations is a public static BCL class for bit-level helpers.
- ConditionalWeakTable (×1): **to the Inbox** as ConditionalWeakTable (heisenbug): System.Runtime.CompilerServices.ConditionalWeakTable is a public BCL class, and the scope lists it as an example.
- AssemblyLoadContext (×1): **to the Inbox** as AssemblyLoadContext (race): System.Runtime.Loader.AssemblyLoadContext is a public BCL class for loading assemblies.
- ConcurrentDictionary (×1): **to the Inbox** as ConcurrentDictionary (leak): System.Collections.Concurrent.ConcurrentDictionary is a well-known BCL collection class.
- FrozenDictionary (×1): **to the Inbox** as FrozenDictionary (race): System.Collections.Frozen.FrozenDictionary is a public abstract BCL class added in .NET 8.
- Utf8JsonReader (×1): **to the Inbox** as Utf8JsonReader (race): System.Text.Json.Utf8JsonReader is a public ref struct in the BCL, and structs count.
- SocketsHttpHandler (×1): **to the Inbox** as SocketsHttpHandler (race): System.Net.Http.SocketsHttpHandler is a public BCL class behind HttpClient.
- PipeReader (×1): **to the Inbox** as PipeReader (race): System.IO.Pipelines.PipeReader is a public abstract class, and the package ships with the shared runtime libraries.
- MemoryMappedFile (×1): **to the Inbox** as MemoryMappedFile (race): System.IO.MemoryMappedFiles.MemoryMappedFile is a public BCL class.
- Barrier (×1): **to the Inbox** as Barrier (race): System.Threading.Barrier is a public BCL synchronization class.
- ReadOnlySequence (×1): **to the Inbox** as ReadOnlySequence (heisenbug): System.Buffers.ReadOnlySequence<T> is a public BCL struct, and structs count.
- MemoryPool (×1): **to the Inbox** as MemoryPool (race): System.Buffers.MemoryPool<T> is a public abstract BCL class.
- SearchValues (×1): **to the Inbox** as SearchValues (heisenbug): System.Buffers.SearchValues is a public BCL class added in .NET 8.

## Covered
- Console
- Math
- Convert
- Environment
- GC
- Marshal
- BitConverter
- Buffer
- NativeLibrary
- Object
- String
- Array
- Type
- Random
- Enum
- Stopwatch
- Attribute
- Activator
- Lazy
- WeakReference
- TypedReference
- List
- Dictionary
- HashSet
- Queue
- Stack
- SortedDictionary
- LinkedList
- ImmutableArray
- PriorityQueue
- CollectionsMarshal
- ImmutableInterlocked
- StringBuilder
- Regex
- Encoding
- CultureInfo
- StringComparer
- UTF8Encoding
- CompositeFormat
- StringInfo
- File
- Path
- Stream
- HttpClient
- Directory
- StreamReader
- Socket
- MemoryStream
- FileStream
- Thread
- Task
- Parallel
- ThreadPool
- Timer
- Interlocked
- SemaphoreSlim
- CancellationTokenSource
- Monitor
- SpinLock
- ReaderWriterLockSlim
- AsyncLocal
- DateTime
- TimeSpan
- Guid
- Span
- Memory
- ArrayPool
- MemoryMarshal
