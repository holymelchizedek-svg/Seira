import type { AlbumPreview, NavItem, TrackPreview } from "../types/app";

/** Static demo content for the initial interface. Replaced by the real library. */

export const NAV_ITEMS: NavItem[] = [
  { id: "music", label: "Music" },
  { id: "media", label: "Media" },
  { id: "library", label: "Library" },
  { id: "playlists", label: "Playlists" },
  { id: "discover", label: "Discover" },
  { id: "radio", label: "Radio" },
];

export const ALBUMS: AlbumPreview[] = [
  {
    id: "seventh-heaven",
    title: "Seventh Heaven",
    artist: "Aeris Lune",
    coverClass: "cover-photo",
    coverLabel: "SEVENTH",
    coverSub: "HEAVEN",
  },
  {
    id: "play-memories",
    title: "Play Memories",
    artist: "Console Dreams",
    coverClass: "cover-console",
    coverLabel: "SEIRA",
    coverSub: "PLAY MEMORIES",
  },
  {
    id: "orchestral",
    title: "Orchestral Sessions",
    artist: "SEIRA Ensemble",
    coverClass: "cover-orchestral",
    coverLabel: "SEIRA",
    coverSub: "ORCHESTRAL",
  },
  {
    id: "ambient-shadows",
    title: "Ambient Shadows",
    artist: "Night Protocol",
    coverClass: "cover-shadows",
    coverLabel: "AMBIENT",
    coverSub: "SHADOWS",
  },
  {
    id: "neo-midgar",
    title: "Neo Midgar Sessions",
    artist: "Sector Seven",
    coverClass: "cover-midgar",
    coverLabel: "NEO MIDGAR",
    coverSub: "SESSIONS",
  },
  {
    id: "acoustic-nocturne",
    title: "Acoustic Nocturne",
    artist: "Luna Verse",
    coverClass: "cover-nocturne",
    coverLabel: "ACOUSTIC",
    coverSub: "NOCTURNE",
  },
  {
    id: "cyber-lounge",
    title: "Cyber Lounge",
    artist: "Static Bloom",
    coverClass: "cover-cyber",
    coverLabel: "CYBER",
    coverSub: "LOUNGE",
  },
  {
    id: "midnight-circuit",
    title: "Midnight Circuit",
    artist: "Neon Harbor",
    coverClass: "cover-circuit",
    coverLabel: "MIDNIGHT",
    coverSub: "CIRCUIT",
  },
  {
    id: "glass-horizon",
    title: "Glass Horizon",
    artist: "Avara",
    coverClass: "cover-horizon",
    coverLabel: "GLASS",
    coverSub: "HORIZON",
  },
  {
    id: "polar-static",
    title: "Polar Static",
    artist: "Sora Fields",
    coverClass: "cover-polar",
    coverLabel: "POLAR",
    coverSub: "STATIC",
  },
];

export const NOW_PLAYING: TrackPreview = {
  id: "seventh-heaven-retro",
  title: "Seventh Heaven (Retro-Ambient Mix)",
  subtitle: "SEIRA Sessions / Acoustic Collection",
  duration: "5:42",
  elapsed: "4:18",
  progress: 75,
};
