import type { RangeData } from '../data/RangeData';
import clampScalar from '../functions/clamp';

export function clamp(range: RangeData, value: number): number {
    return clampScalar(value, range.min, range.max);
}
