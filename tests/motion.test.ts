import { describe, it, expect } from 'vitest';
import { shouldAnimate } from '../src/scripts/motion';

describe('shouldAnimate', () => {
  it('returns false when user prefers reduced motion', () => {
    expect(shouldAnimate({ matches: true })).toBe(false);
  });
  it('returns true otherwise', () => {
    expect(shouldAnimate({ matches: false })).toBe(true);
  });
});
