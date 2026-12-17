import type { AlbumPreview } from "../types/app";

interface AlbumShelfProps {
  albums: AlbumPreview[];
  selectedId: string;
  onSelect: (id: string) => void;
}

/**
 * Horizontally scrolling collection carousel. Every tile shows its collection
 * name beneath it; the selected tile is slightly enlarged with a brighter,
 * two-line caption including the artist.
 */
export function AlbumShelf({ albums, selectedId, onSelect }: AlbumShelfProps) {
  return (
    <section className="shelf" aria-label="Collections">
      <div className="shelf-row">
        {albums.map((album) => {
          const isSelected = album.id === selectedId;
          return (
            <div
              key={album.id}
              className={`album-item${isSelected ? " selected" : ""}`}
            >
              <button
                type="button"
                className="album-tile"
                onClick={() => onSelect(album.id)}
                aria-pressed={isSelected}
                title={`${album.title} — ${album.artist}`}
              >
                <span className={`album-cover ${album.coverClass}`}>
                  <span className="cover-label">{album.coverLabel}</span>
                  <span className="cover-sub">{album.coverSub}</span>
                </span>
              </button>

              <div className="album-caption">
                <span className="caption-title">{album.title}</span>
                <span className="caption-artist">— {album.artist}</span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
