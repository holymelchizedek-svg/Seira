import { useClock } from "../hooks/useClock";
import { ipc } from "../services/ipc";
import type { MouseEvent } from "react";
import type { NavItem, ViewId } from "../types/app";

interface TopNavProps {
  items: NavItem[];
  active: ViewId;
  onNavigate: (id: ViewId) => void;
}

/** Horizontal primary navigation with search, volume, profile, clock and window controls. */
export function TopNav({ items, active, onNavigate }: TopNavProps) {
  const time = useClock();

  const handleDoubleClick = (event: MouseEvent<HTMLElement>) => {
    if (event.target === event.currentTarget) {
      ipc.toggleMaximize();
    }
  };

  return (
    <header className="topnav" data-tauri-drag-region onDoubleClick={handleDoubleClick}>
      <nav className="topnav-links" aria-label="Primary">
        {items.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`topnav-link${active === item.id ? " active" : ""}`}
            onClick={() => onNavigate(item.id)}
            aria-current={active === item.id ? "page" : undefined}
          >
            {item.label}
          </button>
        ))}
      </nav>

      <div className="topnav-tools">
        <button type="button" className="tool-button" aria-label="Search">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="11" cy="11" r="6.5" />
            <path d="M16 16l4.5 4.5" />
          </svg>
        </button>
        <button type="button" className="tool-button" aria-label="Volume">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M4 9v6h4l5 4V5L8 9H4z" />
            <path d="M16.5 8.5a5 5 0 0 1 0 7" />
          </svg>
        </button>

        <div className="avatar" title="SEIRA user">
          S<span className="avatar-dot" />
        </div>

        <span className="nav-divider" aria-hidden="true" />

        <span className="clock">{time}</span>

        <div className="window-controls">
          <button type="button" onClick={ipc.minimizeWindow} aria-label="Minimize window">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M6 12h12" />
            </svg>
          </button>
          <button type="button" onClick={ipc.toggleMaximize} aria-label="Maximize window">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <rect x="7" y="7" width="10" height="10" rx="1.5" />
            </svg>
          </button>
          <button type="button" className="close" onClick={ipc.closeWindow} aria-label="Close window">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M7 7l10 10M17 7L7 17" />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}
