import type { CardinalDirectionData } from '../data/CardinalDirectionData';
import type { VectorData } from '../data/VectorData';
import { length, multiply, normalize, toString } from './vector';

export function fromVector(vector: VectorData): CardinalDirectionData {
    if (length(vector) === 0) {
        return '-';
    }

    const { x, y } = normalize(vector);

    if (y === 0) {
        if (x > 0) {
            return 'e';
        }

        if (x < 0) {
            return 'w';
        }
    }

    if (x === 0) {
        if (y > 0) {
            return 's';
        }

        if (y < 0) {
            return 'n';
        }
    }

    if (x > 0 && Math.abs(x) >= Math.abs(y)) {
        return 'e';
    }
    if (x < 0 && Math.abs(x) >= Math.abs(y)) {
        return 'w';
    }
    if (y > 0 && Math.abs(y) >= Math.abs(x)) {
        return 's';
    }
    if (y < 0 && Math.abs(y) >= Math.abs(x)) {
        return 'n';
    }

    throw new Error(`Could not calculate direction for "${toString(vector)}".`);
}

export function toVector(direction: CardinalDirectionData): VectorData {
    switch (direction) {
        case '-':
            return { x: 0, y: 0 };

        case 'e':
            return { x: 1, y: 0 };

        case 's':
            return { x: 0, y: 1 };

        case 'w':
            return { x: -1, y: 0 };

        case 'n':
            return { x: 0, y: -1 };
    }

    throw new Error(`Invalid direction: "${toString(direction)}".`);
}

export function flip(direction: CardinalDirectionData): CardinalDirectionData {
    return fromVector(multiply(toVector(direction), -1));
}

export function clockwise(direction: CardinalDirectionData): CardinalDirectionData {
    switch (direction) {
        case '-':
            return '-';

        case 'e':
            return 's';

        case 's':
            return 'w';

        case 'w':
            return 'n';

        case 'n':
            return 'e';
    }

    throw new Error(`Invalid direction: "${direction}".`);
}

export function counterClockwise(direction: CardinalDirectionData): CardinalDirectionData {
    switch (direction) {
        case '-':
            return '-';

        case 'e':
            return 'n';

        case 's':
            return 'e';

        case 'w':
            return 's';

        case 'n':
            return 'w';
    }

    throw new Error(`Invalid direction: "${direction}".`);
}
