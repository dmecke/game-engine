import type { VectorData } from '../data/VectorData';
import { subtract } from './vector';

/**
 * Create a line between two points using Bresenham's line algorithm.
 * Can be used for line of sight calculations, lighting, etc.
 */
export default function (point1: VectorData, point2: VectorData): VectorData[] {
    const result: VectorData[] = [];

    const d = subtract(point2, point1);
    const ad = {
        x: Math.abs(d.x),
        y: Math.abs(d.y),
    };
    const s = {
        x: point1.x < point2.x
            ? 1
            : -1,
        y: point1.y < point2.y
            ? 1
            : -1,
    };
    let eps = 0;

    if (ad.x > ad.y) {
        for (let x = point1.x, y = point1.y; s.x < 0
            ? x >= point2.x
            : x <= point2.x; x += s.x) {
            result.push({ x, y });
            eps += ad.y;
            if ((eps << 1) >= ad.x) {
                y += s.y;
                eps -= ad.x;
            }
        }
    }
    else {
        for (let x = point1.x, y = point1.y; s.y < 0
            ? y >= point2.y
            : y <= point2.y; y += s.y) {
            result.push({ x, y });
            eps += ad.x;
            if ((eps << 1) >= ad.y) {
                x += s.x;
                eps -= ad.y;
            }
        }
    }

    return result;
}
