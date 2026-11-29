import type { CompassDirectionData } from '../data/CompassDirectionData';
import type { VectorData } from '../data/VectorData';
import { fromVector, toVector } from '../functions/compassDirection';
import Vector from './Vector';

export default class CompassDirection {
    private constructor(
        private readonly direction: CompassDirectionData,
    ) {
    }

    static get south(): CompassDirection {
        return new CompassDirection('s');
    }

    static get southWest(): CompassDirection {
        return new CompassDirection('sw');
    }

    static get west(): CompassDirection {
        return new CompassDirection('w');
    }

    static get northWest(): CompassDirection {
        return new CompassDirection('nw');
    }

    static get north(): CompassDirection {
        return new CompassDirection('n');
    }

    static get northEast(): CompassDirection {
        return new CompassDirection('ne');
    }

    static get east(): CompassDirection {
        return new CompassDirection('e');
    }

    static get southEast(): CompassDirection {
        return new CompassDirection('se');
    }

    static get all(): CompassDirection[] {
        return [
            CompassDirection.east,
            CompassDirection.southEast,
            CompassDirection.south,
            CompassDirection.southWest,
            CompassDirection.west,
            CompassDirection.northWest,
            CompassDirection.north,
            CompassDirection.northEast,
        ];
    }

    static fromVector(vector: VectorData): CompassDirection {
        return new CompassDirection(fromVector(vector));
    }

    static fromString(direction: CompassDirectionData): CompassDirection {
        return new CompassDirection(direction);
    }

    get vector(): Vector {
        const { x, y } = toVector(this.direction);

        return new Vector(x, y);
    }

    toString(): CompassDirectionData {
        return this.direction;
    }
}
