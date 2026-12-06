# Scoring: dependency-injection-framework (Name a dependency injection framework)

150 answers (Bit Flip and Works on my machine left out); 10 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 1 (1%) | 1 | 0 |
| npe | 10 (7%) | 10 | 0 |
| leak | 21 (14%) | 21 | 0 |
| race | 6 (4%) | 6 | 0 |
| heisenbug | 112 (75%) | 112 | 0 |

Same tier as today: 150/150 (100%).

## Off-by-one (1)

Spring Framework 4.8 [3167c 211136q 7f 60334s 0p]

## Null pointer exception (10)

Microsoft.Extensions.DependencyInjection 2.9 [0c 0q 0f 0s 1p], Guice 2.9 [369c 3222q 11f 12736s 25p], Dagger 2.8 [0c 3184q 0f 0s 4p], Google Fruit 2.6 [0c 4q 3f 1892s 1p], NestJS 2.5 [925c 12509q 0f 0s 385p], Unity 2.5 [0c 3918q 0f 0s 0p], Autofac 2.3 [0c 4317q 0f 0s 7p], Symfony DI 2.2 [0c 36q 0f 0s 0p], injection-js 2.2 [0c 0q 0f 0s 0p], Castle Windsor 2.1 [0c 2766q 1f 0s 0p]

## Memory leak (21)

Angular injector 1.9 [0c 37q 0f 0s 0p], Weld 1.8 [0c 397q 0f 0s 0p], Koin 1.8 [0c 503q 1f 10029s 0p], InversifyJS 1.7 [0c 200q 0f 0s 3p], DryIoc 1.6 [0c 238q 0f 0s 1p], Spring.Net 1.6 [0c 629q 0f 0s 0p], Ninject 1.6 [0c 3858q 0f 0s 1p], Simple Injector 1.6 [0c 1108q 0f 0s 0p], StructureMap 1.6 [0c 1727q 0f 0s 3p], Micronaut 1.5 [171c 1792q 6f 0s 52p], PHP-DI 1.2 [0c 105q 2f 2769s 1p], Google Wire 1.2 [0c 0q 15f 14372s 5p], tsyringe 1.2 [0c 48q 0f 0s 4p], Lamar 1.1 [0c 33q 0f 0s 0p], laminas-servicemanager 1.1 [0c 30q 0f 0s 0p], JBoss Seam 1.1 [75c 48q 0f 0s 0p], Swinject 1.0 [0c 68q 0f 0s 1p], LightInject 0.8 [0c 96q 0f 0s 0p], Pico Container 0.8 [0c 77q 1f 0s 0p], Scaldi 0.6 [0c 33q 0f 0s 0p], lagom 0.6 [0c 330q 0f 0s 0p]

## Race condition (6)

Grace 1.7 [0c 0q 20f 0s 0p], TypeDI 1.2 [0c 16q 0f 0s 2p], Awilix 0.9 [0c 13q 0f 0s 1p], sword 0.7 [0c 0q 28f 0s 0p], Boost.DI 0.6 [0c 0q 4f 1279s 0p], MacWire 0.4 [0c 26q 0f 0s 1p]

## Heisenbug (112)

Uber fx 1.8 [0c 0q 0f 0s 3p], Factory 1.8 [0c 0q 2f 0s 0p], dependency-injector 1.7 [0c 0q 0f 0s 0p], Ray.Di 1.6 [0c 0q 0f 0s 0p], didi 1.6 [0c 0q 0f 0s 0p], NestJS injector 1.5 [0c 0q 0f 0s 0p], iti 1.5 [0c 0q 0f 0s 0p], VS MEF 1.5 [0c 0q 0f 0s 0p], Castle MicroKernel 1.5 [0c 0q 0f 0s 0p], Pinject 1.4 [0c 0q 0f 0s 0p], kotlin-inject 1.4 [0c 0q 0f 0s 0p], facebookgo/inject 1.3 [0c 0q 0f 0s 0p], dry-container 1.3 [0c 0q 0f 0s 0p], Quarkus ArC 1.2 [0c 0q 0f 0s 0p], injector 1.2 [0c 0q 2f 0s 0p], Pimple 1.2 [0c 0q 0f 0s 0p], rewire 1.2 [0c 0q 0f 0s 0p], godi 1.2 [0c 9q 0f 0s 0p], punq 1.2 [0c 0q 0f 0s 0p], HK2 1.2 [0c 0q 0f 0s 0p], metro 1.2 [0c 0q 0f 0s 0p], syrinj 1.1 [0c 0q 0f 0s 0p], samber/do 1.1 [0c 0q 0f 0s 2p], wireup 1.1 [0c 0q 0f 0s 0p], Disco 1.1 [0c 0q 1f 0s 0p], container-ioc 1.1 [0c 0q 0f 0s 0p], jab 1.1 [0c 0q 0f 0s 0p], magnet 1.1 [0c 0q 1f 0s 0p], dingo 1.1 [0c 0q 0f 0s 0p], ditox 1.1 [0c 0q 0f 0s 0p], swift-dependencies 1.1 [0c 0q 0f 0s 1p], kiwi 1.0 [0c 0q 0f 0s 0p], Reflex 1.0 [0c 0q 8f 0s 0p], injectable 1.0 [0c 0q 0f 0s 0p], Governator 1.0 [0c 6q 0f 0s 2p], Uber dig 1.0* [0c 0q 0f 0s 0p], gontainer 1.0 [0c 0q 0f 0s 0p], Bottle.js 1.0 [0c 0q 0f 0s 0p], dry-auto_inject 1.0 [0c 0q 0f 0s 0p], redi 1.0 [0c 0q 2f 0s 0p], rodi 1.0 [0c 0q 0f 0s 0p], toothpick 0.9 [0c 0q 0f 0s 0p], FastDepends 0.9 [0c 0q 0f 0s 0p], diod 0.9 [0c 0q 6f 0s 0p], VContainer 0.9 [0c 0q 0f 0s 0p], Go-Spring 0.9 [0c 0q 0f 0s 0p], Aurelia DI 0.9 [0c 8q 0f 0s 0p], gocontainer 0.9 [0c 0q 0f 0s 0p], injekt 0.9 [0c 0q 0f 0s 0p], autumn 0.9 [0c 0q 2f 0s 0p], typescript-ioc 0.9 [0c 0q 0f 0s 0p], diwire 0.8 [0c 0q 0f 0s 0p], node-dependency-injection 0.8 [0c 0q 0f 0s 0p], Typhoon 0.8 [0c 0q 2f 0s 0p], componego 0.8 [0c 0q 0f 0s 0p], GoLobby Container 0.8 [0c 0q 0f 0s 0p], Apache OpenWebBeans 0.8 [0c 0q 0f 0s 0p], laminas-di 0.8 [0c 0q 0f 0s 0p], dishka 0.8 [0c 0q 0f 0s 0p], DIKit 0.8 [0c 0q 0f 0s 0p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
