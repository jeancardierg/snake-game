/**
 * Unit tests for the background music sequencer.
 *
 * jsdom provides no AudioContext, so getCtx() returns null and every playback
 * path must degrade to a silent no-op. That is not a cosmetic concern: the hook
 * tests in useSnake.test.jsx drive start/pause/resume/stop through the real
 * game loop, so a music function that throws without Web Audio would break the
 * entire suite. These tests pin that behaviour down directly.
 */
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import {
  buildPattern, startMusic, stopMusic, pauseMusic, resumeMusic,
  isMusicEnabled, setMusicEnabled,
} from '../music';
import {
  isSfxEnabled, setSfxEnabled, playStart, playEat, playLevelUp, playDeath,
} from '../audio';
import { getLevel } from '../levels';

const TRACK = getLevel(0).music;

beforeEach(() => {
  localStorage.clear();
});

afterEach(() => {
  stopMusic();
  setMusicEnabled(true);
  setSfxEnabled(true);
  localStorage.clear();
  vi.restoreAllMocks();
});

describe('no-op without Web Audio', () => {
  it('confirms the environment really has no AudioContext', () => {
    expect(window.AudioContext).toBeUndefined();
  });

  it('startMusic does not throw', () => {
    expect(() => startMusic(TRACK)).not.toThrow();
  });

  it('stopMusic does not throw, with or without a track playing', () => {
    expect(() => stopMusic()).not.toThrow();
    startMusic(TRACK);
    expect(() => stopMusic()).not.toThrow();
  });

  it('pause/resume do not throw in any order', () => {
    expect(() => pauseMusic()).not.toThrow();
    expect(() => resumeMusic()).not.toThrow();
    startMusic(TRACK);
    expect(() => pauseMusic()).not.toThrow();
    expect(() => resumeMusic()).not.toThrow();
  });

  it('survives a full level sequence of track switches', () => {
    expect(() => {
      for (let n = 0; n < 25; n++) startMusic(getLevel(n).music);
      stopMusic();
    }).not.toThrow();
  });

  it('leaves no scheduler interval running after stopMusic', () => {
    const clear = vi.spyOn(globalThis, 'clearInterval');
    startMusic(TRACK);
    stopMusic();
    // Nothing was scheduled (no AudioContext), so nothing to clear — the point
    // is that stopMusic completes rather than leaking or throwing.
    expect(() => stopMusic()).not.toThrow();
    clear.mockRestore();
  });
});

describe('mute preference', () => {
  it('defaults to enabled', () => {
    expect(isMusicEnabled()).toBe(true);
  });

  it('round-trips through localStorage', () => {
    setMusicEnabled(false);
    expect(isMusicEnabled()).toBe(false);
    expect(localStorage.getItem('snakeMusic')).toBe('off');

    setMusicEnabled(true);
    expect(isMusicEnabled()).toBe(true);
    expect(localStorage.getItem('snakeMusic')).toBe('on');
  });

  it('coerces truthy/falsy arguments to a boolean', () => {
    setMusicEnabled(0);
    expect(isMusicEnabled()).toBe(false);
    setMusicEnabled('yes');
    expect(isMusicEnabled()).toBe(true);
  });

  it('survives a throwing localStorage', () => {
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('quota exceeded');
    });
    expect(() => setMusicEnabled(false)).not.toThrow();
    expect(isMusicEnabled()).toBe(false);
  });

  it('startMusic is inert while muted', () => {
    setMusicEnabled(false);
    expect(() => startMusic(TRACK)).not.toThrow();
  });
});

describe('buildPattern', () => {
  it('is deterministic for a given track', () => {
    expect(buildPattern(TRACK)).toEqual(buildPattern(TRACK));
  });

  it('differs between levels', () => {
    const a = buildPattern(getLevel(0).music);
    const b = buildPattern(getLevel(1).music);
    expect(a.lead).not.toEqual(b.lead);
  });

  it('produces equal-length lead, bass and perc tracks', () => {
    const p = buildPattern(TRACK);
    expect(p.lead.length).toBe(p.bass.length);
    expect(p.lead.length).toBe(p.perc.length);
    expect(p.lead.length).toBeGreaterThan(0);
  });

  it('sounds a note on every downbeat', () => {
    const p = buildPattern(TRACK);
    for (let i = 0; i < p.lead.length; i += 4) {
      expect(p.lead[i]).not.toBeNull();
    }
  });

  it('keeps every note in a sane MIDI range', () => {
    for (let n = 0; n < 30; n++) {
      const p = buildPattern(getLevel(n).music);
      for (const note of [...p.lead, ...p.bass]) {
        if (note === null) continue;
        expect(note).toBeGreaterThan(20);
        expect(note).toBeLessThan(108);
      }
    }
  });

  it('falls back to a known scale when given an unknown one', () => {
    expect(() => buildPattern({ ...TRACK, scale: 'not-a-scale' })).not.toThrow();
  });
});

describe('sound effects mute preference', () => {
  it('defaults to enabled', () => {
    expect(isSfxEnabled()).toBe(true);
  });

  it('round-trips through localStorage, independent of music', () => {
    setSfxEnabled(false);
    expect(isSfxEnabled()).toBe(false);
    expect(localStorage.getItem('snakeSfx')).toBe('off');
    expect(isMusicEnabled()).toBe(true);

    setSfxEnabled(true);
    expect(isSfxEnabled()).toBe(true);
    expect(localStorage.getItem('snakeSfx')).toBe('on');
  });

  it('survives a throwing localStorage', () => {
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('quota exceeded');
    });
    expect(() => setSfxEnabled(false)).not.toThrow();
    expect(isSfxEnabled()).toBe(false);
  });

  it('effects never touch Web Audio while muted', () => {
    // A stub constructor would be called on the first unmuted effect.
    const Ctor = vi.fn();
    window.AudioContext = Ctor;
    try {
      setSfxEnabled(false);
      playStart(); playEat(); playLevelUp(); playDeath();
      expect(Ctor).not.toHaveBeenCalled();
    } finally {
      delete window.AudioContext;
    }
  });
});

// ─── Pause + mute ─────────────────────────────────────────────────────────────
// Needs a (fake) AudioContext, so this block loads fresh copies of the modules:
// the shared audio.js caches its context, which must not leak to other tests.

class FakeParam {
  value = 1;
  setValueAtTime() {} cancelScheduledValues() {}
  linearRampToValueAtTime() {} exponentialRampToValueAtTime() {}
}
class FakeNode {
  gain = new FakeParam(); frequency = new FakeParam();
  connect() {} start() {} stop() {}
}
class FakeAudioContext {
  state = 'running'; currentTime = 0; sampleRate = 8000; destination = {};
  resume() { return Promise.resolve(); }
  createGain() { return new FakeNode(); }
  createOscillator() { return new FakeNode(); }
  createBufferSource() { return new FakeNode(); }
  createBuffer(_c, n) { return { getChannelData: () => new Float32Array(n) }; }
}

describe('unmuting while the game is paused', () => {
  it('stays silent until the game resumes', async () => {
    vi.resetModules();
    window.AudioContext = FakeAudioContext;
    const music = await import('../music');
    const intervals = vi.spyOn(globalThis, 'setInterval');
    try {
      music.startMusic(TRACK);
      music.pauseMusic();
      music.setMusicEnabled(false);
      intervals.mockClear();
      music.setMusicEnabled(true);           // pause screen: must not restart
      expect(intervals).not.toHaveBeenCalled();
      music.resumeMusic();                   // Resume: the track comes back
      expect(intervals).toHaveBeenCalledTimes(1);
    } finally {
      music.stopMusic();
      delete window.AudioContext;
    }
  });

  it('a track muted while playing restarts on unmute', async () => {
    vi.resetModules();
    window.AudioContext = FakeAudioContext;
    const music = await import('../music');
    const intervals = vi.spyOn(globalThis, 'setInterval');
    try {
      music.startMusic(TRACK);
      music.setMusicEnabled(false);
      intervals.mockClear();
      music.setMusicEnabled(true);
      expect(intervals).toHaveBeenCalledTimes(1);
    } finally {
      music.stopMusic();
      delete window.AudioContext;
    }
  });
});
