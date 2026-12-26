import { describe, it, expect } from 'vitest';
import { business } from '../src/data/schema';

describe('business schema', () => {
  it('lists the valid ISO 14001 certification', () => {
    expect(business.hasCredential).toEqual(expect.objectContaining({ name: 'ISO 14001', credentialCategory: 'certification' }));
  });
});

describe('social profile', () => {
  it('links the Facebook page in the business schema', () => {
    expect(business.sameAs).toContain('https://www.facebook.com/maskinochindustriteknik/');
  });
});
