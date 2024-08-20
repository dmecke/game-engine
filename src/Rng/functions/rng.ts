import {addX, addY, vec} from '../../Math/functions/vector';
import {AreaData} from '../../Math/data/AreaData';
import {CircleData} from '../../Math/data/CircleData';
import {RangeData} from '../../Math/data/RangeData';
import {RngData} from '../data/RngData';
import {VectorData} from '../../Math/data/VectorData';
import seedrandom from 'seedrandom';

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

export function randomFloatInRange(rng: RngData, range: RangeData): number {
    return randomFloatBetween(rng, range.min, range.max);
}

export function randomPointInCircle(rng: RngData, circle: CircleData): VectorData {
    const r = circle.radius * Math.sqrt(randomFloatBetween(rng, 0, 1));
    const theta = randomFloatBetween(rng, 0, 1) * 2 * Math.PI;

    return addY(addX(circle.position, r * Math.cos(theta)), r * Math.sin(theta));
}

export function getRandomPointInArea(rng: RngData, area: AreaData): VectorData {
    return vec(
        randomIntBetween(rng, area.position.x, area.position.x + area.size.x - 1),
        randomIntBetween(rng, area.position.y, area.position.y + area.size.y - 1),
    );
}
