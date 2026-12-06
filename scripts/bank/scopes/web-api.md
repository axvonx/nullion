# Scope: Name a Web API
id: web-api · by: claude (draft: the owner may veto any line)

A browser Web API or interface as MDN lists it: a standardized capability that web pages reach from script, such as fetching, storage, messaging, graphics, media, devices or workers. Answers are named at the API level (Fetch API, Web Storage, WebSocket), with the API's own interfaces accepted as aliases (localStorage, Window, Request). JavaScript language built-ins and third-party web services are not Web APIs.

## Sub-kinds
- networking and messaging: Fetch API, XMLHttpRequest, WebSocket, WebTransport, Server-Sent Events (EventSource), Beacon API, Broadcast Channel API, Channel Messaging API
- storage and caching: Web Storage (localStorage, sessionStorage), IndexedDB, Cache API, Cookie Store API, File System API, Storage API
- workers and background: Web Workers, Service Worker API, Shared Workers, Background Fetch API, Background Sync API, Push API
- DOM and document: DOM, Selection API, Range, MutationObserver, Intersection Observer API, Resize Observer API, Clipboard API, Drag and Drop API, History API
- graphics, audio and media: Canvas API, WebGL, WebGPU, Web Audio API, WebRTC, Media Capture and Streams, MediaRecorder, Web Animations API, Web Speech API
- device and hardware access: Geolocation API, Web Bluetooth, Web USB, Web Serial, WebHID, WebXR, Gamepad API, Battery Status API, Vibration API, Web NFC
- security, identity and payments: Web Crypto API, Web Authentication API, Credential Management API, Payment Request API, Permissions API
- platform and performance: Notifications API, Performance API, Web Locks API, Page Visibility API, Fullscreen API, Web Share API, Screen Wake Lock API

## In
- Any API MDN documents under its Web APIs reference, including experimental, deprecated and non-standard ones (XMLHttpRequest, Battery Status API).
- An API by its MDN name or the interface people say for it (Fetch, localStorage, Service Worker).
- A main interface of an API as an alias of that API (IDBDatabase for IndexedDB, RTCPeerConnection for WebRTC).
- Browser-exposed APIs that run in workers or windows alike (Web Crypto, Cache API).

## Out
- JavaScript language built-ins: Promise, Array, Map, JSON, Intl, Proxy, WebAssembly's JS API as part of ECMAScript.
- Third-party web services and REST APIs (Google Maps API, Stripe API, GitHub API, Twitter API).
- Individual methods, properties, events or attributes (fetch(), getElementById, onclick, navigator.geolocation.getCurrentPosition).
- Config symbols, HTTP headers, permission-policy directives and CSS properties.
- Server-side or runtime-specific APIs: Node.js fs, Deno APIs, Express, and OS or native APIs (Win32, POSIX).
- Libraries and frameworks built on Web APIs (jQuery, React, Axios, Dexie).
- Tools that make, run, analyse or edit Web APIs: polyfills, transpilers, bundlers, API testing clients, linters.
- Protocols and file formats with no script-facing API (HTTP, TLS, JSON, HTML).

## Examples
- off-by-one: Fetch API, localStorage, DOM, Canvas API, WebSocket
- npe: Geolocation API, Service Worker API, IndexedDB, History API, Web Workers
- leak: Web Audio API, WebRTC, Intersection Observer API, Clipboard API, Notifications API
- race: Web Locks API, Broadcast Channel API, Background Sync API, Web Share API, Payment Request API
- heisenbug: Web Serial API, Screen Wake Lock API, Web NFC, Compute Pressure API, Battery Status API
