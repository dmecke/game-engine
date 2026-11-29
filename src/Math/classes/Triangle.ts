import type { VectorData } from '../data/VectorData';
import { area, lines, vertices } from '../functions/triangle';
import Line from './Line';
import Vector from './Vector';

export default class Triangle {
    constructor(
        readonly a: VectorData,
        readonly b: VectorData,
        readonly c: VectorData,
    ) {
    }

    get vertices(): [Vector, Vector, Vector] {
        return vertices(this).map(vertex => Vector.fromData(vertex)) as [Vector, Vector, Vector];
    }

    get lines(): [Line, Line, Line] {
        return lines(this).map(line => Line.fromData(line)) as [Line, Line, Line];
    }

    get area(): number {
        return area(this);
    }
}
