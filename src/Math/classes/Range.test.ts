import { describe, expect, it } from 'vitest';
import Range from './Range';

describe('range', () => {
    it('throws an error if min value is greater than max value', () => {
        expect(() => new Range(5, 3)).toThrowError('Min value of range must not be bigger than max value: 5 -> 3.');
    });

    it('clamps a value to the range', () => {
        const range = new Range(3, 5);

        expect(range.clamp(2)).toBe(3);
        expect(range.clamp(3)).toBe(3);
        expect(range.clamp(4)).toBe(4);
        expect(range.clamp(5)).toBe(5);
        expect(range.clamp(6)).toBe(5);
    });
});
