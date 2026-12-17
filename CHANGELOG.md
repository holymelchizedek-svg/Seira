# Changelog

All notable changes to SEIRA are documented here. Format based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/); versions follow SemVer.

## [Unreleased]

### Changed

- Redesigned the shell layout to match the target reference composition while keeping the dark glassmorphism theme and CSS backdrop.
- Top navigation: larger type and wider spacing, new order **Music, Media, Library, Playlists, Discover, Radio**; **Radio** is now a functional placeholder view, and the old Albums placeholder left the nav.
- Collection shelf: right-aligned to the content column, 10 demo albums, horizontal scrolling with edge bleed, captions beneath every tile, and a selected tile scaled ~9% with a bright ring and two-line title/artist caption.
- Player card: wider, shorter vertical rhythm, 32px bold title, 15.5px subtitle, longer progress rail with timestamps at both ends, wider transport spacing, and 190px artwork on the right protruding 22px above the card.
- Now Playing widget: wider card, 62px thumbnail, larger title, and volume control pinned to the far right.
- Unified bottom-right HUD: all 9 controls (Queue, Equalizer, Visualizer, Sound Devices, Volume, Sleep Timer, Favorites, Headphones, Power) evenly distributed above an integrated 120-bar animated visualizer in one glass panel flush with the bottom edge.
- Responsive tuning for viewports below 1240px/1080px wide and 730px tall; verified at 1024×680, 1344×756 and ~1920×1080.

### Fixed

- Export `core:window:allow-start-dragging` capability so dragging the frameless window from the header no longer fails with `window.start_dragging not allowed`.
- Header double-click now toggles maximize only when the header itself is the click target (not nav buttons or tools).

## [0.1.0] — 2026-12-17

### Added

- Tauri 2 + React 19 + TypeScript + Vite foundation.
- Rust backend crate `seira` (`seira_lib`) with commands: `app_info`, `minimize_window`, `toggle_maximize`, `close_window`.
- Frameless 1280×800 window (min 1024×680) titled **SEIRA** with custom window controls in the top navigation.
- Dark glassmorphism home interface: atmospheric CSS backdrop, top navigation with live clock, horizontally scrolling album shelf, large glass player card with silver vinyl artwork and waveform, compact bottom-left now-playing card, and bottom-right utility dock with animated visualizer.
- Placeholder views for Library, Albums, Playlists and Discover sections.
- Frontend module structure: `components/`, `data/`, `hooks/`, `services/`, `styles/`, `types/`.
- Design tokens in `src/styles/tokens.css` and shared glass surfaces.
- Documentation: `AGENTS.md`, `README.md`, `PROJECT_STATE.md`, `ROADMAP.md`, `TASKS.md`, `CHANGELOG.md`.
- npm scripts for checks: `check`, `rust:check`, `rust:format`, `rust:clippy`.

### Notes

- No audio playback, library scanning or persistence yet; interface uses demo data from `src/data/demo.ts`.
- Background is rendered with CSS gradients and grain because image generation was unavailable; replace with final artwork later if desired.
