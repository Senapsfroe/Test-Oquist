import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
const css = readFileSync('src/styles/global.css', 'utf8');
const rule = css.match(/\n\.cylinder-h \{[^}]*\}/)?.[0] ?? '';

describe('mobile cylinder bar', () => {
  it('has an opaque background so content does not show through', () => {
    expect(rule).toContain('background: var(--bg);');
    expect(rule).not.toContain('transparent');
  });
  it('spans the full screen width like a docked bar', () => {
    expect(rule).toContain('margin-inline: calc(50% - 50vw);');
    expect(rule).toContain('padding-inline: calc(50vw - 50%);');
  });
  it('is separated from the content below by a line', () => {
    expect(rule).toContain('border-bottom: var(--line);');
  });
  it('centres the cylinder drawing in the bar', () => {
    expect(css).toMatch(/\.cylinder-h svg \{[^}]*margin-inline: auto/);
  });
});
