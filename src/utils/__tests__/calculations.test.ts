import { describe, it, expect } from 'vitest';
import { calculateBaseTarget, calculateWeatherBonus } from '../calculations';

describe('Water Calculations', () => {
  describe('calculateBaseTarget', () => {
    it('calculates 80% of 30mL per kg regardless of gender', () => {
      // 70kg * 30 * 0.8 = 1680
      expect(calculateBaseTarget(70, 'male')).toBe(1680);
      // 60kg * 30 * 0.8 = 1440
      expect(calculateBaseTarget(60, 'female')).toBe(1440);
    });

    it('returns 0 for zero or negative weight', () => {
      expect(calculateBaseTarget(0, 'male')).toBe(0);
      expect(calculateBaseTarget(-10, 'female')).toBe(0);
    });
  });

  describe('calculateWeatherBonus', () => {
    it('returns 300mL bonus if temperature is over 25', () => {
      expect(calculateWeatherBonus(26)).toBe(300);
      expect(calculateWeatherBonus(30)).toBe(300);
    });

    it('returns 0 bonus if temperature is 25 or below', () => {
      expect(calculateWeatherBonus(25)).toBe(0);
      expect(calculateWeatherBonus(20)).toBe(0);
    });
  });
});
