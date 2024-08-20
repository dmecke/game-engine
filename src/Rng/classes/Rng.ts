import {chance, choose, chooseMultiple, randomFloat, randomFloatBetween, randomInt, randomIntBetween, rng} from '../functions/rng';
import {RngData} from '../data/RngData';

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
}
