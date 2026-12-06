# Scope: Name a GUI toolkit
id: gui-toolkit · by: claude (draft: the owner may veto any line)

A native or desktop GUI toolkit or framework: a library that supplies windows, widgets, event handling and drawing for desktop applications. It covers cross-platform toolkits (Qt, GTK, Flutter), OS-vendor UI frameworks (Win32, Cocoa, WPF), language-bundled toolkits (Swing, Tkinter) and retro or historical ones (Motif, Intuition). Language bindings count as their parent toolkit. Web front-end libraries, individual widgets, desktop environments and terminal UI libraries are not included.

## Sub-kinds
- cross-platform widget toolkits: Qt, GTK, wxWidgets, FLTK, FOX, Fox Toolkit, IUP, libui, Nuklear
- OS-vendor UI frameworks: Win32, MFC, WPF, WinForms, WinUI, Cocoa/AppKit, Carbon, Haiku's Interface Kit, BeOS's Be API
- language-bundled toolkits: Swing, AWT, Tkinter, JavaFX, SWT, Windows Forms, Delphi's VCL, Lazarus LCL, Gtk# (Mono), Qt Jambi
- cross-platform app frameworks with their own rendering: Flutter, Avalonia, Uno Platform, .NET MAUI, Kivy, Compose Multiplatform
- immediate-mode GUI libraries: Dear ImGui, Nuklear, egui, raygui
- retro and historical toolkits: Motif, Xt/Athena Widgets, OpenLook (XView, OLIT), Intuition/MUI/ReAction (Amiga), GEM, Tk, InterViews, NeXTSTEP AppKit, OpenStep, Turbo Vision, Macintosh Toolbox, MacApp, OWL, GEOS
- embedded GUI toolkits that run on desktop: LVGL (has a desktop simulator), emWin, TouchGFX, Slint, Qt for MCUs
- Rust, Go and other modern native toolkits: iced, druid, Xilem, Fyne, Gio, Walk, Slint

## In
- Native and cross-platform desktop widget toolkits, current or retro: Qt, GTK, Motif, Intuition.
- Language-bundled toolkits: Swing, Tkinter, AWT.
- OS-vendor UI frameworks: Win32, WPF, Cocoa, MFC. Win32 counts as a toolkit when named for its windowing and controls.
- Cross-platform app toolkits with their own rendering: Flutter, Avalonia, JavaFX, Kivy.
- Language bindings count as their parent toolkit: PyQt, PySide, wxPython, PyGObject/PyGTK, Qt for Python.
- Real toolkits that are not on any list here also count if they supply windows and widgets for applications and run on a desktop: Kivy, LVGL, Slint, Fyne.
- Toolkit by its project name or common name (Qt, GTK, "GTK+", "Gtk", Cocoa).

## Out
- Web front-end libraries and CSS frameworks: React, Vue, Angular, Bootstrap, Tailwind.
- Electron, NW.js and Tauri: web-runtime shells that render HTML in a browser engine. This is a recommendation for the owner to rule on.
- Terminal UI libraries: ncurses, Textual, Urwid, Turbo Vision's text mode, blessed. Recommended out, to be covered by a separate category.
- Mobile-only toolkits: UIKit, Jetpack Compose (Android), SwiftUI on iOS only. They count if they run on desktop (Compose Multiplatform, SwiftUI on macOS, Mac Catalyst).
- Desktop environments and window managers: KDE, GNOME, Xfce, i3, Mutter. KDE is a desktop environment built on Qt, so the answer is Qt. Likewise GNOME and GTK.
- Game engines and their UI systems: Unity, Unreal, Godot, Cocos2d.
- Individual widgets and controls: Button, ListView, QTableView, JTable.
- Graphics and drawing APIs without widgets: OpenGL, Vulkan, Cairo, Skia, SDL.
- GUI builders and designers: Qt Designer, Glade, Interface Builder, Scene Builder.
- Windowing systems and display servers: X11, Wayland, Quartz Compositor.
- Individual applications built with a toolkit.

## Examples
- off-by-one: Qt, GTK, Tkinter, Swing, wxWidgets
- npe: Win32, Cocoa, WPF, JavaFX, Flutter, Motif
- leak: FLTK, WinForms, MFC, Avalonia, Dear ImGui, PyQt
- race: Kivy, LVGL, Intuition, SWT, Fyne, Athena Widgets
- heisenbug: Turbo Vision, XView, MUI, GEM, Slint, Xilem
