# Scope: Name a media player
id: media-player · by: claude (draft: the owner may veto any line)
subtitle: Player apps, not streaming services, servers, devices, libraries or engines

An audio or video player application that plays media files or streams on a computer, whether a desktop GUI, a terminal program, or a media-center suite, on any current or historical platform (Linux, macOS, Windows, BSD, Unix, or others). Answers are named by program or project name, as people say them.

## Sub-kinds
- desktop audio players: foobar2000, Winamp, Amarok, Rhythmbox, Audacious, Clementine, Banshee, iTunes and the macOS Music app
- desktop video players: VLC, MPlayer, mpv, MPC-HC, SMPlayer, Totem, GNOME Videos, QuickTime Player, Windows Media Player, RealPlayer
- terminal players: cmus, moc, mpg123, ogg123, and mpv or MPlayer run from the command line
- media-center suites: Kodi, XBMC, Miro, Boxee

## In
- Any audio or video player application, current or historical, on any platform.
- Terminal and command-line players, counted as their own program names (cmus, moc).
- Players known by program name or project name when that is how people say it (VLC, mpv, Winamp).
- Jellyfin Media Player (align 2026-12-09: It is a standalone desktop player app that plays media files and streams, like Plex Media Player.)

## Out
- Streaming services and websites (Spotify, Netflix, YouTube).
- Hardware players (iPod, Walkman, DVD and Blu-ray players).
- Media servers and playback servers (Plex server, Jellyfin, Navidrome, MPD), which serve media to clients rather than being the player application.
- Libraries and engines a player is built on (libVLC, libmpv, GStreamer, FFmpeg).
- Codecs, decoders and container formats (ogg, FLAC, H.264).
- Encoders, rippers, converters and editors (HandBrake, Audacity, ffmpeg).
- Tag editors and library managers (MusicBrainz Picard).
- Sound servers and audio frameworks (PulseAudio, PipeWire, JACK, CoreAudio).
- Client front-ends for servers (ncmpcpp, Cantata).

## Examples
- off-by-one: VLC, Winamp, foobar2000, Kodi, QuickTime Player
- npe: MPlayer, mpv, Audacious, Amarok, Totem
- leak: Rhythmbox, Banshee, Miro, SMPlayer, Clementine
- race: XBMC, GNOME Videos, MPC-HC, iTunes, RealPlayer
- heisenbug: cmus, moc, mpg123, ogg123, Windows Media Player

## Rulings
- 2026-12-09 · Jellyfin Media Player is in · by: align (two Sonnet calls agreed) · owner may veto
