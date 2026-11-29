import type { CircleData } from '../data/CircleData';
import type { VectorData } from '../data/VectorData';
import { distanceTo } from './vector';

export function diameter(circle: CircleData) {
    return circle.radius * 2;
}

export function contains(circle: CircleData, position: VectorData): boolean {
    return distanceTo(circle.position, position) <= circle.radius;
}
