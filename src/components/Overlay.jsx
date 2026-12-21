/**
 * Overlay — full-canvas panel shown when the game is not actively running,
 * plus a transient level-up banner shown *during* play.
 *
 * Renders a semi-transparent screen with state-specific content:
 *
 *   idle   → Title + level identifier + how to play (goal, danger, how to start)
 *   paused → "PAUSED" title + Resume and Customize buttons
 *   dead   → "GAME OVER" + final score + level reached + Play Again button
 *
 * While state === 'running' the component renders nothing, unless `banner` is
 * set — then it renders only the level-up banner, which is click-through
 * (pointer-events: none) so it never interferes with play.
 *
 * Props:
 *   state       string    — 'idle' | 'running' | 'paused' | 'dead'
 *   score       number    — current/final score (shown on game over screen)
 *   levelIndex  number    — level at time of death (shown on game over screen)
 *   banner      object    — level descriptor to announce, or null
 *   onReset     function  — called when "Play Again" is clicked
 *   onPause     function  — called when "Resume" is clicked
 *   onCustomize function  — opens the Customize menu (button hidden if absent)
 *   assisted    boolean   — autopilot steered this run (game over notes best wasn't saved)
 *   touch       boolean   — touch device: hints name swipes / buttons, not keys
 *   wrap        boolean   — wrap-around mode (edges are safe)
 *   turn        boolean   — turn steering (Chase cam): left / right only
 *   tip         node      — shown at the bottom of the start screen (iPhone Add to Home Screen tip)
 */
import { getLevel } from '../levels';
import { startHint } from '../hints';

/** Transient "LEVEL 07 · EMBERFALL" announcement, click-through by design. */
function LevelBanner({ level }) {
  return (
    <div className="overlay-banner" aria-live="polite">
      <span className="overlay-banner-kicker">LEVEL UP</span>
      <span className="overlay-banner-title" style={{ color: level.color }}>
        {level.title}
      </span>
    </div>
  );
}

export function Overlay({ state, score, levelIndex, banner, onReset, onPause, onCustomize, assisted, touch = false, wrap = false, turn = false, tip = null }) {
  // During active play, render nothing but the level-up banner (if any) — the
  // canvas must stay visible and interactive.
  if (state === 'running') {
    return banner ? <LevelBanner level={banner} /> : null;
  }

  const level = getLevel(levelIndex);

  if (state === 'idle') {
    return (
      <div className="overlay">
        <h1 className="overlay-title">SNAKE</h1>
        <p className="overlay-level-id" style={{ color: level.color }}>{level.title}</p>
        <ul className="overlay-howto">
          <li><span aria-hidden="true">🍎</span> Eat food to grow</li>
          <li><span aria-hidden="true">💥</span> {wrap ? 'Edges wrap. Don’t hit yourself' : 'Don’t hit walls or yourself'}</li>
        </ul>
        <p className="overlay-hint overlay-start" style={{ color: level.color }}>{startHint({ touch, turn })}</p>
        <p className="overlay-hint small">{touch ? 'Pause anytime with ⏸' : 'P to pause'}</p>
        {tip}
      </div>
    );
  }

  if (state === 'paused') {
    return (
      <div className="overlay">
        <h2 className="overlay-title">PAUSED</h2>
        <p className="overlay-level-id" style={{ color: level.color }}>{level.title}</p>
        <button className="overlay-btn" onClick={onPause} style={{ background: level.color }}>Resume</button>
        {onCustomize && (
          <button className="overlay-btn overlay-btn-ghost" onClick={onCustomize}>Customize</button>
        )}
      </div>
    );
  }

  if (state === 'dead') {
    return (
      <div className="overlay">
        <h2 className="overlay-title" style={{ color: '#ff4757' }}>GAME OVER</h2>
        <p className="overlay-score">
          Score: <span style={{ color: level.color }}>{score}</span>
        </p>
        <p className="overlay-level-id" style={{ color: level.color }}>{level.title}</p>
        {assisted && <p className="overlay-hint small">🤖 Autopilot run · best score not saved</p>}
        <button className="overlay-btn" onClick={onReset} style={{ background: level.color }}>Play Again</button>
        {!touch && <p className="overlay-hint small">or press Enter / Space</p>}
      </div>
    );
  }

  return null;
}
