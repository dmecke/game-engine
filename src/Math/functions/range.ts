import {RangeData} from '../data/RangeData';
import {RngData} from '../data/RngData';
import clampScalar from '../functions/clamp';
import {randomFloatBetween} from './rng';

export function clamp(range: RangeData, value: number): number {
    return clampScalar(value, range.min, range.max);
}

export function randomFloat(range: RangeData, rng: RngData): number {
    return randomFloatBetween(rng, range.min, range.max);
}
