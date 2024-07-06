import {RngData} from '../data/RngData';

// eslint-disable-next-line @typescript-eslint/no-var-requires
const seedrandom = require('seedrandom');

export function rng(): RngData {
    return {
        seed: seedrandom(Math.random().toString())
    };
}

export function randomInt(rng: RngData, max: number): number {
    return Math.floor(rng.seed() * max);
}

export function randomFloat(rng: RngData, max: number): number {
    return rng.seed() * max;
}

export function randomIntBetween(rng: RngData, min: number, max: number): number {
    return Math.floor(rng.seed() * (max - min + 1)) + min;
}

export function randomFloatBetween(rng: RngData, min: number, max: number): number {
    return rng.seed() * (max - min) + min;
}

export function chance(rng: RngData, amount: number): boolean {
    return amount > randomFloat(rng, 100);
}

export function choose<T>(rng: RngData, array: T[]): T {
    return array[randomInt(rng, array.length)];
}

export function chooseMultiple<T>(rng: RngData, array: T[], amount: number): T[] {
    const result: T[] = new Array(amount);
    let length = array.length;
    const taken = new Array(length);

    while (amount--) {
        const x = randomInt(rng, length);
        result[amount] = array[x in taken ? taken[x] : x];
        taken[x] = --length in taken ? taken[length] : length;
    }

    return result;
}
