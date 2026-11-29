import type Area from '../../Math/classes/Area';
import type Circle from '../../Math/classes/Circle';
import type Range from '../../Math/classes/Range';
import type { RngData } from '../data/RngData';
import Vector from '../../Math/classes/Vector';
import { chance, choose, chooseMultiple, getRandomPointInArea, randomFloat, randomFloatBetween, randomFloatInRange, randomInt, randomIntBetween, randomPointInCircle, rng } from '../functions/rng';

export default class Rng {
    static readonly instance = new Rng();

    readonly rng: RngData;

    private constructor() {
        this.rng = rng();
    }

    randomInt(max: number): number {
        return randomInt(this.rng, max);
    }

    randomFloat(max: number): number {
        return randomFloat(this.rng, max);
    }

    randomIntBetween(min: number, max: number): number {
        return randomIntBetween(this.rng, min, max);
    }

    randomFloatBetween(min: number, max: number): number {
        return randomFloatBetween(this.rng, min, max);
    }

    chance(amount: number): boolean {
        return chance(this.rng, amount);
    }

    choose<T>(array: T[]): T {
        return choose(this.rng, array);
    }

    chooseMultiple<T>(array: T[], amount: number): T[] {
        return chooseMultiple(this.rng, array, amount);
    }

    randomFloatInRange(range: Range): number {
        return randomFloatInRange(Rng.instance.rng, range);
    }

    randomPointInCircle(circle: Circle): Vector {
        return Vector.fromData(randomPointInCircle(Rng.instance.rng, circle));
    }

    randomPointInArea(area: Area): Vector {
        return Vector.fromData(getRandomPointInArea(Rng.instance.rng, area));
    }
}
