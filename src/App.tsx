import { useState } from "react";
import { TopNav } from "./components/TopNav";
import { AlbumShelf } from "./components/AlbumShelf";
import { PlayerCard } from "./components/PlayerCard";
import { NowPlayingCard } from "./components/NowPlayingCard";
import { UtilityDock } from "./components/UtilityDock";
import { ALBUMS, NAV_ITEMS, NOW_PLAYING } from "./data/demo";
import type { ViewId } from "./types/app";
import "./styles/app.css";

const VIEW_NOTES: Record<Exclude<ViewId, "music">, string> = {
  media: "Local audio and video files recognized on this PC will appear here.",
  library: "Your scanned tracks, folders and metadata will live here.",
  playlists: "Build and organize playlists, including smart collections.",
  discover: "Highlights from your local library, recently added and most played.",
  radio: "Internet radio stations and streams will be available here.",
};

function App() {
  const [view, setView] = useState<ViewId>("music");
  const [selectedAlbum, setSelectedAlbum] = useState(ALBUMS[0].id);

  return (
    <div className="app">
      <div className="backdrop" aria-hidden="true">
        <div className="backdrop-art" />
        <div className="backdrop-grain" />
      </div>

      <div className="frame">
        <TopNav items={NAV_ITEMS} active={view} onNavigate={setView} />

        <main className="stage">
          {view === "music" ? (
            <>
              <AlbumShelf
                albums={ALBUMS}
                selectedId={selectedAlbum}
                onSelect={setSelectedAlbum}
              />
              <div className="stage-player">
                <PlayerCard track={NOW_PLAYING} />
              </div>
            </>
          ) : (
            <section className="placeholder glass-panel">
              <span className="placeholder-tag">COMING NEXT</span>
              <h2>{NAV_ITEMS.find((item) => item.id === view)?.label}</h2>
              <p>{VIEW_NOTES[view]}</p>
            </section>
          )}
        </main>

        <div className="bottom-row">
          <NowPlayingCard track={NOW_PLAYING} />
          <UtilityDock />
        </div>
      </div>
    </div>
  );
}

export default App;
