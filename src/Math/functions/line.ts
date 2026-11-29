import type { LineData } from '../data/LineData';
import type { VectorData } from '../data/VectorData';

export function line(point1: VectorData, point2: VectorData): LineData {
    return { point1, point2 };
}

export function getIntersection(a: LineData, b: LineData): VectorData {
    const s = (
        (b.point2.x - b.point1.x) * (a.point1.y - b.point1.y)
        - (b.point2.y - b.point1.y) * (a.point1.x - b.point1.x)
    ) / (
        (b.point2.y - b.point1.y) * (a.point2.x - a.point1.x)
        - (b.point2.x - b.point1.x) * (a.point2.y - a.point1.y)
    );

    return {
        x: a.point1.x + s * (a.point2.x - a.point1.x),
        y: a.point1.y + s * (a.point2.y - a.point1.y),
    };
}
