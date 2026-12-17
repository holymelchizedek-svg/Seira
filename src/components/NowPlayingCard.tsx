import type { TrackPreview } from "../types/app";

interface NowPlayingCardProps {
  track: TrackPreview;
}

/** Compact bottom-left card summarizing the current track. */
export function NowPlayingCard({ track }: NowPlayingCardProps) {
  return (
    <aside className="mini-player glass-panel" aria-label="Now playing summary">
      <div className="mini-art" aria-hidden="true">
        <div className="mini-disc" />
      </div>
      <div className="mini-meta">
        <span className="mini-label">Now Playing:</span>
        <strong>{track.title}</strong>
        <span className="mini-sub">{track.subtitle}</span>
      </div>
      <button type="button" className="tool-button" aria-label="Mute">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M4 9v6h4l5 4V5L8 9H4z" />
          <path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a9 9 0 0 1 0 12" />
        </svg>
      </button>
    </aside>
  );
}
