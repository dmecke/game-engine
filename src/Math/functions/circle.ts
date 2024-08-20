import {addX, addY, distanceTo} from './vector';
import {CircleData} from '../data/CircleData';
import {RngData} from '../../Rng/data/RngData';
import {VectorData} from '../data/VectorData';
import {randomFloatBetween} from '../../Rng/functions/rng';

export function diameter(circle: CircleData) {
    return circle.radius * 2;
}

export function contains(circle: CircleData, position: VectorData): boolean {
    return distanceTo(circle.position, position) <= circle.radius;
}

export function randomPoint(circle: CircleData, rng: RngData): VectorData {
    const r = circle.radius * Math.sqrt(randomFloatBetween(rng, 0, 1));
    const theta = randomFloatBetween(rng, 0, 1) * 2 * Math.PI;

    return addY(addX(circle.position, r * Math.cos(theta)), r * Math.sin(theta));
}
