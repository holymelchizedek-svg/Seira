const BARS = [
  10, 16, 8, 22, 30, 14, 24, 38, 20, 12, 28, 44, 26, 16, 34, 22, 10, 18, 30, 40, 24, 14,
  8, 20, 32, 46, 28, 16, 24, 36, 18, 12, 26, 34, 20, 10, 16, 28, 22, 14, 8, 18, 24, 12,
  30, 38, 20, 10, 16, 26, 14, 8, 22, 32, 18, 12, 24, 36, 20, 10,
];

/** Animated spectrum-style visualizer for the utility dock. */
export function Visualizer() {
  return (
    <div className="visualizer" aria-hidden="true">
      {BARS.map((height, index) => (
        <i
          key={index}
          style={{
            height: `${height}px`,
            animationDelay: `${(index % 12) * -0.12}s`,
            animationDuration: `${1.6 + (index % 5) * 0.18}s`,
          }}
        />
      ))}
    </div>
  );
}
