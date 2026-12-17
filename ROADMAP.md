# ROADMAP

Milestones are ordered by dependency. Each milestone should end with a working, tested app.

## M0 — Foundation (v0.1.0) ✅

- Tauri 2 + React + TypeScript + Vite project
- Rust backend shell with window commands and IPC smoke test
- Dark glassmorphism interface matching the reference
- Project documentation and conventions

## M1 — Audio playback core (v0.2.0)

- Audio engine for local files: MP3, FLAC, WAV, OGG
- Real transport controls: play/pause, seek, next/previous, volume, shuffle/repeat
- File importing (native file/folder picker)
- Playback position, duration and state synchronization with the UI
- Real-time progress, now-playing metadata

## M2 — Library + SQLite (v0.3.0)

- SQLite schema and migrations (Rust side)
- Folder scanning with metadata extraction (title, artist, album, duration, artwork, track/disc numbers)
- Library views: tracks, albums, artists, search
- Album art handling and caching
- Incremental re-scan and removed-file handling

## M3 — Playlists, favorites, queue (v0.4.0)

- Playlists (create, rename, reorder, delete, add/remove tracks)
- Favorites for tracks/albums/artists
- Persistent playback queue with drag-reorder
- Playback state restore on launch

## M4 — Lyrics (v0.5.0)

- Embedded lyrics (ID3 USLT / Vorbis comments) and `.lrc` sidecar support
- Synced lyrics view with active-line highlight
- Lyric search/offset controls

## M5 — Equalizer + visualizer (v0.6.0)

- Multi-band equalizer with presets, persisted per user
- Real-time audio spectrum visualizer driven by playback
- Wire the existing dock items (Equalizer, Visualizer, Favorites, Queue, ...)

## M6 — Themes + customizable bottom toolbar (v0.7.0)

- Theme system built on CSS tokens; bundle custom themes
- Theme editor/import/export
- Customizable utility dock: reorder, show/hide items, persisted layout

## M7 — Windows integration + release (v1.0.0)

- Windows media controls (SMTC): play/pause/next/prev, metadata, artwork
- System tray and media keys
- Sleep timer, sound device selection, headphones
- Installer, auto-update, crash logging, performance pass
- Final visual polish and accessibility audit
