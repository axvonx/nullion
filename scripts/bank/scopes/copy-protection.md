# Scope: Name a DRM or copy-protection scheme
id: copy-protection · by: claude (draft: the owner may veto any line)

A named technical scheme, system, or primitive that restricts copying, playing, or using software, media, or hardware to those holding a licence or authorisation. It covers any era and any medium: floppy disks, game discs, CDs, DVDs, Blu-ray, e-books, streaming, software licences, game launchers, and hardware dongles. Count the design or product by the name people use for it (CSS, FairPlay, Denuvo), not a single protected title, a single licence key, or an API call. Cracking tools and attacks do not count; only the protection does.

## Sub-kinds
- Optical disc and video encryption: CSS (DVD), AACS and BD+ (Blu-ray), CPPM and CPRM, Macrovision (analog), SecuROM, SafeDisc, StarForce, LaserLok
- Broadcast, cable and streaming DRM: Widevine, PlayReady, FairPlay Streaming, Marlin, HDCP, DTCP, Conditional Access systems such as VideoGuard, Irdeto and Nagravision
- Audio and music DRM: FairPlay (iTunes), Windows Media DRM, OpenMG, SCMS, Secure Digital Music Initiative (SDMI) schemes
- E-book and document DRM: Adobe Adept, Amazon KFX/Mobipocket DRM, Adobe Digital Editions, Microsoft Reader DRM, LCP (Readium)
- Software licensing and anti-piracy: Denuvo, VMProtect, Themida, Steam CEG, FlexNet (FlexLM), Sentinel, Microsoft Product Activation, Windows Genuine Advantage
- Hardware dongles and tokens: Sentinel HASP, Rockey, Hardlock, Wibu CodeMeter
- Floppy-era and legacy disk protection: Copy-lock schemes, Rob Northen Copylock, V-Max!, Vorpal, Spiradisc, weak-sector and "fat track" methods, code wheels (Lenslok)
- Console and platform lockout: Nintendo 10NES, Xbox security chain, PlayStation region lock and wobble groove, Apple Secure Enclave–bound activation
- Watermark and traceability systems: Verance Cinavia, Digimarc, Civolution

## In
- Named systems, standards and products whose purpose is to prevent unauthorised copying or use.
- Standards-body and proprietary designs alike, current or historical, including those that failed or were broken (CSS, SDMI).
- Hardware and firmware mechanisms built for copy or usage control (10NES, CodeMeter).
- Family or product names that people use as the scheme name (Denuvo Anti-Tamper, Widevine L1).
- Region-lock and activation schemes when they are described as copy-protection or DRM.
- Watermarking systems used to enforce or trace licensed copying.

## Out
- Generic cryptographic primitives (AES, RSA, SHA-256) unless packaged under a DRM name.
- General disk encryption and secure boot (BitLocker, FileVault, UEFI Secure Boot), which protect owner data rather than enforce a licence.
- Cracks, keygens, rippers, and circumvention tools (DeCSS, AnyDVD, Goldberg emulator).
- Individual licence keys, serial numbers, or one game's protection with no scheme name.
- Licences and legal terms (GPL, EULA, DMCA), which are policy rather than a technical scheme.
- Generic anti-cheat systems (BattlEye, EasyAntiCheat, Vanguard), which police play, not copying.
- Software-package signing and app-store code signing, unless it is itself the DRM.
- Generic terms for techniques (obfuscation, tamper-proofing, watermarking) with no named system.

## Examples
- off-by-one: CSS, FairPlay, Denuvo, Widevine, HDCP
- npe: AACS, SecuROM, SafeDisc, PlayReady, Macrovision
- leak: StarForce, Adobe Adept, FlexNet, Themida, VideoGuard
- race: CodeMeter, Cinavia, Nagravision, Lenslok, SCMS
- heisenbug: V-Max!, Spiradisc, LaserLok, OpenMG, Hardlock
