# Scope: Name a video codec
id: video-codec · by: claude (draft: the owner may veto any line)

Any named video compression codec, standardized, open-source, proprietary or historical, as a codec design or family: the coding standard or format (H.264, VP9), its named reference or open implementation when people say it as the codec's name (x264, libvpx), and named codec primitives or sub-formats that experts treat as codecs in their own right. Accepts any era and any platform, from early software codecs to current hardware-accelerated ones.

## Sub-kinds
- standardized video codecs: MPEG-2, H.263, H.264/AVC, H.265/HEVC, H.266/VVC, AV1 (from ITU-T, ISO/IEC and AOMedia specifications)
- open-source and royalty-free codecs: Theora, VP8, VP9, Dirac, Daala, Thor, Snow, FFV1, Huffyuv, MJPEG
- proprietary and vendor codecs: Sorenson Spark, Sorenson 3, Cinepak, Indeo, RealVideo, WMV/VC-1, ProRes, DNxHD, Smacker, Bink
- historical and early codecs: H.261, MPEG-1, Motion JPEG, Intel Indeo 2, Apple Video (RPZA), QuickTime Animation, Microsoft Video 1
- codec families and profiles with their own names: Main 10, High 4:4:4, VP9 Profile 2, Dolby Vision (as an HDR-capable codec layer), EVC, LCEVC
- codec implementations named as the codec: x264, x265, libvpx, libaom, dav1d, OpenH264

## In
- Uncompressed and packed formats that FFmpeg lists as video codecs under a name (012v, AVUI, LSCR).
- Named video codecs from any standards body, vendor, open-source project or era.
- Codec families and profiles that experts name as distinct codecs.
- Implementations that people refer to by the codec's own name (x264 for H.264 encoding).

## Out
- Container formats and muxers: MP4, MKV, AVI, WebM, MOV (these wrap a codec; they do not compress video).
- Audio codecs: AAC, Opus, MP3, FLAC, Vorbis.
- Still-image formats: PNG, GIF, WebP, HEIF, TIFF (Motion JPEG and JPEG 2000, used as digital cinema's video codec, are in).
- Players, encoders and tools as products: ffmpeg, HandBrake, VLC, OBS, Premiere.
- Streaming protocols and transport: HLS, DASH, RTP, SRT.
- Codec settings, presets and rate-control modes: CRF, two-pass, B-frames, GOP, profile levels such as 4.1.
- Per-instance file names and fourcc tags: avc1, hvc1, .mov extensions.
- Hardware blocks and chip names: NVENC, Quick Sync, VideoToolbox (these expose codecs, they are not codecs).

## Examples
- off-by-one: MPEG-2, H.264, VP8, Theora, ProRes
- npe: MJPEG, Indeo, Cinepak, x264, libvpx
- leak: H.265/HEVC, VP9, Dirac, WMV, RealVideo
- race: AV1, H.266/VVC, Snow, FFV1, Sorenson Spark
- heisenbug: Daala, Thor, Smacker, Bink, Intel Indeo 2
