# Scope: Name a GUI widget
id: gui-widget · by: claude (draft: the owner may veto any line)

A named graphical user-interface control or element that a person sees and operates (or reads) on screen: a kind of widget such as button, checkbox, slider or tree view, as it appears in toolkits, design systems, desktop and mobile platforms, web UI libraries, games and papers. Synonyms and platform names for the same widget are aliases of one answer (combo box, drop-down list, choice, picker). Toolkit and framework names (Qt, GTK, Swing) are not widgets, and neither are the API calls, config symbols or one-off instances that use them.

## Sub-kinds
- buttons and toggles: button, radio button, checkbox, toggle switch, split button, toggle button, floating action button
- text input: text field, text area, password field, spinner, search box, rich text editor, masked input
- selection and lists: drop-down list, combo box, list box, picker, tag chooser, date picker, color picker
- range and value controls: slider, scroll bar, knob, stepper, range slider
- menus: menu bar, context menu, pie menu, popup menu, ribbon, hamburger menu
- containers and navigation: tab, tabbed pane, accordion, tree view, breadcrumb, sidebar, pagination, toolbar, status bar, split pane
- data display: table, data grid, progress bar, label, badge, tooltip, avatar, chart
- windows and transient messages: dialog, modal, toast, snackbar, popover, balloon tip, notification banner

## In
- Named widget kinds from any platform, current or historical: Windows, macOS, Android, iOS, the web, X11 toolkits, terminal UIs, game HUDs.
- Widgets from design systems and component libraries when they are a named kind (Material's chip, bottom sheet; Fluent's InfoBar).
- Synonyms and platform-specific names for the same widget, counted as aliases.
- Compound or composite widgets that have an established name (ribbon, file chooser, color picker).

## Out
- Toolkit, framework and library names (Qt, GTK, Tk, Swing, React, Bootstrap, Material UI).
- Widget-building and design tools (Figma, Glade, Qt Designer, GUI builders, layout managers).
- Classes, API calls, function names and CSS or config symbols (QPushButton, JButton, `<input>`, `getElementById`).
- One-off instances or app-specific features (Chrome's omnibox, Word's Format Painter button, the Start button).
- Whole windows, applications, window managers and desktop environments (GNOME, Finder, Explorer).
- Non-visual or input-device things: mouse, keyboard, touchscreen, gesture names (swipe, pinch).
- Interaction techniques and UI paradigms: drag and drop, WIMP, skeuomorphism, responsive layout.
- Generic words for any element (widget, control, component, element).

## Examples
- off-by-one: button, checkbox, menu, scroll bar, slider
- npe: radio button, drop-down list, text field, tab, dialog, progress bar
- leak: combo box, tree view, toolbar, tooltip, spinner, status bar
- race: ribbon, toast, pie menu, accordion, breadcrumb, snackbar
- heisenbug: split pane, balloon tip, knob, floating action button, masked input
