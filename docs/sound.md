# Sound and favicon

Moved verbatim from CLAUDE.md on 2026-11-29 (it loads every session; feature reference lives here).

## Sound & favicon

- **Procedural Web Audio (`src/audio/sound.ts`; each layer's timbre, drones and sound recipes are its `sound` profile in `src/layers/<layer-id>.ts`):** on by default (`prefs.sound = 'full'`, `prefs.volume = 3` / 75%), configured in the Settings modal (`src/ui/prefs-menu.ts`: Sound `MUTE / SFX / FULL`, 4-bar Volume `25–100%`, Typo correction `ASK / AUTO`, Motion `CALM / SYS / FULL`). Uses custom 25%/12.5% pulse waves, 2-op FM synthesis, `WaveShaperNode` bitcrushing, procedural stereo `ConvolverNode` reverb (wet mix adapts per layer, bone-dry in Ring −2/−3), `StereoPannerNode` + synchronized volume swells (Race condition, Memory leak, Heisenbug), a subtle crossfading hardware ambience bed that ducks under active SFX and layers periodic chiptune artifacts, event-driven micro-foley, tactile UI key/switch clicks (`uiClick`, `uiSwitch`), quiet title-screen glitch micro-foley, synced dive/morph/tier/boundary SFX, plus optional `/sounds/<id>.wav` overrides and an `exportWav()` helper.
- **Background silence (owner, 2026-11-28; fixed, not a setting):** while the tab is hidden or the window unfocused, the AudioContext is suspended and nothing plays (`SoundEngine.setBackground`, wired in `main.ts` to `visibilitychange`, `blur` and `focus`); everything resumes when the page is back.
- **`sounds/` directory:** kept locally and gitignored (`/sounds/` in `.gitignore`) for now while SFX are generated procedurally in JS; if custom recorded audio assets are added later, remove `/sounds/` from `.gitignore` to track them.
- **Animated favicon (`src/ui/favicon.ts`, `index.html`):** transparent hollow pixel-art `0` with 1px dark outline and periodic non-strobing glitch frames (static under reduced motion).
