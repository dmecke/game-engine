import { describe, expect, it } from 'vitest';
import Circle from './Circle';
import Vector from './Vector';

describe('circle', () => {
    it('has a diameter equal to twice its radius', () => {
        const circle = new Circle(new Vector(0, 0), 5);

        expect(circle.diameter).toBe(10);
    });

    it('contains a position within its radius', () => {
        const circle = new Circle(new Vector(0, 0), 5);

        expect(circle.contains(new Vector(0, 0))).toBe(true);
        expect(circle.contains(new Vector(2, 2))).toBe(true);
        expect(circle.contains(new Vector(5, 5))).toBe(false);
        expect(circle.contains(new Vector(-5, -5))).toBe(false);
    });
});
