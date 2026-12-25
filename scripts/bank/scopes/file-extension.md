# Scope: Name a file extension for programs, installers or system files (like .exe)
id: file-extension · by: claude (draft: the owner may veto any line)

A filename extension conventionally used on any operating system, current or historical, for programs (compiled or source), scripts, libraries, installers and packages, disk images, or system and configuration files. The answer is the extension itself, judged by its established use. Image, audio, video, 3D-model, document and archive formats do not count.

## Sub-kinds
- executables and compiled binaries: .exe, .com, .app, .elf, .bin, .out, .o, .obj, .class, .pyc, .wasm, .scr
- source code: .c, .h, .cpp, .java, .py, .js, .rs, .go, .asm
- scripts: .bat, .cmd, .sh, .ps1, .vbs, .pl, .rb
- libraries and loadable modules: .dll, .so, .dylib, .a, .lib, .ko, .ocx, .jar
- installers and packages: .msi, .msix, .deb, .rpm, .apk, .ipa, .pkg, .appimage
- disk images: .iso, .img, .dmg, .vhd, .vhdx, .vmdk, .qcow2
- system files: .sys, .drv, .inf, .reg, .lnk, .dat, .tmp, .log, .dmp, .swp
- configuration files: .ini, .cfg, .conf, .json, .xml, .yaml, .toml, .plist

## In
- Any listed kind of extension, typed with or without the leading dot, case-insensitive (exe = .exe = .EXE).
- Compiled and system binaries beyond the familiar Windows ones: .so, .o, .elf, .bin, .sys, .dylib, .app (a macOS bundle directory, but used as an extension).
- Source and script files: .c, .h, .cpp, .java, .py, .js.
- Configuration and structured data files used for configuration: .json, .xml, .yaml, .cfg.
- .iso and other disk images, which the Accepts line names.
- Packages that are zip or archive containers inside but serve as programs, libraries or installers: .jar, .apk, .ipa, .deb, .msix.
- Spelling variants that are real extensions, each in its own right: .yml and .yaml, .cpp and .cc.

## Out
- .png, .jpg, .gif, .svg: image formats.
- .mp3, .wav: audio formats. .mp4, .avi: video formats.
- .obj is In only as a compiled object file; its use as a 3D model does not disqualify it. .stl, .fbx: 3D models.
- .pdf, .docx, .txt, .md, .rtf, .csv: document, text or tabular formats. .txt is not admitted even though some system and config text is saved that way.
- .html, .css: web page and styling formats, treated as documents. .js is In as a script.
- .zip, .rar, .7z, .tar, .gz, .tar.gz, .cab: general archive formats, even when used to ship software.
- .ttf, .otf: font files, not among the named kinds.
- Whole filenames and dotfiles (autoexec.bat, .bashrc, .gitignore): name the extension, not the file.
- Language, format or filesystem names that are not extensions (Python, NTFS, ELF as a format name is read as .elf only when typed as an extension answer).
- Accepting image, audio, video, document or archive formats would widen the category; that is the owner's call.

## Examples
- off-by-one: .exe, .dll, .bat, .msi, .iso
- npe: .ini, .sys, .sh, .apk, .dmg, .py
- leak: .so, .deb, .rpm, .cfg, .lnk, .jar
- race: .dylib, .ko, .drv, .vmdk, .plist, .elf
- heisenbug: .ocx, .cpl, .qcow2, .efi, .mui, .kext
