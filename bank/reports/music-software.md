# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: music, audio, synthesizer, sequencer.

## music-software

196 candidates; 126 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Reason | 19 | 464 | 7789 | 1.00 | off-by-one | counts | npe | — |
| Record ⚠ counts said off-by-one | 65 | 659 | 4589 | 0.98 | heisenbug | judge (override) | heisenbug | — |
| SCORE ⚠ counts said npe | 0 | 880 | 7351 | 0.80 | heisenbug | judge (override) | heisenbug | — |
| Finale | 17 | 19 | 9394 | 0.79 | npe | counts | npe | — |
| Max ⚠ counts said npe | 22 | 93 | 617 | 0.78 | race | judge (override) | race | — |
| Massive ⚠ counts said npe | 1 | 205 | 1236 | 0.71 | race | judge (override) | race | — |
| Conductive ⚠ counts said npe | 0 | 79 | 5729 | 0.67 | heisenbug | judge (override) | heisenbug | — |
| Tracktion Waveform ⚠ counts said npe | 0 | 185 | 1021 | 0.65 | race | judge (override) | race | — |
| Notion ⚠ counts said npe | 1 | 20 | 1350 | 0.57 | race | judge (override) | race | — |
| Adobe Audition | 0 | 55 | 671 | 0.55 | leak | counts | npe | — |
| SoundTracker | 2 | 37 | 68 | 0.50 | leak | counts | race | — |
| Mosaic | 0 | 51 | 49 | 0.43 | leak | counts | race | — |
| MusE | 0 | 30 | 49 | 0.40 | leak | counts | race | — |
| ReCycle | 0 | 15 | 97 | 0.39 | leak | counts | race | — |
| Nyquist | 0 | 18 | 64 | 0.38 | leak | counts | race | — |
| Sweep ⚠ counts said leak | 0 | 6 | 183 | 0.36 | heisenbug | judge (override) | heisenbug | — |
| Pure Data | 1 | 6 | 64 | 0.36 | leak | counts | race | — |
| LMMS | 0 | 7 | 129 | 0.35 | leak | counts | leak | — |
| Mozart | 0 | 16 | 17 | 0.31 | race | counts | heisenbug | — |
| Cantor | 0 | 7 | 33 | 0.29 | race | counts | heisenbug | — |
| Hydrogen | 0 | 5 | 30 | 0.27 | race | counts | leak | — |
| Csound | 0 | 12 | 6 | 0.25 | race | counts | leak | — |
| Faust | 0 | 7 | 11 | 0.25 | race | counts | heisenbug | — |
| SuperCollider | 0 | 10 | 2 | 0.21 | heisenbug | counts | race | — |
| Spire | 0 | 1 | 27 | 0.19 | heisenbug | counts | race | — |
| Ableton Live ⚠ counts said heisenbug | 0 | 2 | 10 | 0.18 | off-by-one | judge (override) | off-by-one | — |
| LilyPond | 0 | 5 | 3 | 0.18 | leak | judge | leak | — |
| BEAST | 0 | 4 | 4 | 0.18 | heisenbug | judge | heisenbug | — |
| OpenMusic | 0 | 6 | 2 | 0.18 | heisenbug | judge | heisenbug | — |
| Reaper | 0 | 2 | 6 | 0.16 | npe | judge | npe | — |
| Forte | 0 | 2 | 6 | 0.16 | race | judge | race | — |
| ChucK | 0 | 6 | 1 | 0.16 | race | judge | race | — |
| ReBirth RB-338 | 0 | 3 | 3 | 0.15 | race | judge | race | — |
| Impromptu | 0 | 5 | 1 | 0.15 | heisenbug | judge | heisenbug | — |
| MuseScore | 0 | 1 | 8 | 0.14 | npe | judge | npe | — |
| Encore | 0 | 2 | 3 | 0.13 | race | judge | race | — |
| Music Write | 0 | 3 | 1 | 0.12 | heisenbug | judge | heisenbug | — |
| Common Music Notation | 0 | 2 | 2 | 0.12 | heisenbug | judge | heisenbug | — |
| Overture | 0 | 2 | 2 | 0.12 | race | judge | race | — |
| Audacity | 0 | 1 | 4 | 0.12 | off-by-one | judge | off-by-one | — |
| Digital Performer | 0 | 1 | 4 | 0.12 | race | judge | race | — |
| VCV Rack | 0 | 2 | 1 | 0.10 | race | judge | race | — |
| Cubase | 0 | 1 | 2 | 0.09 | npe | judge | npe | — |
| Sonic Pi | 0 | 3 | 0 | 0.09 | leak | judge | leak | — |
| MUSIC-N | 0 | 3 | 0 | 0.09 | heisenbug | judge | heisenbug | — |
| Capella | 0 | 1 | 1 | 0.08 | race | judge | race | — |
| Vocaloid | 0 | 1 | 1 | 0.08 | leak | judge | leak | — |
| Haskore | 0 | 2 | 0 | 0.07 | heisenbug | judge | heisenbug | — |
| Magix Music Maker | 0 | 2 | 0 | 0.07 | race | judge | race | — |
| Hyperscore | 0 | 2 | 0 | 0.07 | heisenbug | judge | heisenbug | — |
| Sibelius | 0 | 2 | 0 | 0.07 | npe | judge | npe | — |
| Common Lisp Music | 0 | 2 | 0 | 0.07 | heisenbug | judge | heisenbug | — |
| Hierarchical Music Specification Language | 0 | 2 | 0 | 0.07 | bitflip | pin | heisenbug | — |
| Kyma | 0 | 2 | 0 | 0.07 | heisenbug | judge | heisenbug | — |
| Structured Audio Orchestra Language | 0 | 2 | 0 | 0.07 | heisenbug | judge | heisenbug | — |
| Guitar Pro | 0 | 0 | 3 | 0.06 | leak | judge | leak | — |
| Extempore | 0 | 0 | 3 | 0.06 | heisenbug | judge | heisenbug | — |
| Studio Pro | 0 | 0 | 3 | 0.06 | leak | judge | leak | — |
| Vanguard | 0 | 0 | 3 | 0.06 | heisenbug | judge | heisenbug | — |
| Renoise | 0 | 0 | 2 | 0.05 | leak | judge | leak | — |
| Zynewave Podium | 0 | 0 | 2 | 0.05 | heisenbug | judge | heisenbug | — |
| FluidSynth | 0 | 0 | 2 | 0.05 | race | judge | race | — |
| Cakewalk | 0 | 1 | 0 | 0.05 | leak | judge | leak | — |
| csound-expression | 0 | 1 | 0 | 0.05 | heisenbug | judge | heisenbug | — |
| Making Waves | 0 | 1 | 0 | 0.05 | heisenbug | judge | heisenbug | — |
| Rosegarden | 0 | 1 | 0 | 0.05 | leak | judge | leak | — |
| Alter/Ego | 0 | 1 | 0 | 0.05 | heisenbug | judge | heisenbug | — |
| Integra Live | 0 | 1 | 0 | 0.05 | heisenbug | judge | heisenbug | — |
| JFugue | 0 | 1 | 0 | 0.05 | heisenbug | judge | heisenbug | — |
| Fairlight CMI | 0 | 1 | 0 | 0.05 | heisenbug | judge | heisenbug | — |
| Pianoteq | 0 | 0 | 1 | 0.03 | race | judge | race | — |
| OctaMED | 0 | 0 | 1 | 0.03 | race | judge | race | — |
| Impro-Visor | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| MusiXTeX | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| JSyn | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| Songsmith | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| Synthesis Toolkit | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| Band-in-a-Box | 0 | 0 | 1 | 0.03 | race | judge | race | — |
| Sinsy | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| Bitwig Studio ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| DarkWave Studio ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| OpenMPT ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| TuxGuitar ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Euterpea ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| YampaSynth ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FastTracker 2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Impulse Tracker ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Jeskola Buzz ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Buzztrax ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MilkyTracker ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| NoiseTracker ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ProTracker ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Scream Tracker ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| SunVox ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Ultimate Soundtracker ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Acid Pro ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Anvil Studio ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ardour ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Audiotool ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| BandLab ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Ensoniq Paris ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FL Studio ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| Fugue Machine ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Harrison Mixbus ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| HighC ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| KRISTAL Audio Engine ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Logic Pro ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| Mixcraft ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| MuLab ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MultitrackStudio ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| n-Track Studio ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Pro Tools ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Qtractor ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| SAWStudio ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Samplitude ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Sound Forge ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| SoundDroid ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Soundtrap ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Nuendo ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| WaveLab ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Aegis Sonix ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ConcertWare ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Deluxe Music Construction Set ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Denemo ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Dorico ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Gregorio ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Igor Engraver ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Master Tracks Pro ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mus2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MusEdit ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MusiCAD ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Music Construction Set ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MusicEase ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MusicPrinter Plus ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Notation Composer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NoteEdit ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NoteWorthy Composer ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Noteflight ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ScoreCloud ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| SmartScore ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| StaffPad ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| The Note Processor ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Akoustik Piano ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Animoog ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| AudioMulch ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| B4 Organ II ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| CeVIO ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Chipspeech ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| DIN Is Noise ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HALion ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Harmony Compiler ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Harmor ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Hauptwerk ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| jMusic ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Jamstix ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Keykit ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kontakt ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| LinuxSampler ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Liquid Rhythm ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Music Macro Language ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NotePerformer ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Orchidée ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Reaktor ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Real-time Cmix ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Synth1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SynthEdit ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SynthMaster ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sytrus ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ZynAddSubFX ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Synclavier ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BespokeSynth ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Ecasound ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GrandOrgue ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Mixxx ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Seq24 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ninjam ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Composers Desktop Project ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Deckadance ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| djay ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| eJay ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Music 2000 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MTV Music Generator ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Traktor ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| VirtualDJ ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| DrumCore ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LaLaVoice ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Moog Model 15 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SynthFont ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Scratch Live ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Fostex Foundation 2000 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Maschine ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Z-Maestro ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Digital Image Processing with Sound ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| KORG DS-10 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sound Object Library ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IxiQuarks ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): Ableton Live (counts said heisenbug, now off-by-one), Tracktion Waveform (counts said npe, now race), Notion (counts said npe, now race), SCORE (counts said npe, now heisenbug), Massive (counts said npe, now race), Max (counts said npe, now race), Conductive (counts said npe, now heisenbug), Record (counts said off-by-one, now heisenbug), Sweep (counts said leak, now heisenbug)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none


## music-software
_Name a music-making program_

Works on my machine:
- [ ] SuperCollider
- [ ] Csound
- [ ] Fairlight CMI
- [ ] ChucK
- [ ] Renoise
- [ ] Pure Data
- [ ] other: 

Bit Flip:
- [ ] Euterpea
- [ ] SoundDroid
- [ ] Hierarchical Music Specification Language
- [ ] DIN Is Noise
- [ ] Ultimate Soundtracker
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 1 |
| harvest | done | 1 |
| filter | done | 69 |
| compare | done | 0 |
| escalate | done | 23 |
| merge | done | 7 |
| aliases | done | 72 |
| recall | done | 75 |
| links | done | 0 |
| precision | done | 13 |
| search | done | 2 |
| report | running |  |

## music-software
_Name a music-making program_

Works on my machine:
- [ ] SuperCollider
- [ ] Csound
- [ ] Fairlight CMI
- [ ] ChucK
- [ ] Renoise
- [ ] Pure Data
- [ ] other: 

Bit Flip:
- [ ] Euterpea
- [ ] SoundDroid
- [ ] Hierarchical Music Specification Language
- [ ] DIN Is Noise
- [ ] Ultimate Soundtracker
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 1 |
| harvest | done | 1 |
| filter | done | 69 |
| compare | done | 0 |
| escalate | done | 23 |
| merge | done | 7 |
| aliases | done | 72 |
| recall | done | 87 |
| links | done | 0 |
| precision | done | 0 |
| search | done | 0 |
| report | running |  |

## Precision sample

19/20 sampled answers are members (95%); 18/20 also have an acceptable tier. Not members: csound-expression (A Haskell library binding for Csound, not a distinct program; alias of Csound-related tooling.).

## Pipeline report

Generated 2026-12-03 00:36 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- Bit Flip / Works on my machine are PRELIMINARY (Hierarchical Music Specification Language; no Works on my machine): the owner confirms or swaps them (reasons and contenders in the report)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 187, pass B kept 189 of 711 harvested lines |
| obvious coverage | PASS | 9/9 obvious answers accepted |
| head recall | PASS | head 24/27 well-known probe answers playable (89%, bar 80% for claude-sonnet-5-5); all depths 69/99 (70%); 30 Inbox-only, 0 added to the Inbox; misses: Furnace, FamiTracker, DefleMask, Dr.T's KCS, Notator, Common Music, TidalCycles, Strudel, Orca, FoxDot, Gibber, Overtone ... (design/recall/music-software-probe.md) |
| link coverage | PASS | 161/187 answers have an article (0 found now) (86%); score.py looks up the rest itself |
| precision | PASS | 19/20 sampled answers are members (95%), 18/20 with acceptable tier |
| answer count | PASS | 187 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | programming-language: 21/187 (11%) already score there, e.g. fl studio, reason, nyquist, pure data, chuck |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 6 | 6 |
| Works on my machine | 0 | 0 |
| Null pointer exception | 8 | 8 |
| Memory leak | 19 | 19 |
| Race condition | 70 | 70 |
| Heisenbug | 83 | 83 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 65.

Source gaps (report only, adopting a source is the owner's call): 30 listed answers the bank lacks; 11 proposed sources exist (design/source-audit/music-software.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: Hierarchical Music Specification Language**: A real 1990s research language (HMSL) from Mills College for experimental composition, which almost no player would ever type.
- **Works on my machine: none**: The music-software answers that feel clever (SuperCollider, Csound, ChucK, Pure Data, Renoise) are well known to tech-literate players, who would type them sincerely, and the truly obscure ones carry no famous in-joke reputation.

Contenders:

- Bit Flip: SoundDroid: Lucasfilm's 1980s digital audio workstation is real and well documented, but almost nobody remembers it.
- Bit Flip: DIN Is Noise: A quirky open-source Linux synth whose name is a recursive joke, and few players would ever think of it.
- Bit Flip: Euterpea: A Haskell music library (successor to Haskore) that is real and verifiable but known only to functional programmers.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## music-software
_Name a music-making program_

Works on my machine:
- [ ] SuperCollider
- [ ] Csound
- [ ] Fairlight CMI
- [ ] ChucK
- [ ] Renoise
- [ ] Pure Data
- [ ] other: 

Bit Flip:
- [ ] Euterpea
- [ ] SoundDroid
- [ ] Hierarchical Music Specification Language
- [ ] DIN Is Noise
- [ ] Ultimate Soundtracker
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 1 |
| harvest | done | 1 |
| filter | done | 69 |
| compare | done | 0 |
| escalate | done | 23 |
| merge | done | 7 |
| aliases | done | 72 |
| recall | done | 6 |
| links | done | 0 |
| precision | done | 0 |
| search | done | 0 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 02:20 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (94): Furnace, TidalCycles, Orca, Strudel, FoxDot, Serum, Vital, Surge XT, BeepBox, Chrome Music Lab, Korg Gadget, GROOVE, Korg Collection, MicroRhythm, Acoustica, Jam Session, Magnus Choir, NIAONiao Virtual Singer, PPG Phonem, Roland Zenology, TiMidity++, Vocalina, B-Step Sequencer, LaLaVoice, Sinsy, SynthFont, Z-Maestro, Digital Image Processing with Sound, Sound Object Library, IxiQuarks, Zrythm, FamiTracker, LSDj, DefleMask, Dr.T's KCS, Aria Maestosa, Gibber, Overtone, Sardine, Alda, Omnisphere, Sylenth1, Dexed, Yoshimi, Arturia Minimoog V, Wavosaur, Endlesss, Soundation, Koala Sampler, Cubasis, Mockingboard Music Composer, Instant Music, Music 11, Notator, Common Music, Caustic, Music Mouse, Acoustica Mixcraft, Amsynth, AudioDesk, Bank Street Music Writer, Bol Processor, Canorus, Cmajor, DirectMusic Producer, Director Musices, Experiments in Musical Intelligence, Flat.io, Frescobaldi, Glicol, Harmony Assistant, ixi lang, Jokosher, Logic Express, MAGIX Samplitude, MachFive, MagicScore, MetaSynth, MidiEditor, Opusmodus, Orion Studio, Power Tab Editor, Pyramix, RiffWorks, Rubato Composer, Sound Designer II, ScoreCloud Studio, Sequoia, SoundEdit, Adobe Soundbooth, Soundtrack Pro, Synapse Audio Orion, UPIC, WinScore.
- Folded into an existing answer as an alias (1): Cubase Score -> Cubase.
- Rejected to design/inbox-rejected/music-software.md: 3.
- Left for you in the Inbox: 21 (21 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 05:22 UTC (Sonnet; precision check 8/10, second sample 1/1; flagged (stayed in the Inbox): ScoreCloud Express (Edition/version of ScoreCloud, a variant of another product rather than a separate kind; should be the ScoreCloud entry.); Macne series (Listed in Wikipedia software synthesizers category, but it is a series of Vocaloid-like voice products (Macne Nana, Petit etc.), singing voice synths in the Vocaloid family. It is a product line, not a single program; borderline, rejected as a series name rather than a named program.))

- Accepted into their suggested tiers as (auto), no source names them (9): SpectraLayers, Ocenaudio, GoldWave, Antescofo, BIAS Peak, Cubasic, EarSketch, Ocarina, LUNA.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/music-software.md: 0.
- Left for you in the Inbox: 14 (14 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 14:45 UTC (Sonnet; precision check 2/3; flagged (stayed in the Inbox): ScoreCloud Express (Listed on List of scorewriters, but it is an edition of ScoreCloud, a variant of another answer (ScoreCloud), not a separate program.))

- Accepted into their suggested tiers as (auto), no source names them (2): Macne series, gLogic.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/music-software.md: 7.
- Left for you in the Inbox: 5 (5 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:23 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (31): DrumCore, ScoreCloud Express, Serato DJ, AIVA, Aoki Lapis, Auxy Beat Studio, Bloom, CLAM, Cheetah Sound Sampler, Chika, Cross-platform Audio Creation Tool, Diva, E-mu Emulator X, Final Scratch, Fronimo, Gig Performer, Hiyama Kiyoteru, Kokone, MUCOM88, MainStage, Melomics, Merli, MusicKit, PetSynth, Professional Music Driver, PxTone, RipX DAW, Scala, SimTunes, U-MYX, WavePad Audio Editor.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/music-software.md: 8.
- Left for you in the Inbox: 28 (28 unsure, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 01:44 UTC (Sonnet; its 11 unsure to Opus, which answered 11; precision check 8/10, second sample 4/5; below 90%: every accepted line reviewed (0 more, 0 more flagged); flagged (stayed in the Inbox): JamKazam (Online platform for real-time jamming with others; it's a networked jam/recording app, borderline. Real software for playing and recording music, but tier is too high.); Early notation typesetter (Generic description of a category of early scorewriters, not a named program.); Cross DJ (DJ mixing/performance software; the spec covers performing music, but DJ playback software is closer to playing than making. Weak; the Wikipedia article is a namesake page (Cross/CrossDJ) and the name 'Cross DJ' is a variant spelling.))

- Accepted into their suggested tiers as (auto), no source names them (12): Conductive, DarwinTunes, Incredibox, NSynth, Patatap, SF-A2 Miki, Sachiko, Serato Scratch Live, Tone Rion, WildMIDI, Xwax, ZOLA Project.
- Folded into an existing answer as an alias (6): Vocaloid 2 -> Vocaloid, Vocaloid 3 -> Vocaloid, Vocaloid 4 -> Vocaloid, Vocaloid 5 -> Vocaloid, Vocaloid 6 -> Vocaloid, Vocaloid Editor for Cubase -> Vocaloid.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/music-software.md: 7.
- Left for you in the Inbox: 3 (3 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 19:16 UTC (Sonnet; its 6 unsure to Opus, which answered 6; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (52): ACE Studio, AUM, Addictive Drums, Amped Studio, Arkos Tracker, Bars & Pipes, Battery, BeatMaker 3, C-Lab Creator, CheeseCutter, Drambo, EZdrummer, Electroplankton, Estuary, Figure, GoatTracker, Loopy Pro, MPC Beats, MPC Software, Mario Paint, Mercury, Music-X, Music: Music Creation for the PlayStation, Neutrino, NanoStudio, Nanoloop, Nexus, Online Sequencer, OpenUtau, Phase Plant, Piapro Studio, Pigments, Pixelh8 Music Tech, Renardo, Repro, Rytmik, SID-Wizard, Sequencer Plus, Steinberg Pro-24, Superior Drummer, Synthesizer V, TAL-U-NO-LX, The Music Studio, Trilian, UTAU, Vortex Tracker II, Zebra2, hUGETracker, iMaschine, Klystrack, openDAW, Symphonic Choirs.
- Folded into an existing answer as an alias (3): JummBox -> BeepBox, UltraBox -> BeepBox, VOCALOID Editor -> Vocaloid.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/music-software.md: 2.
- Left for you in the Inbox: 3 (2 unsure, 0 proposed aliases, 1 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-24 17:53 UTC (Sonnet; its 2 unsure to Opus, which answered 1; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (17): Absynth, Avenger, DeepVocal, Domino, Emvoice One, FamiStudio, Hookpad, Keyscape, LittleGPTracker, MusicWorks, Patchwork, Pixitracker, Recomposer, Singer Song Writer, Symbolic Composer, XGworks, ppmck.
- Folded into an existing answer as an alias (1): Song Maker -> Chrome Music Lab.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/music-software.md: 0.
- Left for you in the Inbox: 4 (3 unsure, 0 proposed aliases, 1 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:13 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/music-software.md: 2.
- Left for you in the Inbox: 2 (1 unsure, 0 proposed aliases, 1 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
