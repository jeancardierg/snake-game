/**
 * MoreSheet — touch-screen sheet for the bottom-bar buttons that don't fit on
 * one row (Music, SFX, 2D/3D, Walls/Wrap, Autopilot, Full screen) and the
 * iPhone Add to Home Screen tip. Desktop shows those buttons in the bar.
 *
 * Props:
 *   onClose   function — closes the sheet
 *   children  nodes    — the buttons, built once in App for both layouts
 */
import { useEffect } from 'react';

export function MoreSheet({ onClose, children }) {
  // Esc closes; game keys must not reach useSnake's window listener meanwhile
  // (same guard as HomeScreenHelp).
  useEffect(() => {
    const onKey = (e) => {
      e.stopImmediatePropagation();
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, [onClose]);

  return (
    <div
      className="ward-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="more-title"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
      onTouchStart={(e) => e.stopPropagation()}
      onTouchEnd={(e) => e.stopPropagation()}
    >
      <div className="home-help more-sheet">
        <h2 className="home-help-title" id="more-title">⚙ More</h2>
        <div className="more-sheet-btns">{children}</div>
        <button type="button" className="overlay-btn home-help-ok" onClick={onClose}>Done</button>
      </div>
    </div>
  );
}
