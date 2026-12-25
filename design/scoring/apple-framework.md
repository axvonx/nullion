# Scoring: apple-framework (Name an Apple framework)

148 answers (Bit Flip and Works on my machine left out); 13 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 5 (3%) | 5 | 0 |
| npe | 42 (28%) | 29 | 0 |
| leak | 55 (37%) | 46 | 0 |
| race | 9 (6%) | 45 | 0 |
| heisenbug | 37 (25%) | 23 | 0 |

Same tier as today: 84/148 (57%).

## Off-by-one (5)

WebKit 5.0* [18901c 7479q 0f 0s 0p], Metal 5.0* [3899c 0q 2f 0s 0p], Cocoa 5.0* [1662c 34525q 1f 0s 0p], SwiftUI 4.7 [846c 38567q 0f 0s 0p], UIKit 4.6 [563c 12123q 0f 0s 0p]

## Null pointer exception (42)

Core Data 4.2 [177c 29182q 0f 0s 0p], Core Location 4.0* [1105c 3107q 0f 0s 0p], Core Animation 4.0* [128c 4155q 0f 0s 0p], MapKit 4.0* [22c 5941q 0f 0s 0p], Address Book 4.0* [0c 1039q 0f 0s 0p], Foundation 3.7 [258c 6q 0f 0s 0p], Grand Central Dispatch 3.4 [1127c 3762q 29f 0s 0p], AppKit 3.3 [313c 1515q 0f 0s 0p], Core ML 3.2 [4958c 927q 0f 0s 0p], Core Image 3.1 [107c 1240q 6f 0s 0p], ARKit 3.1 [235c 3314q 0f 0s 0p], QuickTime 3.0* [3264c 862q 2f 0s 0p], HealthKit 3.0* [545c 1208q 0f 0s 0p], AVFoundation 2.9 [152c 6465q 0f 0s 0p], PhotoKit 2.9 [874c 258q 0f 0s 0p], Core Graphics 2.7 [855c 4776q 5f 0s 0p], Security 2.7 [0c 0q 0f 0s 0p], Combine 2.7 [0c 0q 0f 0s 0p], CloudKit 2.7 [191c 2340q 0f 0s 0p], SwiftData 2.7 [0c 416q 0f 0s 0p], StoreKit 2.6 [0c 1292q 0f 0s 0p], SpriteKit 2.6 [0c 13219q 0f 0s 0p], UserNotifications 2.6 [0c 184q 0f 0s 0p], HomeKit 2.6 [3659c 214q 0f 0s 0p], Core Bluetooth 2.4 [0c 2506q 0f 0s 0p], Vision 2.4 [0c 0q 1f 0s 0p], Core Audio 2.4 [405c 2495q 0f 0s 0p], Contacts 2.3 [323c 4323q 4f 0s 0p], CarPlay 2.3 [5834c 181q 0f 0s 0p], SceneKit 2.3 [0c 4115q 0f 0s 0p], Core Foundation 2.3 [165c 717q 0f 0s 0p], Core Media 2.2 [0c 87q 0f 0s 0p], GameKit 2.2 [1488c 871q 1f 0s 0p], AVKit 2.2 [0c 359q 0f 0s 0p], Core Video 2.1 [30c 187q 0f 0s 0p], Bonjour 2.1 [3054c 719q 1f 0s 0p], AuthenticationServices 2.1 [0c 0q 0f 0s 0p], SafariServices 2.1 [0c 12q 0f 0s 0p], WatchKit 2.0 [49c 3234q 0f 0s 0p], Core Motion 2.0 [0c 720q 0f 0s 0p], Foundation Models 2.0* [0c 0q 0f 0s 0p], OpenGL 1.4 [10675c 38497q 3f 0s 0p]^

## Memory leak (55)

Natural Language 1.9 [0c 20508q 0f 0s 0p], Accounts 1.9 [0c 1552q 0f 0s 0p], RealityKit 1.9 [0c 899q 0f 0s 0p], Create ML 1.9 [0c 118q 0f 0s 0p], Quick Look 1.9 [589c 360q 3f 0s 0p], OpenGL ES 1.9 [0c 14050q 0f 0s 0p], MetalKit 1.9 [0c 427q 0f 0s 0p], WidgetKit 1.9 [0c 575q 0f 0s 0p], Core Text 1.9 [61c 761q 0f 0s 0p], MessageUI 1.9 [0c 121q 0f 0s 0p], WeatherKit 1.9 [1215c 39q 0f 0s 0p], Audio Units 1.8 [625c 755q 0f 0s 0p], AudioToolbox 1.8 [0c 370q 0f 0s 0p], EventKit 1.8 [0c 572q 0f 0s 0p], CoreWLAN 1.8 [0c 30q 0f 0s 0p], LocalAuthentication 1.8 [0c 88q 0f 0s 0p], SystemConfiguration 1.7 [0c 90q 0f 0s 0p], VisionKit 1.7 [0c 63q 0f 0s 0p], Game Controller 1.7 [0c 237q 0f 0s 0p], PencilKit 1.7 [0c 148q 0f 0s 0p], Image I/O 1.7 [0c 1097q 0f 0s 0p], Assets Library 1.7 [0c 76q 0f 0s 0p], VideoToolbox 1.7 [0c 122q 0f 0s 0p], Swift Charts 1.7 [0c 59q 0f 0s 0p], PDFKit 1.6 [0c 1102q 2f 0s 0p], CallKit 1.6 [0c 649q 0f 0s 0p], PassKit 1.6 [0c 239q 0f 0s 0p], WatchConnectivity 1.6 [0c 252q 0f 0s 0p], FSEvents 1.5 [136c 203q 0f 0s 0p], Core Spotlight 1.5 [0c 127q 0f 0s 0p], CoreTelephony 1.4 [0c 267q 0f 0s 0p], ReplayKit 1.4 [0c 226q 0f 0s 0p], IOKit 1.4 [5448c 516q 0f 0s 0p], GameplayKit 1.4 [0c 189q 0f 0s 0p], Multipeer Connectivity 1.4 [0c 499q 0f 0s 0p], OpenCL 1.4 [3503c 5788q 0f 0s 0p], ActivityKit 1.3 [0c 36q 0f 0s 0p], Core NFC 1.3 [0c 133q 0f 0s 0p], App Intents 1.3 [0c 87q 0f 0s 0p], Core MIDI 1.3 [0c 239q 0f 0s 0p], DriverKit 1.2 [0c 118q 1f 0s 0p], Model I/O 1.1 [0c 52q 4f 0s 0p], GLKit 1.1 [0c 436q 0f 0s 0p], Hypervisor 1.1 [0c 583q 0f 0s 0p], Quartz Composer 1.1 [392c 136q 0f 0s 0p], External Accessory 1.0 [0c 244q 0f 0s 0p], Metal Performance Shaders 1.0 [0c 83q 0f 0s 0p], Apple Events 1.0 [0c 83q 0f 0s 0p], Virtualization 0.9 [4653c 9894q 0f 0s 0p], App Store Connect API 0.9 [0c 31q 0f 0s 0p], Disk Arbitration 0.8 [0c 52q 0f 0s 0p], Newsstand Kit 0.8 [0c 171q 0f 0s 0p], QTKit 0.7 [0c 185q 0f 0s 0p], TVML 0.7 [0c 176q 0f 0s 0p], Resource Manager 0.7 [0c 270q 0f 0s 0p]

## Race condition (9)

ServiceManagement 1.5 [0c 20q 0f 0s 0p], ScreenCaptureKit 1.4 [0c 13q 0f 0s 0p], Calendar Store 1.1 [0c 11q 0f 0s 0p], TipKit 1.1 [0c 12q 0f 0s 0p], QuickDraw 1.0 [0c 26q 0f 0s 0p], RoomPlan 1.0 [0c 20q 0f 0s 0p], MapKit JS 0.8 [0c 20q 0f 0s 0p], Sync Services 0.8 [0c 29q 0f 0s 0p], CloudKit JS 0.6 [0c 15q 0f 0s 0p]

## Heisenbug (37)

XPC 1.9 [0c 0q 0f 0s 0p], CryptoKit 1.8 [0c 9q 1f 0s 0p], Accelerate 1.7 [0c 0q 2f 0s 0p], Translation 1.6 [0c 0q 0f 0s 0p], Uniform Type Identifier 1.6 [513c 0q 0f 0s 0p], ShazamKit 1.4 [0c 4q 0f 0s 0p], Core Haptics 1.4 [0c 0q 0f 0s 0p], SensorKit 1.4 [0c 0q 0f 0s 0p], ColorSync 1.3 [101c 0q 0f 0s 0p], Nearby Interaction 1.2 [0c 0q 0f 0s 0p], SystemExtensions 1.2 [0c 0q 0f 0s 0p], Apple Music API 1.1 [0c 0q 0f 0s 0p], Carbon 1.1 [705c 0q 3f 0s 0p], Observation 1.0* [0c 0q 0f 0s 0p], Social 1.0* [0c 0q 0f 0s 0p], Network 1.0* [0c 0q 0f 0s 0p], GroupActivities 0.9 [0c 0q 0f 0s 0p], ClassKit 0.9 [0c 0q 0f 0s 0p], Apple Pay on the Web 0.8 [0c 0q 0f 0s 0p], App Store Server API 0.8 [0c 0q 0f 0s 0p], Macintosh Toolbox 0.7 [0c 0q 0f 0s 0p], FamilyControls 0.7 [0c 0q 0f 0s 0p], TVUIKit 0.7 [0c 2q 0f 0s 0p], Endpoint Security 0.7 [0c 2q 0f 0s 0p], Inter-App Audio 0.7 [17c 0q 0f 0s 0p], Navigation Services 0.6 [0c 0q 0f 0s 0p], Game Sprockets 0.6 [0c 0q 0f 0s 0p], AccessorySetupKit 0.6 [0c 0q 0f 0s 0p], Sound Manager 0.5 [0c 0q 0f 0s 0p], Portable Distributed Objects 0.5 [39c 0q 0f 0s 0p], Open Transport 0.5 [0c 0q 0f 0s 0p], Speech Manager 0.5 [0c 0q 0f 0s 0p], QuickDraw 3D 0.5 [0c 0q 0f 0s 0p], QuickDraw GX 0.4 [0c 0q 0f 0s 0p], TVMLKit JS 0.4 [0c 0q 0f 0s 0p], MacTCP 0.4 [0c 0q 0f 0s 0p], Apple Type Services for Unicode Imaging 0.3 [39c 0q 0f 0s 0p]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
