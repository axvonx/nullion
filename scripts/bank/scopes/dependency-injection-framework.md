# Scope: Name a dependency injection framework
id: dependency-injection-framework · by: claude (draft: the owner may veto any line)

A named framework or container that creates and wires a program's dependencies (services, repositories, components) for it through inversion of control, in any language, current or historical. A small library counts when people know it by its project or package name.

## Sub-kinds
- JVM containers: Spring Framework, Google Guice, Dagger, Micronaut, Quarkus ArC, Weld (the CDI reference), HK2, PicoContainer
- .NET containers: Microsoft.Extensions.DependencyInjection, Autofac, Ninject, Castle Windsor, Unity, SimpleInjector, Lamar
- JavaScript and TypeScript: InversifyJS, tsyringe, Awilix, NestJS's injector, Angular's injector
- Python: dependency-injector, injector, punq, lagom
- PHP: Symfony DependencyInjection, PHP-DI, Pimple
- Go: Google Wire, Uber dig, Uber fx
- C++: Boost.DI, Google Fruit, Kangaru
- Ruby: dry-auto_inject, dry-container

## In
- Containers and frameworks named by project or package name, such as Autofac or tsyringe.
- Historical and language-neutral systems that people still name, such as PicoContainer.
- Standards-based containers named by their spec or implementation, such as Weld for CDI.

## Out
- The Service Locator and Dependency Inversion patterns and the phrase "inversion of control" as concepts.
- Injection styles as techniques: constructor injection, setter injection, field injection.
- Annotations, attributes and API calls: @Inject, @Autowired, [Injectable], container.resolve(), AddScoped().
- Module and config files: Guice Module classes, Spring XML, appsettings.json.
- Dependency managers: Maven, Gradle, npm, Cargo, NuGet, pip.
- Mocking and test-double libraries: Mockito, Moq, unittest.mock.
- Dependency injection built into a web framework with no separate name, such as FastAPI's Depends.
- Factories, event buses and plugin systems.

## Examples
- off-by-one: Spring Framework, Google Guice, Dagger, Autofac, InversifyJS
- npe: tsyringe, Pimple, Google Wire, Boost.DI, dry-auto_inject
- leak: Unity, Castle Windsor, PicoContainer, Lamar, Kangaru
- race: Weld, HK2, Micronaut, Google Fruit, lagom
- heisenbug: Uber dig, Symfony DependencyInjection, PHP-DI, SimpleInjector, Awilix
