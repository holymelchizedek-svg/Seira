import { invoke } from "@tauri-apps/api/core";
import type { AppInfo } from "../types/app";

/** Thin wrapper around Tauri commands so components never call `invoke` directly. */
export const ipc = {
  appInfo: () => invoke<AppInfo>("app_info"),
  minimizeWindow: () => invoke<void>("minimize_window"),
  toggleMaximize: () => invoke<void>("toggle_maximize"),
  closeWindow: () => invoke<void>("close_window"),
};
