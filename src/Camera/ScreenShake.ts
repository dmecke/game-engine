import {add, multiply, vec} from '../Math/functions/vector';
import Rng from '../Math/classes/Rng';
import Vector from '../Math/classes/Vector';
import {VectorData} from '../Math/data/VectorData';
import {randomIntBetween} from '../Math/functions/rng';

export default class ScreenShake {
    constructor(
        private amount: VectorData,
        private duration: number,
    ) {
    }

    get offset(): Vector {
        if (this.duration <= 0) {
            return Vector.null();
        }

        let shake = multiply(this.amount, Math.pow(this.duration / 60, 2));
        const rng = Rng.instance.rng;
        shake = add(shake, vec(randomIntBetween(rng, -shake.x, shake.x), randomIntBetween(rng, -shake.y, shake.y)))

        this.duration = Math.max(0, this.duration - 1);

        return Vector.fromData(shake);
    }
}
