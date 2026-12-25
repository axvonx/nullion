# Scope: Name a graphics setting in a PC game's video options menu (e.g. anti-aliasing, V-Sync)
id: game-graphics-setting · by: claude (draft: the owner may veto any line)

A graphics option that a PC game offers in its video, display or graphics settings menu, whether a generic control (shadow quality, frame cap) or a named technique, upscaler or vendor feature (FXAA, DLSS) that the menu lets a player switch or adjust. The answer is the setting or technique, not a value or preset it can be set to. Display resolutions, hardware specs and performance overlays do not count. Shading techniques shared with another category (ray tracing, ambient occlusion, parallax occlusion mapping) are tagged in both and accepted here.

## Sub-kinds
- quality controls: texture quality, shadow quality, model detail, draw distance, effects quality, foliage density
- anti-aliasing and filtering: anti-aliasing, FXAA, SMAA, TAA, MSAA, SSAA, anisotropic filtering
- lighting and shading techniques: ray tracing, path tracing, ambient occlusion, SSAO, HBAO+, global illumination, screen space reflections, subsurface scattering, tessellation, parallax occlusion mapping
- post-processing and camera effects: motion blur, bloom, depth of field, film grain, chromatic aberration, lens flare, vignette, sharpening
- upscaling and frame generation: render scale, dynamic resolution scaling, DLSS, FSR, XeSS, TSR, frame generation
- frame pacing and latency: V-Sync, adaptive sync, triple buffering, fps limit, NVIDIA Reflex, AMD Anti-Lag
- display and view options: fullscreen, windowed, borderless, brightness, gamma, contrast, HDR, field of view, refresh rate

## In
- Generic menu options: texture quality, shadows and shadow quality, fps limit or frame cap, render scale, field of view, brightness and gamma.
- Fullscreen, windowed and borderless, as display mode options in the menu.
- Named techniques and vendor features: anti-aliasing and its variants (FXAA, SMAA, TAA), ray tracing, DLSS, FSR, XeSS, frame generation, Reflex, ambient occlusion, motion blur, bloom.
- Aliases map to one entry: vsync, V-Sync and vertical sync; DLSS versions count as DLSS.
- Texture filtering counts as anisotropic filtering.
- Upscaling counts, as do render scale and resolution scale: they set how the image is rendered, not the display resolution.

## Out
- Resolution, screen resolution and values such as 1080p or 4K: the current Accepts line excludes display resolutions. Players will type this often; admitting it is the owner's call.
- Presets and values (low, medium, high, ultra, on, off, 4x): they are not settings. "Graphics preset" as a control is not a value and counts.
- Options found only in a GPU control panel or driver app, not in a game's menu.
- Config-file keys, console variables and launch options (r_shadows, -novid).
- Hardware specs: GPU, VRAM, CPU, a monitor's size or rated hertz.
- Performance overlays and readouts: fps counter, frame-time graph, benchmark.
- Audio, control, gameplay and interface options: volume, mouse sensitivity, difficulty, subtitles, HUD scale.
- Engine techniques never offered as a menu option (z-buffering, rasterization).

## Examples
- off-by-one: V-Sync, anti-aliasing, texture quality, shadow quality, fullscreen
- npe: motion blur, ray tracing, field of view, DLSS, brightness, fps limit
- leak: anisotropic filtering, ambient occlusion, bloom, FXAA, depth of field, FSR
- race: TAA, screen space reflections, chromatic aberration, frame generation, Reflex, XeSS
- heisenbug: HBAO+, SMAA, subsurface scattering, parallax occlusion mapping, variable rate shading
