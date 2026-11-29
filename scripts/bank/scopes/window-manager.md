# Scope: Name a window manager
id: window-manager · by: claude (draft: the owner may veto any line)

A program that places, stacks, tiles, decorates, focuses or moves top-level application windows on a graphical system. That covers X11 and Wayland window managers, the managers that desktop environments ship, third-party tiling tools on macOS, and historical Unix managers. A window manager counts by its own name, not by the desktop it sits inside.

## Sub-kinds
- X11 tiling: i3, dwm, xmonad, bspwm, awesome, wmii, ion3 (automatic tiling of windows into frames)
- X11 stacking and floating: twm, ctwm, tvtwm, fvwm, Openbox, Fluxbox, Blackbox, Sawfish (overlapping windows with titlebars)
- Historical Unix: uwm, olwm (OpenLook), mwm (Motif), 4Dwm (SGI IRIX), 9wm, evilwm
- Wayland compositors that manage windows: Sway, Hyprland, river, labwc, KWin under Wayland
- Desktop-environment managers: Mutter (GNOME), KWin (Plasma), Xfwm4 (Xfce), Metacity
- Compositing managers: Compiz, Enlightenment (E16, E17), Mutter's compositing mode
- macOS tiling tools: yabai, Amethyst, Rectangle (they manage windows on top of the system's own)

## In
- Any named window manager, current or historical, on X11, Wayland, or a Unix-like system.
- A window manager counts as itself when a desktop environment bundles it (Mutter, KWin, Xfwm4).
- Third-party window managers on macOS and Windows, such as yabai and AutoHotkey-based tilers, when a project calls itself a window manager.

## Out
- Desktop environments as a whole: GNOME, KDE Plasma, Xfce, Cinnamon, LXQt. Their window manager counts; the desktop does not.
- Display servers and protocols: X11, Xorg, XWayland, Wayland, Xlib. The window manager runs on them.
- System compositors: macOS's WindowServer and Quartz Compositor, Windows' Desktop Window Manager. They are not named as window managers in their own docs.
- Pure compositors that draw but don't manage windows: picom, compton, xcompmgr.
- Tiling layouts and algorithms: master-stack, spiral, Fibonacci, monocle, gaps.
- Panels, bars and launchers that sit beside a window manager: polybar, Waybar, lemonbar, Rofi, dmenu.
- Terminal multiplexers that split panes rather than windows: tmux, screen, Zellij.
- Client commands and IPC tools: i3-msg, swaymsg, wmctrl, xdotool.
- Config files and per-user names: ~/.xmonad, i3 config, sway config.
- Protocols and features: EWMH, ICCCM, focus-follows-mouse, virtual desktops.
- Tab managers in browsers and IDEs, and split views in apps.
- The phrase "window manager" with no program named.

## Examples
- off-by-one: i3, Openbox, sway, KWin, awesome
- npe: dwm, xmonad, bspwm, Hyprland, Mutter
- leak: wmii, ratpoison, Compiz, Enlightenment, Fluxbox
- race: 9wm, Sawfish, ion3, evilwm, mwm
- heisenbug: uwm, olwm, ctwm, 4Dwm, tvtwm
