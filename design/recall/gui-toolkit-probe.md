# Head-recall probe: gui-toolkit (Name a GUI toolkit)

Head (23 probe answers with >= 1000 monthly Wikipedia views; probe written by claude-sonnet-5-5): 87% playable, bar 80%. All depths: 45 of 70 real probe answers are playable (64%); 0 only in the Inbox; 25 new ones added to the Inbox; 2 probe answers judged not members (out of scope or not real).

## Misses by sub-kind
- OS-vendor UI frameworks: Carbon, Haiku Interface Kit, Be API, Mac Catalyst
- Rust, Go and other modern native toolkits: iced, druid, Xilem, Gio, Walk
- cross-platform app frameworks with their own rendering: .NET MAUI, Uno Platform, Compose Multiplatform
- cross-platform widget toolkits: libui
- embedded GUI toolkits that run on desktop: LVGL, Slint, emWin, TouchGFX, Qt for MCUs
- immediate-mode GUI libraries: egui, raygui
- language-bundled toolkits: VCL, FireMonkey, PySimpleGUI
- retro and historical toolkits: InterViews, Turbo Vision, Macintosh Toolbox, MacApp

## Inbox only (rejected in play until promoted)

## Judged
- libui (×1): **to the Inbox** as libui (race): Cross-platform C widget toolkit listed in the scope's sub-kinds.
- Carbon (×1): **to the Inbox** as Carbon (leak): Apple's classic Mac OS UI API, an OS-vendor framework.
- Haiku Interface Kit (×1): **to the Inbox** as Haiku Interface Kit (race): Haiku OS's native GUI API.
- Be API (×1): **to the Inbox** as Be API (heisenbug): BeOS's native application and interface API.
- Mac Catalyst (×1): not an answer: A technology for porting iPad UIKit apps to macOS rather than a toolkit itself; scope names it only as a mobile-toolkit exception.
- VCL (×1): **to the Inbox** as VCL (leak): Delphi's Visual Component Library, a language-bundled toolkit.
- FireMonkey (×1): **to the Inbox** as FireMonkey (race): Embarcadero's cross-platform GUI framework (FMX) for Delphi.
- PySimpleGUI (×1): not an answer: A wrapper over Tkinter, Qt and others rather than a toolkit with its own widgets, so unsure.
- .NET MAUI (×1): **to the Inbox** as .NET MAUI (leak): Microsoft's cross-platform app UI framework, listed in the scope.
- Uno Platform (×1): **to the Inbox** as Uno Platform (race): Cross-platform .NET UI framework listed in the scope.
- Compose Multiplatform (×1): **to the Inbox** as Compose Multiplatform (race): JetBrains' desktop-capable UI framework, explicitly in scope.
- egui (×1): **to the Inbox** as egui (race): Rust immediate-mode GUI library.
- raygui (×1): **to the Inbox** as raygui (heisenbug): Immediate-mode GUI library for raylib.
- InterViews (×1): **to the Inbox** as InterViews (heisenbug): Historical C++ GUI toolkit from Stanford.
- Turbo Vision (×1): **to the Inbox** as Turbo Vision (heisenbug): Borland's historical text-mode application framework, listed under retro toolkits in the scope.
- Macintosh Toolbox (×1): **to the Inbox** as Macintosh Toolbox (heisenbug): Classic Mac OS UI API, listed under retro toolkits.
- MacApp (×1): **to the Inbox** as MacApp (heisenbug): Apple's classic Mac application framework.
- LVGL (×1): **to the Inbox** as LVGL (race): Embedded GUI library with a desktop simulator.
- Slint (×1): **to the Inbox** as Slint (heisenbug): Declarative GUI toolkit for desktop and embedded.
- emWin (×1): **to the Inbox** as emWin (heisenbug): SEGGER's embedded GUI library, listed in the scope.
- TouchGFX (×1): **to the Inbox** as TouchGFX (heisenbug): STMicroelectronics' embedded GUI framework, listed in the scope.
- Qt for MCUs (×1): **to the Inbox** as Qt for MCUs (heisenbug): Qt's microcontroller GUI toolkit, listed in the scope.
- iced (×1): **to the Inbox** as iced (race): Rust cross-platform GUI library.
- druid (×1): **to the Inbox** as druid (heisenbug): Rust native GUI toolkit.
- Xilem (×1): **to the Inbox** as Xilem (heisenbug): Rust GUI toolkit, successor to druid.
- Gio (×1): **to the Inbox** as Gio (heisenbug): Gio (gioui.org) is a real immediate-mode GUI toolkit for Go, listed under modern native toolkits.
- Walk (×1): **to the Inbox** as Walk (heisenbug): Walk (lxn/walk) is a Windows Application Library Kit, a Go GUI toolkit wrapping Win32, listed under modern native toolkits.

## Covered
- Qt
- GTK
- wxWidgets
- PyQt
- FLTK
- PySide
- wxPython
- JUCE
- FOX Toolkit
- IUP
- Win32
- Cocoa
- WPF
- WinForms
- SwiftUI
- MFC
- WinUI
- AppKit
- Swing
- Tkinter
- AWT
- JavaFX
- SWT
- LCL
- Gtk#
- Qt Jambi
- Flutter
- Avalonia
- Kivy
- Qt Quick
- Dear ImGui
- Nuklear
- Motif
- Tk
- Athena Widgets
- Intuition
- MUI
- ReAction
- GEM
- XView
- OpenLook
- OpenStep
- OWL
- GEOS
- Fyne
