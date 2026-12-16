/**
 * No WebGL (hardware acceleration off, blocked GPU): the crash screen says what
 * to do instead of showing three.js's raw "Error creating WebGL context.".
 * jsdom has no WebGL, so mounting the real GameCanvas reproduces it.
 */
import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { GameCanvas } from '../components/GameCanvas';
import { ErrorBoundary } from '../components/ErrorBoundary';

describe('GameCanvas without WebGL', () => {
  it('shows a plain "needs WebGL" message', () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    vi.spyOn(console, 'warn').mockImplementation(() => {});
    const ref = (current) => ({ current });
    render(
      <ErrorBoundary>
        <GameCanvas headIdxRef={ref(0)} snakeLenRef={ref(3)} foodRef={ref({ x: 0, y: 0 })}
          obstaclesRef={ref(null)} levelIndex={0} stateRef={ref('idle')} />
      </ErrorBoundary>,
    );
    expect(screen.getByText(/needs WebGL/)).toBeInTheDocument();
  });
});
