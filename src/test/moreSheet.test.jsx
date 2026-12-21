/**
 * Touch-screen bottom bar: one row (Pause, Reset, Customize, More) and the
 * More sheet that holds the other buttons. Desktop keeps the full bar.
 */
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, fireEvent, within } from '@testing-library/react';

vi.mock('../components/GameCanvas', () => ({ GameCanvas: () => <div data-testid="board" /> }));

const { default: App } = await import('../App');
const barButtons = () => [...document.querySelectorAll('.controls-hint > .ctrl-btn')].map((b) => b.textContent);

describe('bottom bar on touch screens', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.stubGlobal('matchMedia', (q) => ({ matches: q === '(pointer: coarse)', addEventListener() {}, removeEventListener() {} }));
  });
  afterEach(() => vi.unstubAllGlobals());

  it('shows one row, and More holds the rest', () => {
    render(<App />);
    expect(barButtons()).toEqual(['⏸ Pause', '↺ Reset', '🎨 Customize', '⚙ More']);

    fireEvent.click(screen.getByRole('button', { name: '⚙ More' }));
    const sheet = within(screen.getByRole('dialog'));
    expect(sheet.getByRole('button', { name: 'Mute music' })).toBeInTheDocument();
    expect(sheet.getByRole('button', { name: 'Mute sound effects' })).toBeInTheDocument();
    expect(sheet.getByRole('button', { name: 'Switch to 3D view' })).toBeInTheDocument();
    expect(sheet.getByRole('button', { name: 'Switch to wrap-around walls' })).toBeInTheDocument();
    expect(sheet.getByRole('button', { name: 'Turn autopilot on' })).toBeInTheDocument();

    fireEvent.click(sheet.getByRole('button', { name: 'Mute music' }));
    expect(sheet.getByRole('button', { name: 'Unmute music' })).toBeInTheDocument();

    fireEvent.keyDown(window, { key: 'Escape' });
    expect(screen.queryByRole('dialog')).toBeNull();
  });

  it('pauses a running game when More opens', () => {
    render(<App />);
    fireEvent.keyDown(window, { key: 'ArrowUp' });
    expect(barButtons()[0]).toBe('⏸ Pause');
    fireEvent.click(screen.getByRole('button', { name: '⚙ More' }));
    expect(barButtons()[0]).toBe('▶ Resume');
  });
});

describe('bottom bar on desktop', () => {
  beforeEach(() => localStorage.clear());

  it('keeps every button in the bar and has no More', () => {
    render(<App />);
    expect(screen.queryByRole('button', { name: '⚙ More' })).toBeNull();
    expect(screen.getByRole('button', { name: /mute music/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Turn autopilot on' })).toBeInTheDocument();
  });
});
