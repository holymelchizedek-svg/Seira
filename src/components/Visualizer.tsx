const BAR_COUNT = 120;

/** Deterministic pseudo-random heights shaped into a soft centre-weighted envelope. */
const BARS = Array.from({ length: BAR_COUNT }, (_, index) => {
  const seed = Math.sin((index + 1) * 12.9898) * 43758.5453;
  const rnd = seed - Math.floor(seed);
  const envelope =
    0.5 + 0.5 * Math.sin(Math.PI * (index / (BAR_COUNT - 1)));
  const ripple =
    0.6 + 0.4 * (0.5 + 0.5 * Math.sin(index / 3.2 + Math.sin(index / 11)));
  const height = 6 + rnd * 16 * envelope * ripple + envelope * 10;
  return Math.min(32, Math.max(4, Math.round(height)));
});

/** Wide animated spectrum-style visualizer embedded in the HUD's lower section. */
export function Visualizer() {
  return (
    <div className="visualizer" aria-hidden="true">
      {BARS.map((height, index) => (
        <i
          key={index}
          style={{
            height: `${height}px`,
            animationDelay: `${-((index % 14) * 0.1)}s`,
            animationDuration: `${1.15 + (index % 7) * 0.13}s`,
          }}
        />
      ))}
    </div>
  );
}
