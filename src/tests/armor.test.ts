import { describe, expect, it } from 'vitest';
import { lineOfSightThicknessMm, obliquityDeg } from '@/game/combat/armor';

describe('armour geometry', () => {
  it('returns plate thickness at 0 degrees', () => {
    expect(lineOfSightThicknessMm(100, 0)).toBeCloseTo(100);
  });
  it('doubles thickness at 60 degrees', () => {
    expect(lineOfSightThicknessMm(100, 60)).toBeCloseTo(200);
  });
  it('treats grazing angles as unpenetrable', () => {
    expect(lineOfSightThicknessMm(100, 90)).toBe(Infinity);
  });
  it('computes obliquity from direction and normal', () => {
    expect(obliquityDeg({ x: 0, y: 0, z: -1 }, { x: 0, y: 0, z: 1 })).toBeCloseTo(0);
    expect(obliquityDeg({ x: 0, y: -Math.SQRT1_2, z: -Math.SQRT1_2 }, { x: 0, y: 0, z: 1 })).toBeCloseTo(45);
  });
});
