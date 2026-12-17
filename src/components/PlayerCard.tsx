import type { TrackPreview } from "../types/app";
import { VinylArt } from "./VinylArt";

interface PlayerCardProps {
  track: TrackPreview;
}

/**
 * Main glass player. Metadata sits on the left, the raised 190px artwork frame
 * on the right, the progress rail spans the full width beneath them and the
 * transport row runs along the bottom with the extra pills pinned right.
 */
export function PlayerCard({ track }: PlayerCardProps) {
  return (
    <section className="player-card glass-panel" aria-label="Now playing">
      <div className="player-info">
        <h2 className="player-title">{track.title}</h2>
        <p className="player-subtitle">{track.subtitle}</p>
        <p className="player-time">
          {track.elapsed} <span>/ {track.duration}</span>
        </p>
      </div>

      <div className="player-progress">
        <span className="progress-time">{track.elapsed}</span>
        <div
          className="progress-rail"
          role="slider"
          aria-label="Playback position"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={track.progress}
          tabIndex={0}
        >
          <div className="progress-value" style={{ width: `${track.progress}%` }}>
            <span className="progress-thumb" />
          </div>
        </div>
        <span className="progress-time">{track.duration}</span>
      </div>

      <div className="player-controls">
        <button type="button" className="control" aria-label="Shuffle">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M3 7h4l10 10h4M17 5l4 2-4 2M3 17h4l3-3M14 9l3-2h4M17 15l4 2-4 2" />
          </svg>
        </button>
        <button type="button" className="control" aria-label="Previous">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M7 5v14" />
            <path d="M19 5L8 12l11 7z" fill="currentColor" stroke="none" />
          </svg>
        </button>
        <button type="button" className="play-button" aria-label="Pause">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <rect x="8" y="6" width="3.4" height="12" rx="1" />
            <rect x="13.6" y="6" width="3.4" height="12" rx="1" />
          </svg>
        </button>
        <button type="button" className="control" aria-label="Next">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M17 5v14" />
            <path d="M5 5l11 7-11 7z" fill="currentColor" stroke="none" />
          </svg>
        </button>
        <button type="button" className="control" aria-label="Repeat">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M4 9V7a3 3 0 0 1 3-3h11M18 15v2a3 3 0 0 1-3 3H4M17 2l3 2-3 2M7 18l-3 2 3 2" />
          </svg>
        </button>

        <div className="player-volume">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M4 9v6h4l5 4V5L8 9H4z" />
            <path d="M16.5 8.5a5 5 0 0 1 0 7" />
          </svg>
          <div className="volume-rail">
            <div className="volume-value" />
            <span className="volume-thumb" />
          </div>
        </div>

        <div className="player-pills">
          <button type="button" className="pill">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M4 15l4-6 3 4 3-6 3 5 3-3" />
            </svg>
            <span className="pill-text">
              Hi-Res
              <small>Lossless</small>
            </span>
          </button>
          <button type="button" className="pill">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5 5h14M5 10h10M5 15h14M5 20h7" />
            </svg>
            Lyrics
          </button>
        </div>
      </div>

      <VinylArt />
    </section>
  );
}
