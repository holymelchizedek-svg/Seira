import type { AlbumPreview } from "../types/app";

interface AlbumShelfProps {
  albums: AlbumPreview[];
  selectedId: string;
  onSelect: (id: string) => void;
}

/** Horizontally scrolling album tiles with the selected album caption below. */
export function AlbumShelf({ albums, selectedId, onSelect }: AlbumShelfProps) {
  const selected = albums.find((album) => album.id === selectedId) ?? albums[0];

  return (
    <section className="shelf" aria-label="Albums">
      <div className="shelf-row">
        {albums.map((album) => {
          const isSelected = album.id === selected.id;
          return (
            <button
              key={album.id}
              type="button"
              className={`album-tile${isSelected ? " selected" : ""}`}
              onClick={() => onSelect(album.id)}
              aria-pressed={isSelected}
              title={`${album.title} — ${album.artist}`}
            >
              <span className={`album-cover ${album.coverClass}`}>
                <span className="cover-label">{album.coverLabel}</span>
                <span className="cover-sub">{album.coverSub}</span>
              </span>
            </button>
          );
        })}
      </div>

      <p className="shelf-caption">
        {selected.title}
        <span> — {selected.artist}</span>
      </p>
    </section>
  );
}
