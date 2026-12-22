# Sound derivation: real recordings and chip copies of them

How the SFX lab (round 11, 2026-12-18) sources real recordings and derives chip-style copies from them. The owner, in
order: synth bells "do not at all sound like a 'bell'", so add real recordings marked as real; then some recordings
"feel too realistic to be played alongside the pixel artwork", so "take the waveform of a real sound and approximate it
with the digital/chiptune", in several variants. Read this before adding a recording or a derived sound. The sound
language it must obey (C major, the layers' rooms) is `docs/sound.md`.

**Round 11 is retired as a page to pick from** (owner, 2026-12-21): its places were the old 2D ones. Its rules, directions,
references and credits are in `art/sound/lab-round-11.md`; what each layer should sound like is in
`docs/sound-direction.md`. The method below still applies.

Where the code lives: the lab is `.lavish/sfx-lab/r11/` (gitignored, draft). Its derivation module is snapshotted in
`art/sound/chip.ts`; re-copy it when the lab's `chip.ts` changes. The lab's render and check tools are snapshotted in
`art/sound/tools/` (`render11.mjs`, `check11.mjs`, `analyze.py`), and one sourcing agent's working scripts in
`art/sound/tools/sourcing/` (Freesound search `fs.py` and download `dl.py`, cut-and-normalise `prep.sh`, candidate
spectrograms `cand.sh`/`see.sh`, loudness against the direction median `loud.py` with `idx.mjs`). They keep that run's
scratch paths: read them as the procedure, adjust paths before running. Nothing here ships yet: shipping a pick needs an
engine change (below).

## 1. Sourcing a recording

- **Source:** Freesound (`https://freesound.org/apiv2/search/text/`, key from `$FREESOUND_API_KEY`, sent only as the
  header `Authorization: Token …`, never printed or written). The audition copy is `previews['preview-hq-mp3']`
  (public CDN); shipping a pick needs the original download (a Freesound login).
- **Licences:** CC0, CC BY 4.0, CC BY 3.0 only (a pick may ship). Never NC, Sampling+, or YouTube audio (YouTube is
  reference-only). Every option carries `real: { url, license, by }`; the page lists credits per layer.
- **What to pick:** one event, clean onset, little room reverb, no background noise or second event; no music,
  voices or mixes. Clean single events also derive best (section 3). Look at the spectrogram
  (`ffmpeg -lavfi showspectrumpic`) and duration before accepting one.
- **Prep (ffmpeg):** cut to the event (≤ 3 s, most < 1.5 s), mono, 20 ms fade-out, peak −1 dBFS. Pitched: measure the
  loudest partial and set `rate` so it lands on a C major note (`notes` holds that Hz). Unpitched: `notes: []`.
- **Level:** within 6 dB of the direction's prop median (A-weighted, loudest 100 ms).
- **Rules:** at most 2 recordings per prop or cast slot (beside up to 3 synth options); no recording shared across
  layers.

## 2. Versions of every recording

Each recording is offered as a group: the clean file, then versions made from it. The page builds every derived
version at load from the clean file; a layer module writes only the clean option and its `digital` copy.

| Tag | What it is |
|---|---|
| REAL | the recording as prepped |
| REAL · DIGITAL | sample-and-hold to `hz`, quantised to `bits` (per layer, e.g. 11 kHz / 8-bit) |
| REAL · CRUSHED | the same, harder: 5.5 kHz, 4-bit |
| REAL · NES DPCM | the waveform itself on the NES sample channel (section 3.4) |
| CHIP · NES | resynthesised on two pulses, a triangle and noise (3.1) |
| CHIP · ARP | resynthesised as a one-voice arpeggio (3.2) |
| CHIP · GAME BOY | single cycles of the recording looped on a 4-bit wave channel (3.3) |

REAL tags are red/purple/brown, CHIP tags green with a dashed border, so a recording and a sound only made from one
are never confused (owner: "markings that clearly differentiate it as real").

## 3. The chip copies (`chip.ts`)

Research behind them (2026-12-18, from search summaries of nesdev.org's DMC/APU pages, gbdev's sound hardware page and
chiptune production guides): the NES plays real samples only as 1-bit delta (DPCM) at 16 preset rates; the Game
Boy's wave channel loops 32 four-bit samples with four volumes; chip music fakes chords by stepping one voice through
the notes every frame (60 Hz); noise channels carry drums, wind and explosions; values change once per frame, so
slides are stepped, not smooth.

### Analysis (shared by NES, ARP and GAME BOY)

Every 1/120 s, a 2048-point Hann spectrum around the frame:

1. **Loudness** from the samples the frame holds (not the window), so a click stays one frame long.
2. **Noise floor:** each bin's 20th-percentile power over the whole recording, capped at a tenth of its
   95th percentile, subtracted once. Without it, background hiss became the loudest thing in the copy; without the
   cap, a sound that is itself steady (an air hiss) was subtracted from itself.
3. **Partials:** the three strongest spectral peaks (parabolic interpolation, ±2 bins of power each), each holding at
   least 4 % of the frame, below 8 kHz, snapped to C major (the game's key), distinct after snapping.
   Snapped where they will sound: an option that retunes its recording with `rate` gets a copy snapped at f × rate
   (copies are built per rate). Snapping first and retuning after put the chip bells 30 cents off key.
4. **Noise share:** what the partials don't hold, scaled by the frame's spectral flatness on a log scale measured on
   these recordings: bird chirp 0.001, bell 0.005, clock tick 0.01, hatch slam 0.05, mapped none to all over
   10⁻³…10^−1.3. Without it a chirp, whose pitch moves faster than the window, smeared into hiss.
5. **Noise colour:** the NES noise period whose clock is nearest 4 × the spectral centroid.

### 3.1 NES

Lowest partial on the triangle (32 steps), the other two on pulses (25 % and 50 % duty), the rest on a 15-bit LFSR
noise channel. Every value held for the frame; volumes in 16 linear steps; hysteresis (a silent channel needs step 2
to come back on) so a fading tail steps down once instead of flickering. Output through the NES's filters (high-pass
90 Hz, low-pass 14 kHz). Long quiet tails end early: 16 linear steps span about 24 dB, as on the real chip.

### 3.2 ARP

One 12.5 % pulse steps through the frame's partials (strongest first), changing note every 60 Hz tick, at their
combined level; noise as NES.

### 3.3 GAME BOY

Every 1/64 s (the Game Boy's frame sequencer), one period of the strongest partial is cut from the recording itself
at a rising zero crossing, resampled to 32 points, quantised to 4 bits and looped at that pitch: the copy keeps the
recording's own timbre in a chip's grain. Volumes are the wave channel's four (0, 25, 50, 100 %), picked on a log scale
(nearest-linear cut a bell's tail at half its length). Noise frames use a 16-step noise channel.

### 3.4 NES DPCM

The recording, not resynthesised: normalised, encoded as a 1-bit delta stream (each bit moves a 7-bit counter ±2) at
the DMC's 11.2 kHz rate, decoded, NES filters. Where the recording is silent (10 ms envelope under 2 % of peak) the
channel holds, as a real sample ends; otherwise the encoder's 1010… idles as a whine. Gritty by nature.

### Level and fit

Every copy is set to its recording's loudest-100 ms RMS (peak capped at 0.99). Its fit is the correlation of
per-frame dB envelopes (floored 50 dB under the loudest frame) with the recording's: the page fails below 0.4. On the
first 75 recordings: median 0.91; loosest a 0.12 s spark (0.58) and a church bell whose tail drops under the chip's
quietest step (0.67).

## 4. Checking

- **In the browser Lavish uses:** Lavish runs a page in a sandboxed frame with an opaque origin, where `fetch`/XHR of a
  sibling file is a blocked cross-origin request; `<img>`/`<audio>` src still work. So recordings are built into the
  bundle (`import.meta.glob(…, { query: '?inline' })`), and a test opened from disk proves nothing about this: test
  with the sandbox header, or with nothing fetched.
- `node .lavish/sfx-lab/r11/tools/check11.mjs` (muted headless Chrome): waits for `r11.ready` (every recording loaded
  and every copy built), prints problems, recordings per layer and the loosest copies; exits 1 on any problem. A
  `--dump-dom` check is invalid: the page builds after the recordings load, so an empty page looks clean.
- `render11.mjs <dir> <layer>` renders every option (every version of every recording) to WAV through the engine. It
  fetches the files one by one: returned whole, a layer (~100 MB of base64) never arrives over the DevTools socket and
  the script waits forever on a finished page.
- What the check passes caught that the sourcing passes missed: second events inside a file (a rebound, a second
  click, a second bird call), recordings tuned to a weaker partial or not at all, files ending at full level (clicks),
  lead-in noise that makes a sound fire late, handling thumps under a tick, and one Freesound id used in two layers.
  Measure A-weighted: an unweighted peak overstates a low knock by 10 dB.
- Look, don't only measure: a spectrogram of source beside copy caught the hiss, the flicker and the cut tails that
  the fit number did not.

## 4a. The harsh gate (owner, 2026-12-18)

"Certain sounds are rather jarring and can be overly loud or bothersome, add this as a gate to prevent such noises from
coming in." Every option, synth or recording, is measured before the page accepts it.

- **Measure:** Zwicker's psychoacoustic annoyance (Zwicker & Fastl, *Psychoacoustics*, §16.3) from MoSQITo:
  loudness N5 (ISO 532-1), sharpness (DIN 45692) and roughness (Daniel & Weber), on the option rendered through the
  engine in its direction's room (`art/sound/tools/harsh11.py`). Fluctuation strength is left out (one-shots).
- **Bar, relative to the direction's median:** harsh above 1.6×; above 1.2× for a prop that sounds every 3 s or less
  (repetition wears: the owner's example, the interrupt bell, rings every 2 s and sat at 1.2–1.5×); above 1.0× for a
  clock, which sounds every second. An absolute bar fails: rooms and layers differ by design.
- **Fingerprints:** scores live in `r11/harsh.json` keyed by a hash of the option's recipe source, label, version and
  recording bytes. Any edit makes the option unscored, and an unscored option fails the page: nothing comes in
  unmeasured. `harsh-gate.sh` renders what is unscored, scores it, rebuilds, and repeats until nothing is new.
- **Toned down, not replaced:** a harsh option stays (tagged HARSH) and is followed by a TONED DOWN copy: the same
  notes, rhythm and recording, through a kit that lowers gain, raises the attack floor, lowpasses, cuts FM index and
  caps the ring. Three tiers (−3/−6/−9 dB, 3.5/2.2/1.4 kHz, 6/12/20 ms, FM ×0.6/0.4/0.25, ring 1.2/0.8/0.6 s); the
  page shows the gentlest that passes. If none passes, the page fails: revise that sound by hand.
- **Recommendations** may not name a harsh option.

## 5. Shipping a pick (not done)

- A chip copy ships as its frame table (per frame: up to three notes and levels, noise level and clock), a few hundred
  bytes, played by a small chip voice in the engine; no audio file.
- A REAL, DIGITAL, CRUSHED or DPCM pick ships the recording: the original download, its credit in the game, and an
  engine path for samples (the engine is procedural only today).
