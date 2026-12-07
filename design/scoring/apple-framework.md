# Scoring: apple-framework (Name an Apple framework)

41 answers (Bit Flip and Works on my machine left out); 9 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 5 (12%) | 4 | 0 |
| npe | 23 (56%) | 12 | 0 |
| leak | 6 (15%) | 9 | 0 |
| race | 0 (0%) | 11 | 0 |
| heisenbug | 7 (17%) | 5 | 0 |

Same tier as today: 16/41 (39%).

## Off-by-one (5)

WebKit 5.0* [18901c 7479q 0f 0s 0p], Metal 5.0* [3899c 0q 2f 0s 0p], Cocoa 5.0* [1662c 34525q 1f 0s 0p], SwiftUI 4.7 [846c 38567q 0f 0s 0p], UIKit 4.6 [563c 12123q 0f 0s 0p]

## Null pointer exception (23)

Core Data 4.2 [177c 29182q 0f 0s 0p], Core Location 4.0* [1105c 3107q 0f 0s 0p], Core Animation 4.0* [128c 4155q 0f 0s 0p], MapKit 4.0* [22c 5941q 0f 0s 0p], Foundation 3.7 [258c 6q 0f 0s 0p], Grand Central Dispatch 3.4 [1127c 3762q 29f 0s 0p], AppKit 3.3 [313c 1515q 0f 0s 0p], Core ML 3.2 [4958c 927q 0f 0s 0p], Core Image 3.1 [107c 1240q 6f 0s 0p], ARKit 3.1 [235c 3314q 0f 0s 0p], QuickTime 3.0* [3264c 862q 2f 0s 0p], HealthKit 3.0* [545c 1208q 0f 0s 0p], AVFoundation 2.9 [152c 6465q 0f 0s 0p], Core Graphics 2.7 [855c 4776q 5f 0s 0p], Security 2.7 [0c 0q 0f 0s 0p], CloudKit 2.7 [191c 2340q 0f 0s 0p], HomeKit 2.6 [3659c 214q 0f 0s 0p], Core Audio 2.4 [405c 2495q 0f 0s 0p], CarPlay 2.3 [0c 181q 0f 0s 0p], Core Foundation 2.3 [165c 717q 0f 0s 0p], Core Video 2.1 [30c 187q 0f 0s 0p], Bonjour 2.1 [3054c 719q 1f 0s 0p], OpenGL 1.4 [10675c 38497q 3f 0s 0p]^

## Memory leak (6)

Quick Look 1.9 [589c 360q 3f 0s 0p], Core Text 1.9 [61c 761q 0f 0s 0p], WeatherKit 1.9 [1215c 39q 0f 0s 0p], Audio Units 1.8 [625c 755q 0f 0s 0p], FSEvents 1.5 [136c 203q 0f 0s 0p], IOKit 1.4 [5448c 516q 0f 0s 0p]

## Race condition (0)



## Heisenbug (7)

Uniform Type Identifier 1.6 [513c 0q 0f 0s 0p], ColorSync 1.3 [101c 0q 0f 0s 0p], Carbon 1.1 [705c 0q 3f 0s 0p], Network 1.0* [0c 0q 0f 0s 0p], Inter-App Audio 0.7 [17c 0q 0f 0s 0p], Portable Distributed Objects 0.5 [39c 0q 0f 0s 0p], Apple Type Services for Unicode Imaging 0.3 [39c 0q 0f 0s 0p]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
