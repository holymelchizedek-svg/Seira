/** Shared application types. Keep domain models here as features are added. */

export interface AppInfo {
  name: string;
  version: string;
}

export type ViewId =
  | "music"
  | "media"
  | "library"
  | "playlists"
  | "discover"
  | "radio";

export interface NavItem {
  id: ViewId;
  label: string;
}

/** Demo album tile used by the initial interface. Replaced by library data later. */
export interface AlbumPreview {
  id: string;
  title: string;
  artist: string;
  coverClass: string;
  coverLabel: string;
  coverSub: string;
}

/** Demo track shape for the player card. Replaced by real metadata later. */
export interface TrackPreview {
  id: string;
  title: string;
  subtitle: string;
  duration: string;
  elapsed: string;
  progress: number;
}
