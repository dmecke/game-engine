import type { CardinalDirectionData } from '../data/CardinalDirectionData';
import type { VectorData } from '../data/VectorData';
import { clockwise, counterClockwise, flip, fromVector, toVector } from '../functions/cardinalDirection';
import Vector from './Vector';

export default class CardinalDirection {
    private constructor(
        private readonly direction: CardinalDirectionData,
    ) {
    }

    static get east(): CardinalDirection {
        return new CardinalDirection('e');
    }

    static get north(): CardinalDirection {
        return new CardinalDirection('n');
    }

    static get west(): CardinalDirection {
        return new CardinalDirection('w');
    }

    static get south(): CardinalDirection {
        return new CardinalDirection('s');
    }

    static get none(): CardinalDirection {
        return new CardinalDirection('-');
    }

    static get all(): CardinalDirection[] {
        return [
            CardinalDirection.east,
            CardinalDirection.south,
            CardinalDirection.west,
            CardinalDirection.north,
        ];
    }

    static fromString(direction: CardinalDirectionData): CardinalDirection {
        if (!['-', 'e', 'n', 'w', 's'].includes(direction)) {
            throw new Error(`Invalid direction: "${direction}".`);
        }

        return new CardinalDirection(direction);
    }

    static fromVector(vector: VectorData): CardinalDirection {
        return new CardinalDirection(fromVector(vector));
    }

    equals(other: CardinalDirection): boolean {
        return this.direction === other.direction;
    }

    get isEast(): boolean {
        return this.direction === 'e';
    }

    get isSouth(): boolean {
        return this.direction === 's';
    }

    get isWest(): boolean {
        return this.direction === 'w';
    }

    get isNorth(): boolean {
        return this.direction === 'n';
    }

    get isNone(): boolean {
        return this.direction === '-';
    }

    get vector(): Vector {
        const { x, y } = toVector(this.direction);

        return new Vector(x, y);
    }

    get flip(): CardinalDirection {
        return new CardinalDirection(flip(this.direction));
    }

    get clockwise(): CardinalDirection {
        return new CardinalDirection(clockwise(this.direction));
    }

    get counterClockwise(): CardinalDirection {
        return new CardinalDirection(counterClockwise(this.direction));
    }

    toString(): string {
        return this.direction ?? '-';
    }
}
