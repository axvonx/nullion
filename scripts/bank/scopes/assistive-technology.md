# Scope: Name an assistive or accessibility technology
id: assistive-technology · by: claude (draft: the owner may veto any line)

A named product, built-in OS feature or hardware aid that helps people with disabilities perceive, operate or communicate with a computer, current or historical, on any platform. Judges accept it by the name people use (JAWS, Sticky Keys), not by the API, standard or setting behind it.

## Sub-kinds
- Screen readers: software that speaks or brailles the screen, such as JAWS, NVDA, Orca, VoiceOver, TalkBack, Narrator and Window-Eyes.
- Magnification and display accommodations: zoom and high-contrast aids such as ZoomText, Windows Magnifier, macOS Zoom, Dolphin SuperNova and macOS Increase Contrast.
- Braille: refreshable braille displays and the software that drives them, such as BRLTTY and Braille Sense.
- Keyboard and pointer accommodations: Sticky Keys, Filter Keys, Slow Keys, Bounce Keys, Toggle Keys, Mouse Keys and Dwell Click.
- Switch access and scanning: Switch Control, Switch Access and AssistiveTouch, which let one or more switches drive the whole interface.
- Speech and voice control: Dragon NaturallySpeaking, Windows Speech Recognition, Voice Control and Voice Access.
- Alternative input for severe disability: eye-gaze control such as Tobii Dynavox and Windows Eye Control, plus sip-and-puff and head-tracking aids.

## In
- Any platform, current or historical: Windows, macOS, iOS, Android, ChromeOS, Linux desktops, DOS and classic Mac OS.
- OS built-in accessibility features and standalone third-party products, including their named modes and features.
- Hardware made as an assistive aid (braille displays, switch boxes, eye trackers), not general-purpose hardware.
- Reading, captioning and OCR aids made for people with disabilities, such as Kurzweil 1000 and Live Caption.

## Out
- General input devices: ordinary mice, keyboards, trackballs, touchscreens and game controllers. The Accepts line rules these out.
- Accessibility APIs and protocols: UI Automation, MSAA, AT-SPI, NSAccessibility, IAccessible2 and WAI-ARIA. Those are interfaces, not technologies.
- Standards and guidelines: WCAG, Section 508, the ADA and VPAT.
- Testing and auditing tools that check accessibility without assisting a user: axe, WAVE, Lighthouse and accessibility linters.
- Web and document markup: alt text, aria-label, tab order and tags.
- File formats: BRF, DAISY and EPUB 3 accessibility metadata.
- Individual shortcuts, settings and keys such as the VoiceOver rotor or a Sticky Keys toggle, unless the judge is asked for the named feature.

## Examples
- off-by-one: JAWS, Sticky Keys, VoiceOver, Narrator, ZoomText
- npe: Orca, Switch Control, BRLTTY, Dragon NaturallySpeaking, Windows Magnifier
- leak: TalkBack, Voice Access, Windows Eye Control, Mouse Keys, Filter Keys
- race: Live Caption, AssistiveTouch, Switch Access, Windows Speech Recognition, Tobii Dynavox
- heisenbug: Window-Eyes, Kurzweil 1000, Dolphin SuperNova, Dwell Click, Slow Keys
