# Changelog

All notable changes to SEIRA are documented here. Format based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/); versions follow SemVer.

## [Unreleased]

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
