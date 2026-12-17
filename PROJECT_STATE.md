# PROJECT_STATE

Snapshot of what SEIRA is right now. Update this file at the end of every task.

_Last updated: 2026-12-17 — v0.1.0 foundation_

## State

**Phase:** M0 Foundation — complete
**App launches:** yes (`npm run tauri dev` opens the SEIRA window)
**Audio playback:** not implemented
**Persistence:** not implemented (SQLite planned for M2)

## What works today

- Tauri 2 shell (`com.seira.app`) launches a frameless 1280×800 window (min 1024×680), centered, dark background `#080A10`.
- Custom window controls in the top bar call Rust commands: minimize, toggle maximize, close.
- Rust command `app_info` returns name/version (currently exercised only by native smoke tests; UI shows static brand).
- Top navigation switches between **Music** and placeholder views for Library, Albums, Playlists, Discover.
- Music view: atmospheric CSS backdrop (gradients, blurred blind streaks, grain), album shelf with selectable tiles and caption, glass player card with vinyl artwork/waveform, progress and volume visuals, transport buttons, Hi-Res Lossless and Lyrics pills.
- Bottom row: compact now-playing card and utility dock (Queue, Equalizer, Visualizer, Sound Devices, Volume, Sleep Timer, Favorites, Headphones, Power) with animated CSS visualizer.
- Live clock updates every 10 seconds.
- Responsive tweaks below 1180px width and 760px height.
- `prefers-reduced-motion` disables animations.

## What is intentionally placeholder

- All player controls (play/pause, seek, transport, volume, pills, dock items, search, avatar) are presentational and have no handlers yet.
- Album data, track metadata and artwork are demo values in `src/data/demo.ts`.
- Album tiles use CSS-typographic placeholder covers; the player artwork is CSS vinyl, not real cover art.
- Library/Albums/Playlists/Discover show "COMING NEXT" placeholder panels.
- Background is pure CSS (image generation tool was unavailable due to credentials); it is offline-safe and can be replaced with artwork later.
- App icons are still the default Tauri icons.

## Verification performed

| Check | Result |
| --- | --- |
| `npm run build` (`tsc` strict + `vite build`) | passed |
| `cargo check --manifest-path src-tauri/Cargo.toml` | passed |
| `cargo fmt --check` | passed |
| `cargo clippy -- -D warnings` | passed (0 warnings) |
| `npm run tauri dev` launch | passed — `seira.exe` window titled "SEIRA" launched and responded |
| Window capture at 1280×800 and maximized (1920×1080) | verified — layout renders correctly, glass panels, album shelf, player card, dock and visualizer all visible |
| Album tile selection | verified — selecting a tile updates selection ring and caption |
| Layout fix (controls/lyrics pill overflow) | verified after HMR update |

## Toolchain notes

- Node.js v26.13.1, npm 11.20.0
- Rust 1.100.1 (stable-x86_64-pc-windows-msvc) installed via rustup during this task
- Visual Studio Build Tools 2022 (MSVC 14.44) installed during this task
- WebView2 Runtime 159.x already present

## Architecture snapshot

- `src-tauri/src/lib.rs`: plugin setup, `invoke_handler`, `.setup()` shows/focuses `main`.
- `src/services/ipc.ts`: the only place the frontend calls `invoke`.
- `src/App.tsx`: composes the shell and owns view/selected-album state.
- Styling: `src/styles/tokens.css` → `global.css` → `app.css`.

## Known gaps / risks

- No audio engine selected yet. Next milestone must evaluate Tauri-friendly playback for MP3/FLAC/WAV/OGG (e.g. Rust symphonia/rodio vs. HTML5 audio) before wiring controls.
- Frameless window relies on `data-tauri-drag-region`; verify drag + double-click behavior manually on Windows.
- Functional search, keyboard shortcuts, and accessibility labels for all controls are not complete.
- No tests beyond type-check/build/launch verification.

## Immediate next step

Start M1: choose the audio architecture and implement local file playback for MP3/FLAC/WAV/OGG, wiring `PlayerCard` and `NowPlayingCard` to real state. See `TASKS.md`.
