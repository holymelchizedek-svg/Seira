# PROJECT_STATE

Snapshot of what SEIRA is right now. Update this file at the end of every task.

_Last updated: 2026-12-17 — v0.1.0 foundation + GUI layout pass_

## State

**Phase:** M0 Foundation — complete
**App launches:** yes (`npm run tauri dev` opens the SEIRA window)
**Audio playback:** not implemented
**Persistence:** not implemented (SQLite planned for M2)

## What works today

- Tauri 2 shell (`com.seira.app`) launches a frameless 1280×800 window (min 1024×680), centered, dark background `#080A10`.
- Custom window controls in the top bar call Rust commands: minimize, toggle maximize, close.
- Rust command `app_info` returns name/version (currently exercised only by native smoke tests; UI shows static brand).
- Top navigation (Music, Media, Library, Playlists, Discover, Radio) switches to placeholder views; Radio is a working placeholder tab.
- Music view: atmospheric CSS backdrop (gradients, blurred blind streaks, grain), right-aligned horizontally scrolling collection shelf with captions under every tile (10 demo albums; selected tile ~9% larger with a ring and two-line title/artist caption), and a glass player card with 32px title, longer progress rail with end-aligned timestamps, spaced transport/volume controls, Hi-Res Lossless and Lyrics pills.
- Player artwork: 190px CSS vinyl artwork on the card's right side, raised 22px above the card's top edge.
- Bottom row: enlarged now-playing widget (62px thumbnail, volume at far right) and a unified bottom-right HUD flush with the window bottom containing all 9 controls (Queue, Equalizer, Visualizer, Sound Devices, Volume, Sleep Timer, Favorites, Headphones, Power) above an integrated 120-bar animated CSS visualizer.
- Live clock updates every 10 seconds.
- Responsive tweaks below 1240px and 1080px width and 730px height; layout scales cleanly from the 1024×680 minimum to 1920×1080.
- `prefers-reduced-motion` disables animations.

## What is intentionally placeholder

- All player controls (play/pause, seek, transport, volume, pills, dock items, search, avatar) are presentational and have no handlers yet.
- Album data, track metadata and artwork are demo values in `src/data/demo.ts`.
- Album tiles use CSS-typographic placeholder covers; the player artwork is CSS vinyl, not real cover art.
- Library/Media/Playlists/Discover/Radio show "COMING NEXT" placeholder panels.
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
| GUI layout pass vs. reference composition (1344×756) | verified in running app — right-aligned shelf/card column, 190px raised artwork, 32px title, full progress rail with timestamps, unified flush-bottom HUD with 9 controls + visualizer, canvas sizes measured against reference (card ≈262px vs 260px, HUD top ≈668px vs 669px) |
| Navigation switching | verified live — Radio shows its placeholder and becomes the active nav item; Music returns to the shelf/player view |
| Responsive captures (1024×680 and ~1920×1080) | verified — no overflow/clipping; shelf, player controls, mini player, HUD and visualizer remain balanced |
| Frameless header drag permission | verified — `core:window:allow-start-dragging` added; dev log free of `start_dragging not allowed` errors |
| Re-run `npm run build`, `cargo fmt --check`, `cargo clippy -- -D warnings` after final CSS | passed (0 warnings) |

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
