# TASKS

Granular checklist. Check items off as they land and keep `PROJECT_STATE.md` in sync.

## M0 — Foundation ✅

- [x] Inspect existing repository contents
- [x] Verify/install toolchain (Node, Rust, MSVC Build Tools, WebView2)
- [x] Initialize Tauri 2 + React + TypeScript + Vite project
- [x] Configure product metadata (`SEIRA`, `com.seira.app`, window 1280×800, min 1024×680, frameless)
- [x] Establish frontend module structure (components, data, hooks, services, styles, types)
- [x] Add Rust IPC boundary: `app_info`, `minimize_window`, `toggle_maximize`, `close_window`
- [x] Build dark glassmorphism UI inspired by reference (top nav, album shelf, player card, vinyl art, mini player, utility dock, visualizer)
- [x] Responsive adjustments for smaller windows
- [x] Add docs: `AGENTS.md`, `README.md`, `PROJECT_STATE.md`, `ROADMAP.md`, `TASKS.md`, `CHANGELOG.md`
- [x] Verify `npm run build`, `cargo check`, and desktop launch
- [x] Redesign layout to match reference composition (wide spaced nav, right-aligned collection shelf with captions, raised 190px artwork, unified flush-bottom HUD + visualizer)
- [x] Add functional Radio navigation placeholder and verify view switching
- [x] Fix frameless drag permission and verify responsiveness at 1024×680, 1344×756 and 1920×1080

## M1 — Audio playback core (next)

- [ ] Choose and integrate audio playback approach (Rust audio backend vs. web audio; evaluate decoder coverage for MP3/FLAC/WAV/OGG)
- [ ] Add native file/folder picker via `tauri-plugin-dialog`
- [ ] Add a playback state store (track, queue, position, duration, playing, volume, shuffle, repeat)
- [ ] Wire PlayerCard controls to real playback state
- [ ] Wire NowPlayingCard, AlbumShelf caption, and progress/volume sliders to live state
- [ ] Persist basic settings (volume, last track)
- [ ] Add empty/error states when no library or unreadable files exist

## M2 — Library + SQLite

- [ ] Add `rusqlite` and a migrations module under `src-tauri/src/db/`
- [ ] Define schema: tracks, albums, artists, playlists, favorites, settings
- [ ] Add metadata scanner with `lofty` (MP3, FLAC, WAV, OGG)
- [ ] Add library commands and IPC service functions
- [ ] Build Library view (tracks table, sorting, search)
- [ ] Build Albums and Artists views
- [ ] Replace `src/data/demo.ts` with real data

## M3 — Playlists, favorites, queue

- [ ] Playlist CRUD and track ordering
- [ ] Favorites toggle and Favorites view
- [ ] Queue view/panel with reorder/remove
- [ ] Restore queue and playback state on launch

## M4 — Lyrics

- [ ] Read embedded lyrics and `.lrc` sidecars
- [ ] Synced lyrics component with highlight and seek
- [ ] Wire the Lyrics pill in PlayerCard

## M5 — Equalizer + visualizer

- [ ] Equalizer engine with presets persisted in SQLite
- [ ] Real audio-reactive visualizer component
- [ ] Wire dock items: Equalizer, Visualizer, Queue, Favorites, Sound Devices, Volume, Sleep Timer, Headphones, Power

## M6 — Themes + customizable bottom toolbar

- [ ] Theme provider built on `tokens.css`
- [ ] Add bundled themes and theme switcher
- [ ] Dock customization (reorder, hide/show) persisted in SQLite
- [ ] Search (top bar icon / Ctrl+K)

## M7 — Windows integration + release

- [ ] Windows SMTC media controls and media keys
- [ ] System tray behavior
- [ ] Sleep timer and sound device selection
- [ ] App icon set for SEIRA
- [ ] Packaging, installer, signing, auto-update
- [ ] Performance and accessibility pass
