import {cross, subtract} from './vector';
import {LineData} from '../data/LineData';
import {TriangleData} from '../data/TriangleData';
import {VectorData} from '../data/VectorData';
import {line} from './line';

export function vertices(triangle: TriangleData): [VectorData, VectorData, VectorData] {
    return [triangle.a, triangle.b, triangle.c];
}

export function lines(triangle: TriangleData): [LineData, LineData, LineData] {
    return [
        line(triangle.a, triangle.b),
        line(triangle.b, triangle.c),
        line(triangle.c, triangle.a),
    ];
}

export function area(triangle: TriangleData): number {
    const ab = subtract(triangle.a, triangle.b);
    const ac = subtract(triangle.a, triangle.c);

    return Math.abs(cross(ab, ac) / 2);
}
