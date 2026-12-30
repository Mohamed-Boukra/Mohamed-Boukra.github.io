import { describe, it, expect } from 'vitest';
import {
  validateAllData,
  getEntries,
  getResolvedEntries,
  computeHeroStats,
  fileExistsInPublic,
} from '../../lib/data';
import { FORBIDDEN_TERMS, PLAIN_PHONE } from '../schema';

describe('Portfolio data integrity & EN/FR parity', () => {
  it('passes all schema, parity, evidence, and forbidden-term checks', () => {
    const errors = validateAllData();
    expect(errors).toEqual([]);
  });

  it('excludes needs-details entries from public resolved entries', () => {
    const publicEn = getResolvedEntries('en');
    const publicFr = getResolvedEntries('fr');
    expect(publicEn.some((e) => e.status === 'needs-details')).toBe(false);
    expect(publicFr.some((e) => e.status === 'needs-details')).toBe(false);
    expect(publicEn.length).toBe(publicFr.length);
  });

  it('excludes forbidden terms and plain-text phone numbers', () => {
    const all = JSON.stringify(getEntries()).toLowerCase();
    for (const term of FORBIDDEN_TERMS) expect(all).not.toContain(term);
    expect(all).not.toMatch(PLAIN_PHONE);
    expect(fileExistsInPublic('certs/Boukra Mohamed.png')).toBe(false);
  });

  it('computes hero stats from verified entries only', () => {
    const stats = computeHeroStats(new Date('2026-12-01T00:00:00Z'));
    expect(stats.certsCount).toBe(12);
    expect(stats.rolesCount).toBeGreaterThanOrEqual(6);
    expect(stats.yearsActive).toBe(3);
    expect(stats.editionsServed).toBeGreaterThanOrEqual(3);
  });
});
