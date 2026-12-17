const WAVEFORM = [
  6, 10, 16, 22, 14, 26, 34, 20, 12, 18, 28, 38, 24, 16, 10, 22, 30, 18, 12, 8, 14, 20,
  26, 16, 10, 20, 32, 40, 26, 18, 10, 16, 24, 14, 8, 12, 18, 10, 6,
];

/** Square album artwork for the player: a metallic-silver record with waveform. */
export function VinylArt() {
  return (
    <div className="vinyl-art" aria-hidden="true">
      <div className="vinyl-disc">
        <div className="vinyl-sheen" />
        <div className="vinyl-label">
          <span className="vinyl-hole" />
        </div>
      </div>
      <div className="vinyl-waveform">
        {WAVEFORM.map((height, index) => (
          <i key={index} style={{ height: `${height}px` }} />
        ))}
      </div>
    </div>
  );
}
