import type { CompassDirectionData } from '../data/CompassDirectionData';
import type { VectorData } from '../data/VectorData';

export function fromVector(vector: VectorData): CompassDirectionData {
    // https://lemire.me/blog/2022/07/24/round-a-direction-vector-to-the-nearest-8-way-compass/
    const angle = (Math.round(4 * Math.atan2(vector.y, vector.x) / Math.PI + 8) % 8) * Math.PI / 4;

    const x = Math.round(Math.cos(angle));
    const y = Math.round(Math.sin(angle));

    let direction = '';
    if (y === -1) {
        direction += 'n';
    }
    if (y === 1) {
        direction += 's';
    }
    if (x === -1) {
        direction += 'w';
    }
    if (x === 1) {
        direction += 'e';
    }

    return direction as CompassDirectionData;
}

export function toVector(direction: CompassDirectionData): VectorData {
    const x = direction.includes('e')
        ? 1
        : direction.includes('w')
            ? -1
            : 0;
    const y = direction.includes('s')
        ? 1
        : direction.includes('n')
            ? -1
            : 0;

    return { x, y };
}
