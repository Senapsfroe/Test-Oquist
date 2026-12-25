import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';

const rules = () => readFileSync('public/_redirects', 'utf8').split('\n').map((l) => l.trim().split(/\s+/).join(' '));

describe('_redirects', () => {
  for (const r of ['/omoss /om-oss/ 301', '/butik /butik-lager/ 301', '/kontakta-oss /kontakt/ 301', '/cart /butik-lager/ 301', '/miljo /miljo/ 301']) {
    it(`contains ${r}`, () => expect(rules()).toContain(r));
  }
});
