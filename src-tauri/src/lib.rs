//! SEIRA backend library.
//!
//! This crate owns the native side of the application. Feature modules will be
//! added here incrementally as the music player grows (library scanning,
//! metadata, SQLite persistence, playback integration, Windows media controls).
//! For now it exposes only the shell bootstrap and a small health-check command
//! used to verify that the frontend can talk to Rust.

use tauri::{Manager, WebviewWindow};

/// Returns basic application information.
///
/// The frontend uses this as a smoke test for the Tauri IPC bridge.
#[tauri::command]
fn app_info() -> serde_json::Value {
    serde_json::json!({
        "name": "SEIRA",
        "version": env!("CARGO_PKG_VERSION"),
    })
}

/// Minimizes the main window. Used by the custom titlebar until native
/// decorations are re-enabled.
#[tauri::command]
fn minimize_window(window: WebviewWindow) {
    let _ = window.minimize();
}

/// Toggles between maximized and normal window state.
#[tauri::command]
fn toggle_maximize(window: WebviewWindow) {
    let _ = window.set_fullscreen(!window.is_fullscreen().unwrap_or(false));
}

/// Closes the main window and therefore the application.
#[tauri::command]
fn close_window(window: WebviewWindow) {
    let _ = window.close();
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_opener::init())
        .invoke_handler(tauri::generate_handler![
            app_info,
            minimize_window,
            toggle_maximize,
            close_window
        ])
        .setup(|app| {
            if let Some(window) = app.get_webview_window("main") {
                let _ = window.show();
                let _ = window.set_focus();
            }
            Ok(())
        })
        .run(tauri::generate_context!())
        .expect("error while running SEIRA");
}
