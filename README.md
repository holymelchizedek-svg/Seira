# SEIRA

SEIRA is a local-first Windows desktop music player with a dark glassmorphism interface. Built with **Tauri 2**, **React**, **TypeScript**, **Vite**, **Rust**, and (planned) **SQLite**.

> **Status: v0.1.0 — foundation.** The shell launches and the interface is in place with demo data. Audio playback and library features are not implemented yet. See `PROJECT_STATE.md` and `ROADMAP.md`.

## Planned capabilities

- Local music playback — MP3, FLAC, WAV, OGG
- Music library with album and artist views
- Playlists and favorites
- Playback queue and lyrics
- Equalizer and audio visualizer
- Customizable themes and bottom toolbar
- Windows media controls

## Current interface

The initial screen follows the reference design: a full-bleed cinematic backdrop, top navigation with search/clock/window controls, a horizontal album shelf, a large glass "now playing" card with a vinyl artwork tile, a compact now-playing card, and a utility dock with an animated visualizer. All data is presentational demo content in `src/data/demo.ts`.

## Prerequisites (Windows)

| Tool | Notes |
| --- | --- |
| Node.js 20+ and npm | Developed against Node 26 / npm 11 |
| Rust stable (MSVC toolchain) | Install via [rustup](https://rustup.rs) |
| Visual Studio Build Tools 2022 | C++ workload required by Rust on Windows |
| WebView2 Runtime | Preinstalled on Windows 11 |

## Getting started

```powershell
git clone <repo>
cd Seira
npm install
npm run tauri dev
```

`npm run tauri dev` starts the Vite dev server on port 1420 and launches the SEIRA desktop window. The first run compiles the Rust backend and may take a minute or two.

To run the UI in a plain browser without native APIs: `npm run dev` (Tauri commands fall back gracefully, though window controls will not work).

## Scripts

| Script | Purpose |
| --- | --- |
| `npm run tauri dev` | Launch the desktop app in development |
| `npm run dev` | Frontend-only Vite dev server |
| `npm run build` | TypeScript check + production frontend build |
| `npm run rust:check` | `cargo check` on `src-tauri` |
| `npm run check` | Frontend build + Rust check |
| `npm run rust:format` | Check Rust formatting |
| `npm run rust:clippy` | Lint Rust with Clippy (`-D warnings`) |
| `npm run tauri build` | Build the Windows installer/bundle |

## Project structure

```
src/                      React + TypeScript frontend
  components/             UI components (TopNav, AlbumShelf, PlayerCard, ...)
  data/                   Demo data for the initial shell
  hooks/                  Reusable React hooks
  services/               Tauri IPC boundary (ipc.ts)
  styles/                 Design tokens, global styles, app styles
  types/                  Shared TypeScript types
src-tauri/                Rust backend (Tauri 2)
  src/lib.rs              App bootstrap and commands
  capabilities/           Tauri permissions
  tauri.conf.json         Window and bundle configuration
```

## Documentation

- `AGENTS.md` — conventions and rules for contributors/AI agents
- `PROJECT_STATE.md` — current state, verification and known gaps
- `ROADMAP.md` — milestone plan
- `TASKS.md` — actionable task checklist
- `CHANGELOG.md` — release history
