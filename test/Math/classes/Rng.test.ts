import Area from '../../../src/Math/classes/Area';
import Circle from '../../../src/Math/classes/Circle';
import Range from '../../../src/Math/classes/Range';
import Rng from '../../../src/Rng/classes/Rng';
import Vector from '../../../src/Math/classes/Vector';

describe('Rng', () => {
    it('should create a new instance of Rng', () => {
        expect(Rng.instance).toBeInstanceOf(Rng);
    });

    it('should return a random integer between 0 and the max value', () => {
        const max = 10;

        for (let i = 0; i < 10; i++) {
            const result = Rng.instance.randomInt(max);

            expect(result).toBeLessThanOrEqual(max);
            expect(result).toBeGreaterThanOrEqual(0);
            expect(result).toEqual(Math.floor(result));
        }
    });

    it('should return a random float between 0 and the max vlaue', () => {
        const max = 10.0;

        for (let i = 0; i < 10; i++) {
            const result = Rng.instance.randomFloat(max);

            expect(result).toBeGreaterThanOrEqual(0);
            expect(result).toBeLessThan(max);
        }
    });

    it('should return a random integer between the given min and max values', () => {
        const min = 1;
        const max = 3;
        const amounts = [];
        amounts[1] = 0;
        amounts[2] = 0;
        amounts[3] = 0;
        const loops = 10000;

        for (let i = 0; i < loops; i++) {
            const result = Rng.instance.randomIntBetween(min, max);
            amounts[result]++;

            expect(result).toBeGreaterThanOrEqual(min);
            expect(result).toBeLessThanOrEqual(max);
            expect(result).toEqual(Math.floor(result));
        }

        expect(amounts[1] / loops).toBeCloseTo(1 / 3, 1);
        expect(amounts[2] / loops).toBeCloseTo(1 / 3, 1);
        expect(amounts[3] / loops).toBeCloseTo(1 / 3, 1);
    });

    it('should return a random float between the given min and max values', () => {
        const min = 1.0;
        const max = 10.0;

        for (let i = 0; i < 10; i++) {
            const result = Rng.instance.randomFloatBetween(min, max);

            expect(result).toBeGreaterThanOrEqual(min);
            expect(result).toBeLessThanOrEqual(max);
        }
    });

    describe('chance', () => {
        it('has chance method that returns a boolean', () => {
            const result = Rng.instance.chance(50);

            expect(typeof result).toBe('boolean');
        });

        it('has returns true for a chance of 100', () => {
            const result = Rng.instance.chance(100);

            expect(result).toBe(true);
        });

        it('has returns false for a chance of 0', () => {
            const result = Rng.instance.chance(0);

            expect(result).toBe(false);
        });
    });

    it('returns a random element from an array', () => {
        const result = Rng.instance.choose(['apple', 'banana', 'orange']);
        expect(['apple', 'banana', 'orange']).toContain(result);
    });

    it('returns multiple random elements from an array', () => {
        const result = Rng.instance.chooseMultiple(['apple', 'banana', 'orange'], 2);
        expect(result).toHaveLength(2);
        expect(['apple', 'banana', 'orange']).toContain(result[0]);
        expect(['apple', 'banana', 'orange']).toContain(result[1]);
        expect(result[0]).not.toEqual(result[1]);
    });

    it('generates a random float in a range', () => {
        const range = new Range(3, 5);

        for (let i = 0; i < 10; i++) {
            const randomFloat = Rng.instance.randomFloatInRange(range);

            expect(randomFloat).toBeGreaterThanOrEqual(range.min);
            expect(randomFloat).toBeLessThanOrEqual(range.max);
        }
    });

    it('generates a random point within a circle\'s its radius', () => {
        const circle = new Circle(new Vector(0, 0), 5);

        for (let i = 0; i < 10; i++) {
            const randomPoint = Rng.instance.randomPointInCircle(circle);

            expect(circle.contains(randomPoint)).toBe(true);
        }
    });

    it('should return a random point inside an area', () => {
        const area = new Area(new Vector(10, 10), new Vector(20, 20));
        for (let i = 0; i < 10; i++) {
            const point = Rng.instance.randomPointInArea(area);

            expect(point.x).toBeGreaterThanOrEqual(area.position.x);
            expect(point.x).toBeLessThanOrEqual(area.position.x + area.size.x - 1);
            expect(point.y).toBeGreaterThanOrEqual(area.position.y);
            expect(point.y).toBeLessThanOrEqual(area.position.y + area.size.y - 1);
        }
    });
});
