# Scope: Name an audio file format or codec
id: audio-format · by: claude (draft: the owner may veto any line)

An audio file format, container or audio codec, current or historical, that experts name in a real codebase, its docs or a paper. Codec and container names are aliased where one implies the other (MP3 for MPEG-1 Audio Layer III, Ogg for Ogg Vorbis). Covers named designs and standards, not API calls, config symbols or one-off files. Video codecs and general-purpose compression algorithms are excluded.

## Sub-kinds
- lossy perceptual codecs: MP3, AAC, Vorbis, Opus, WMA, ATRAC, AC-3, DTS, Musepack
- lossless codecs: FLAC, ALAC, Monkey's Audio (APE), WavPack, TTA, Shorten, MLP/TrueHD
- uncompressed and PCM formats: WAV, AIFF, AU, raw PCM, DSD/DSF, BWF
- containers: Ogg, Matroska audio (MKA), M4A/MP4 audio, ASF, CAF, RIFF, WebM audio
- speech and telephony codecs: G.711, G.722, G.729, AMR, Speex, GSM-FR, iLBC, Codec2
- sequenced and tracker formats: MIDI, SMF, MOD, XM, S3M, IT, SID
- Bluetooth and wireless codecs: SBC, aptX, LDAC, LC3, AAC over A2DP
- playlist-free legacy and platform formats: RealAudio, VOC, 8SVX, ADPCM variants, µ-law, A-law

## In
- Audio codecs and audio container formats on any platform, current or historical.
- Sequenced and tracker music formats, since the Accepts line names MIDI.
- Codecs by format name or common project name (FLAC, Opus, LAME-encoded MP3 counted as MP3).
- Audio-only profiles or variants that experts name as distinct (AAC-LC, HE-AAC, ADPCM, µ-law).
- Speech codecs, since they are audio codecs.

## Out
- Video codecs (H.264, VP9, AV1) and video-only containers.
- General compression algorithms (gzip, zstd, LZ77, Huffman coding).
- Encoder, decoder and player software (LAME, FFmpeg, VLC, libFLAC): the format is FLAC, not libFLAC.
- Playlist and metadata formats (M3U, PLS, ID3, CUE): they do not hold audio.
- Sample rates, bit depths, bitrates and channel layouts (44.1 kHz, 24-bit, 5.1).
- Audio APIs, drivers and sound servers (ALSA, PulseAudio, ASIO, Core Audio).
- Signal-processing techniques and effects (FFT, MDCT, reverb), and single-instance files or presets.
- File extensions as such (.mp3 as a string): name the format.

## Examples
- off-by-one: MP3, WAV, FLAC, AAC, MIDI
- npe: Ogg, Opus, AIFF, WMA, M4A, Vorbis
- leak: ALAC, AC-3, AMR, ATRAC, Musepack, G.711
- race: aptX, Speex, WavPack, Monkey's Audio, MOD, LDAC
- heisenbug: TTA, Shorten, iLBC, 8SVX, Codec2, VOC
