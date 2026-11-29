import type { LineData } from '../data/LineData';
import type { VectorData } from '../data/VectorData';
import { getIntersection } from '../functions/line';
import Vector from './Vector';

export default class Line {
    constructor(
        readonly point1: VectorData,
        readonly point2: VectorData,
    ) {
    }

    static fromData(data: LineData): Line {
        return new Line(data.point1, data.point2);
    }

    toData(): LineData {
        return {
            point1: this.point1,
            point2: this.point2,
        };
    }

    getIntersection(other: Line): Vector {
        return Vector.fromData(getIntersection(this, other));
    }
}
