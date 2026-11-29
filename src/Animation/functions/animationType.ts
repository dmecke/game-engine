import type { CompassDirectionData } from '../../Math/data/CompassDirectionData';
import type { DirectionMappingData } from '../data/AnimationDefinitionData';

export function directionMapping(directionMapping: DirectionMappingData, direction: CompassDirectionData): number {
    switch (directionMapping) {
        case 'diagonally':
            return diagonally(direction);

        case 'eightdirectionally':
            return eightdirectionally(direction);

        case 'orthogonally':
            return orthogonally(direction);

        case 'unidirectionally':
            return unidirectionally(direction);

        default:
            throw new Error(`Unknown direction mapping "${directionMapping}".`);
    }
}

function diagonally(direction: CompassDirectionData): number {
    switch (direction) {
        case 's':
        case 'e':
        case 'se':
            return 0;

        case 'w':
        case 'sw':
            return 1;

        case 'n':
        case 'ne':
            return 2;

        case 'nw':
            return 3;

        default:
            throw new Error(`Invalid direction: "${direction}".`);
    }
}

function orthogonally(direction: CompassDirectionData): number {
    switch (direction) {
        case 'se':
        case 'ne':
        case 'e':
            return 0;

        case 'sw':
        case 'nw':
        case 'w':
            return 1;

        case 's':
            return 2;

        case 'n':
            return 3;

        default:
            throw new Error(`Invalid direction: "${direction}".`);
    }
}

function unidirectionally(direction: CompassDirectionData): number {
    switch (direction) {
        case 's':
        case 'sw':
        case 'w':
        case 'nw':
        case 'n':
        case 'ne':
        case 'e':
        case 'se':
            return 0;

        default:
            throw new Error(`Invalid direction: "${direction}".`);
    }
}

function eightdirectionally(direction: CompassDirectionData): number {
    switch (direction) {
        case 'e':
            return 0;

        case 'w':
            return 1;

        case 's':
            return 2;

        case 'n':
            return 3;

        case 'se':
            return 4;

        case 'sw':
            return 5;

        case 'ne':
            return 6;

        case 'nw':
            return 7;

        default:
            throw new Error(`Invalid direction: "${direction}".`);
    }
}
