import Rng from '../../Rng/classes/Rng';
import clamp from '../functions/clamp';
import {randomFloat} from '../functions/range';

export default class Range {
    constructor(
        readonly min: number,
        readonly max: number,
    ) {
        if (min > max) {
            throw new Error(`Min value of range must not be bigger than max value: ${min} -> ${max}.`);
        }
    }

    clamp(value: number): number {
        return clamp(value, this.min, this.max);
    }

    randomFloat(): number {
        return randomFloat(this, Rng.instance.rng);
    }

    /**
     * @deprecated Use randomFloat instead.
     */
    randomFloatBetween(): number {
        return this.randomFloat();
    }
}
