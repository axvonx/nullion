# Scope: Name an Apple framework
id: apple-framework · by: claude (draft: the owner may veto any line)

A public Apple developer framework or API technology, current or deprecated, that Apple documents for building software on its platforms (iOS, iPadOS, macOS, watchOS, tvOS, visionOS). It counts if it appears in Apple's current developer documentation technology index or in the Documentation Archive, including low-level and historic ones. Private frameworks, apps, programming languages and developer tools do not count.

## Sub-kinds
- UI frameworks: SwiftUI, UIKit, AppKit, WatchKit, TVUIKit, Carbon (historic)
- Umbrella and foundation frameworks: Cocoa, Foundation, Core Foundation, Core Data, CloudKit, SwiftData
- Graphics, games and media: Metal, Core Graphics, Core Animation, SpriteKit, SceneKit, RealityKit, ARKit, AVFoundation, Core Audio, QuickTime (historic), QuickDraw (historic)
- Machine learning and vision: Core ML, Create ML, Vision, Natural Language, Foundation Models, Accelerate
- System, concurrency and hardware: Grand Central Dispatch (libdispatch), IOKit, Core Bluetooth, Core Location, Core Motion, Network, Combine
- Networking and services: Bonjour (as a technology with a public API), StoreKit, MapKit, HealthKit, HomeKit, CallKit, WeatherKit
- Security and privacy: Security, CryptoKit, LocalAuthentication, AuthenticationServices

## In
- Any framework listed in Apple's current developer documentation technology index, including low-level ones (Core Foundation, IOKit, Accelerate, Core Bluetooth) and newer ones (Combine, Foundation Models, Create ML).
- Historic Apple frameworks and toolbox APIs from the Documentation Archive (Carbon, QuickTime, QuickDraw), accepted although the prompt does not say "historic".
- Cocoa, as the umbrella framework and brand name for Foundation, AppKit and Core Data.
- Named technologies with a public API, such as Bonjour and Grand Central Dispatch.
- Deprecated frameworks that were once public (OpenGL ES, iAd, Notification Center widgets' older kits).

## Out
- Programming languages, IDEs and build tools: Swift, Objective-C, Xcode, Swift Package Manager.
- Non-software "frameworks" such as policies, design guidelines or methodologies.
- OS and kernel names: Darwin, XNU, macOS, iOS.
- Apple's open-source projects that are not part of the SDK frameworks, such as MLX and swift-nio.
- Private frameworks (SpringBoardServices, MediaRemote) and apps (Safari, Pages).
- Individual classes, functions and API calls (UIView, NSURLSession, dispatch_async).
- Third-party frameworks that merely target Apple platforms (Alamofire, React Native).

## Examples
- off-by-one: SwiftUI, UIKit, Foundation, AppKit, Core Data
- npe: Metal, AVFoundation, Core Animation, MapKit, Cocoa
- leak: Core Foundation, Grand Central Dispatch, Core Location, Combine, StoreKit
- race: IOKit, Accelerate, Core Bluetooth, CryptoKit, Bonjour
- heisenbug: QuickDraw, Carbon, QuickTime, Foundation Models, Create ML
