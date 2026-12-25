# Scope: Name a file extension for programs, installers or system files (like .exe)
id: file-extension · by: claude (draft: the owner may veto any line)

A filename extension (suffix) that marks a file as a program, script, library, installer, disk image, or system or configuration file, on any operating system, current or historical. Extensions are accepted with or without the leading dot and case-insensitively (exe = .exe = .EXE). Image, audio, video, 3D-model, document and archive formats belong to sibling categories and are not accepted here.

## Sub-kinds
- executables: runnable programs and app bundles (.exe, .com, .app, .elf, .out, .bin, .jar, .apk)
- libraries and object code: shared, static and compiled units (.dll, .so, .dylib, .a, .lib, .o, .obj)
- drivers and system binaries: kernel and OS-level files (.sys, .drv, .ko, .kext, .efi)
- installers and packages: files that install software (.msi, .deb, .rpm, .pkg, .appx)
- scripts: interpreted or batch programs (.bat, .cmd, .sh, .ps1, .vbs, .py, .js)
- source code: human-written program files (.c, .h, .cpp, .java, .rs, .go)
- configuration and settings: system or application config, including config/data formats (.ini, .cfg, .conf, .json, .xml, .yaml, .toml, .plist, .reg)
- disk images: installable or bootable images (.iso, .img, .dmg, .vhd)
- shortcuts and links: system link files (.lnk)

## In
- Any extension in the sub-kinds above, typed with or without the dot, in any case.
- Compiled and system binaries beyond the best-known ones: .so, .o, .elf, .bin, .sys, .dylib, .app.
- Source and script files: .c, .h, .cpp, .java, .py, .js.
- Config/data files used as configuration: .json, .xml, .yaml, .cfg.
- .iso, as a disk image. The prompt's own example list admits disk images.
- Executable package formats (.jar, .apk) count as programs even though they are zip-based.

## Out
- Image formats: .png, .jpg, .gif, .svg. They are not programs or system files and belong to a sibling category.
- Audio and video formats: .mp3, .wav, .mp4, .mkv. Sibling categories.
- Document formats: .pdf, .docx, .odt, .md. Sibling category.
- Plain text: .txt. It is a document, not a program or config file, so it is dropped from the scope.
- Plain archives and compressed files: .zip, .tar, .gz, .7z, .rar. Sibling category. Only archive-based program or installer formats (.jar, .apk, .deb, .rpm) count.
- Web markup and styling: .html, .css. They are documents or presentation, not programs, scripts or config. (.js is In as a script.)
- 3D-model formats: .obj as a mesh file is not meant here (.obj as compiled object code is In), .stl, .fbx.
- Filenames and paths that are not extensions (autoexec.bat, /etc/passwd), and tools or formats named without a suffix (ELF, PE).
- Made-up or one-off extensions used by a single project.

## Examples
- off-by-one: .exe, .dll, .bat, .ini, .iso
- npe: .sh, .py, .js, .json, .msi
- leak: .so, .sys, .cfg, .yaml, .lnk, .dylib
- race: .elf, .o, .dmg, .plist, .efi
- heisenbug: .ko, .kext, .drv, .reg, .vhd
