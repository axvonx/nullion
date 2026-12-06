# Scope: Name a .NET class
id: dotnet-class · by: claude (draft: the owner may veto any line)

A public type from the .NET base class library (BCL), the System.* namespaces that ship with the runtime, named with or without its namespace (List or System.Collections.Generic.List). Static and abstract classes count, and so do well-known structs such as Span, DateTime and Guid, which players treat as classes. Exception types do not count, and neither do WinForms, WPF, ASP.NET or other app-framework types, nor third-party libraries.

## Sub-kinds
- static utility classes: Console, Math, GC, Marshal, Convert, Environment, Buffer
- core and base types: Object, String, Array, Type, Activator, Attribute, Lazy
- collections: List, Dictionary, HashSet, Queue, Stack, ConcurrentDictionary, ImmutableArray
- text and formatting: StringBuilder, Encoding, Regex, CultureInfo
- I/O and networking: Stream, File, Path, StreamReader, HttpClient, Socket, Uri
- threading and tasks: Thread, Task, Interlocked, CancellationTokenSource, Monitor
- memory and value types: Span, Memory, ArrayPool, DateTime, TimeSpan, Guid

## In
- Any public class in the BCL System.* namespaces, including static and abstract classes (Console, Math, Thread, Stream, GC, Marshal, Object).
- Well-known BCL structs, including ref structs (Span, DateTime, Guid, TimeSpan). Span is named in the Accepts line, so structs count.
- Generic types by their bare name (List, Dictionary) or with type arguments (List<T>).
- Attribute classes in the BCL (Attribute, ObsoleteAttribute).

## Out
- Exception types (Exception, ArgumentException, NullReferenceException): the Accepts line excludes them. This is not widened here.
- DbContext: Entity Framework Core is not part of the BCL (known scope-out, no partial credit).
- Form: WinForms is an app framework (known scope-out, no partial credit).
- ASP.NET Core, WPF and other app-framework types (Controller, Window, WebApplication).
- Third-party libraries (Newtonsoft.Json's JsonConvert, Serilog's Log).
- Interfaces (IEnumerable, IDisposable) and enums (DayOfWeek, FileMode): the Accepts line does not name them.
- Namespaces, assemblies and languages (System, System.Linq, C#).
- User-written classes (Program, Startup).
- Methods, properties and members (Console.WriteLine, List.Add).

## Examples
- off-by-one: Console, String, List, Math, Object
- npe: Dictionary, StringBuilder, DateTime, File, Task
- leak: HttpClient, Stream, Thread, Guid, GC
- race: Interlocked, Span, ConcurrentDictionary, CancellationTokenSource, Marshal
- heisenbug: Lazy, WeakReference, ArrayPool, ConditionalWeakTable, Unsafe
