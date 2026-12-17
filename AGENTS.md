# AGENTS.md — Working on SEIRA

Guidance for AI coding agents and contributors working in this repository.

## Project summary

SEIRA is a local-first Windows desktop music player built with **Tauri 2**, **React**, **TypeScript**, **Vite**, **Rust**, and (planned) **SQLite**. It targets local audio playback of MP3, FLAC, WAV and OGG files with a library, albums, artists, playlists, favorites, queue, lyrics, equalizer, visualizer, themes, a customizable bottom toolbar, and Windows media controls.

Current phase: **foundation / shell** (v0.1.0). The interface is a static-presentational dark glassmorphism shell backed by demo data. No audio or persistence is implemented yet.

## Read these first

1. `PROJECT_STATE.md` — what exists and what is intentionally missing
2. `ROADMAP.md` — milestone order
3. `TASKS.md` — granular checklist of near-term work
4. `CHANGELOG.md` — what changed per version

## Commands

```powershell
npm install                 # install frontend dependencies
npm run dev                 # Vite dev server only (browser, no native APIs)
npm run tauri dev           # launch the desktop app (recommended for testing)
npm run build               # TypeScript check + Vite production build
npm run rust:check          # cargo check for src-tauri
npm run check               # frontend build + Rust check
npm run rust:format         # cargo fmt --check
npm run rust:clippy         # cargo clippy -D warnings
npm run tauri build         # production bundle (installer)
```

Prerequisites on Windows: Node.js + npm, Rust stable (MSVC toolchain), Visual Studio Build Tools with the C++ workload, and WebView2 Runtime (preinstalled on Windows 11).

## Repository layout

```
src/                      React frontend
  components/             Presentational UI components (no IPC calls)
  data/                   Demo/static data (replace with real data sources)
  hooks/                  Reusable React hooks
  services/               Thin boundary over Tauri `invoke` (ipc.ts)
  styles/                 tokens.css (design tokens), global.css, app.css
  types/                  Shared TypeScript types
src-tauri/                Rust backend
  src/lib.rs              App bootstrap + Tauri commands
  src/main.rs             Release entry point
  capabilities/           Tauri permission capabilities
  tauri.conf.json         Window, bundle, build configuration
```

## Architecture rules

- **Frontend never calls `invoke` directly.** Add commands to `src/services/ipc.ts` and call that from components/hooks.
- **Components are presentational.** Data fetching and state live in hooks/services; currently demo state lives in `App.tsx` and `src/data/`.
- **Rust owns native concerns**: file scanning, metadata parsing, SQLite, audio integration, Windows APIs. Keep commands small and delegate to feature modules under `src-tauri/src/` as modules are added.
- **Design tokens**: use CSS variables from `src/styles/tokens.css`. Do not hard-code new colors outside `app.css` unless adding a token first.
- **Glass surfaces**: reuse `.glass-panel` instead of duplicating blur/border/shadow styles.
- **No advanced features before their milestone.** Follow `ROADMAP.md` order.

## Testing expectations

- Never claim something works without running it.
- Frontend change: `npm run build` must pass (TypeScript strict mode + unused checks).
- Rust change: `npm run rust:check` (and `rust:clippy` / `rust:format` where practical) must pass.
- Desktop launch change: run `npm run tauri dev`, confirm the SEIRA window appears, and check the dev log for errors.
- Mark completed items in `TASKS.md` and record the change in `CHANGELOG.md`.

## Guardrails

- Do not delete or overwrite user work without checking. Confirm before destructive changes.
- Do not add heavy dependencies without documenting why.
- Keep the app offline-capable: do not rely on remote fonts, images, or CDNs.
- Keep the frameless window usable: dragging relies on `data-tauri-drag-region`; window controls are custom in `TopNav`.
