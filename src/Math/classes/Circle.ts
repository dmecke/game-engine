import {contains, diameter, randomPoint} from '../functions/circle';
import {CircleData} from '../data/CircleData';
import Rng from '../../Rng/classes/Rng';
import Vector from './Vector';
import {VectorData} from '../data/VectorData';
import {vec} from '../functions/vector';

export default class Circle {
    constructor(
        readonly position: VectorData,
        readonly radius: number,
    ) {
    }

    static fromData(data: CircleData): Circle {
        return new Circle(data.position, data.radius);
    }

    toData(): CircleData {
        return {
            position: vec(this.position.x, this.position.y),
            radius: this.radius,
        };
    }

    get diameter(): number {
        return diameter(this);
    }

    contains(position: VectorData): boolean {
        return contains(this, position);
    }

    randomPoint(): Vector {
        return Vector.fromData(randomPoint(this, Rng.instance.rng));
    }
}
