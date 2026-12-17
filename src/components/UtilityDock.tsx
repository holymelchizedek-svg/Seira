import { Visualizer } from "./Visualizer";

interface DockItem {
  id: string;
  label: string;
  icon: React.ReactNode;
}

const ICON_PROPS = {
  viewBox: "0 0 24 24",
  "aria-hidden": true,
} as const;

const DOCK_ITEMS: DockItem[] = [
  {
    id: "queue",
    label: "Queue",
    icon: (
      <svg {...ICON_PROPS}>
        <path d="M4 6h11M4 11h11M4 16h6M15 13l6 3-6 3z" />
      </svg>
    ),
  },
  {
    id: "equalizer",
    label: "Equalizer",
    icon: (
      <svg {...ICON_PROPS}>
        <path d="M5 20V9M12 20V4M19 20v-7M2 9h6M9 4h6M16 13h6" />
      </svg>
    ),
  },
  {
    id: "visualizer",
    label: "Visualizer",
    icon: (
      <svg {...ICON_PROPS}>
        <path d="M4 14v-4M8 18V6M12 21V3M16 16V8M20 13v-2" />
      </svg>
    ),
  },
  {
    id: "devices",
    label: "Sound Devices",
    icon: (
      <svg {...ICON_PROPS}>
        <rect x="7" y="3" width="10" height="18" rx="2.5" />
        <path d="M11 18h2" />
      </svg>
    ),
  },
  {
    id: "volume",
    label: "Volume",
    icon: (
      <svg {...ICON_PROPS}>
        <path d="M4 9v6h4l5 4V5L8 9H4z" />
        <path d="M16.5 8.5a5 5 0 0 1 0 7" />
      </svg>
    ),
  },
  {
    id: "sleep",
    label: "Sleep Timer",
    icon: (
      <svg {...ICON_PROPS}>
        <circle cx="12" cy="13" r="7" />
        <path d="M12 10v3l2 2M9 2h6" />
      </svg>
    ),
  },
  {
    id: "favorites",
    label: "Favorites",
    icon: (
      <svg {...ICON_PROPS}>
        <path d="M12 20s-7-4.3-7-9.5A3.8 3.8 0 0 1 12 8a3.8 3.8 0 0 1 7 2.5C19 15.7 12 20 12 20z" />
      </svg>
    ),
  },
  {
    id: "headphones",
    label: "Headphones",
    icon: (
      <svg {...ICON_PROPS}>
        <path d="M4 14v-2a8 8 0 0 1 16 0v2" />
        <rect x="3" y="14" width="4" height="6" rx="1.5" />
        <rect x="17" y="14" width="4" height="6" rx="1.5" />
      </svg>
    ),
  },
  {
    id: "power",
    label: "Power",
    icon: (
      <svg {...ICON_PROPS}>
        <path d="M12 3v8M6.5 6.5a7 7 0 1 0 11 0" />
      </svg>
    ),
  },
];

/**
 * Unified bottom-right HUD: the control bar and the visualizer live inside a
 * single glass panel that extends to the bottom edge of the window.
 */
export function UtilityDock() {
  return (
    <section className="hud glass-panel" aria-label="Player utilities and visualizer">
      <nav className="hud-controls" aria-label="Player utilities">
        {DOCK_ITEMS.map((item) => (
          <button key={item.id} type="button" className="dock-item">
            {item.icon}
            <span>{item.label}</span>
          </button>
        ))}
      </nav>
      <div className="hud-visualizer">
        <Visualizer />
      </div>
    </section>
  );
}
