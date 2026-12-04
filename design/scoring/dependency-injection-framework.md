# Scoring: dependency-injection-framework (Name a dependency injection framework)

150 answers (Bit Flip and Works on my machine left out); 10 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 1 (1%) | 1 | 0 |
| npe | 10 (7%) | 9 | 0 |
| leak | 25 (17%) | 25 | 0 |
| race | 6 (4%) | 7 | 0 |
| heisenbug | 108 (72%) | 108 | 0 |

Same tier as today: 149/150 (99%).

## Off-by-one (1)

Spring Framework 4.8 [3167c 211136q 7f 60334s]

## Null pointer exception (10)

Microsoft.Extensions.DependencyInjection 2.9 [0c 0q 0f 0s], Guice 2.9 [369c 3222q 11f 12736s], Dagger 2.8 [0c 3184q 0f 0s], Google Fruit 2.6 [0c 4q 3f 1892s], NestJS 2.5 [925c 12509q 0f 0s], Unity 2.5 [0c 3918q 0f 0s], Autofac 2.3 [0c 4317q 0f 0s], Symfony DI 2.2 [0c 36q 0f 0s], injection-js 2.2 [0c 0q 0f 0s], Castle Windsor 2.1 [0c 2766q 1f 0s]

## Memory leak (25)

Angular injector 1.9 [0c 37q 0f 0s], Weld 1.8 [0c 397q 0f 0s], Koin 1.8 [0c 503q 1f 10029s], InversifyJS 1.7 [0c 200q 0f 0s], DryIoc 1.6 [0c 238q 0f 0s], Spring.Net 1.6 [0c 629q 0f 0s], Ninject 1.6 [0c 3858q 0f 0s], Simple Injector 1.6 [0c 1108q 0f 0s], StructureMap 1.6 [0c 1727q 0f 0s], Micronaut 1.5 [171c 1792q 6f 0s], Castle MicroKernel 1.5 [0c 53q 0f 0s], PHP-DI 1.2 [0c 105q 2f 2769s], Google Wire 1.2 [0c 0q 15f 14372s], tsyringe 1.2 [0c 48q 0f 0s], metro 1.2 [0c 4267q 0f 0s], Lamar 1.1 [0c 33q 0f 0s], laminas-servicemanager 1.1 [0c 30q 0f 0s], Disco 1.1 [0c 34q 1f 0s], JBoss Seam 1.1 [75c 48q 0f 0s], Swinject 1.0 [0c 68q 0f 0s], LightInject 0.8 [0c 96q 0f 0s], Pico Container 0.8 [0c 77q 1f 0s], Scaldi 0.6 [0c 33q 0f 0s], lagom 0.6 [0c 330q 0f 0s], katana 0.5 [0c 424q 0f 0s]

## Race condition (6)

Grace 1.7 [0c 0q 20f 0s], TypeDI 1.2 [0c 16q 0f 0s], Awilix 0.9 [0c 13q 0f 0s], sword 0.7 [0c 0q 28f 0s], Boost.DI 0.6 [0c 0q 4f 1279s], MacWire 0.4 [0c 26q 0f 0s]

## Heisenbug (108)

Uber fx 1.8 [0c 0q 0f 0s], Factory 1.8 [0c 0q 2f 0s], dependency-injector 1.7 [0c 0q 0f 0s], Ray.Di 1.6 [0c 0q 0f 0s], didi 1.6 [0c 0q 0f 0s], NestJS injector 1.5 [0c 0q 0f 0s], iti 1.5 [0c 0q 0f 0s], VS MEF 1.5 [0c 0q 0f 0s], Pinject 1.4 [0c 0q 0f 0s], kotlin-inject 1.4 [0c 0q 0f 0s], facebookgo/inject 1.3 [0c 0q 0f 0s], dry-container 1.3 [0c 0q 0f 0s], Quarkus ArC 1.2 [0c 0q 0f 0s], injector 1.2 [0c 0q 2f 0s], Pimple 1.2 [0c 0q 0f 0s], rewire 1.2 [0c 0q 0f 0s], godi 1.2 [0c 9q 0f 0s], punq 1.2 [0c 0q 0f 0s], HK2 1.2 [0c 0q 0f 0s], syrinj 1.1 [0c 0q 0f 0s], samber/do 1.1 [0c 0q 0f 0s], wireup 1.1 [0c 0q 0f 0s], container-ioc 1.1 [0c 0q 0f 0s], jab 1.1 [0c 0q 0f 0s], magnet 1.1 [0c 0q 1f 0s], dingo 1.1 [0c 0q 0f 0s], ditox 1.1 [0c 0q 0f 0s], swift-dependencies 1.1 [0c 0q 0f 0s], kiwi 1.0 [0c 0q 0f 0s], Reflex 1.0 [0c 0q 8f 0s], injectable 1.0 [0c 0q 0f 0s], Governator 1.0 [0c 6q 0f 0s], Uber dig 1.0* [0c 0q 0f 0s], gontainer 1.0 [0c 0q 0f 0s], Bottle.js 1.0 [0c 0q 0f 0s], dry-auto_inject 1.0 [0c 0q 0f 0s], redi 1.0 [0c 0q 2f 0s], rodi 1.0 [0c 0q 0f 0s], toothpick 0.9 [0c 0q 0f 0s], FastDepends 0.9 [0c 0q 0f 0s], diod 0.9 [0c 0q 6f 0s], VContainer 0.9 [0c 0q 0f 0s], Go-Spring 0.9 [0c 0q 0f 0s], Aurelia DI 0.9 [0c 8q 0f 0s], gocontainer 0.9 [0c 0q 0f 0s], injekt 0.9 [0c 0q 0f 0s], autumn 0.9 [0c 0q 2f 0s], typescript-ioc 0.9 [0c 0q 0f 0s], diwire 0.8 [0c 0q 0f 0s], node-dependency-injection 0.8 [0c 0q 0f 0s], Typhoon 0.8 [0c 0q 2f 0s], componego 0.8 [0c 0q 0f 0s], GoLobby Container 0.8 [0c 0q 0f 0s], Apache OpenWebBeans 0.8 [0c 0q 0f 0s], laminas-di 0.8 [0c 0q 0f 0s], dishka 0.8 [0c 0q 0f 0s], DIKit 0.8 [0c 0q 0f 0s], inject.dart 0.8 [0c 0q 0f 0s], brandi 0.8 [0c 0q 0f 0s], Jodd Petite 0.7 [0c 0q 0f 0s] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]
