import type { VectorData } from '../../Math/data/VectorData';
import type { ViewportData } from '../data/ViewportData';
import Area from '../../Math/classes/Area';
import Vector from '../../Math/classes/Vector';
import { area, center } from '../functions/viewport';

export default class Viewport {
    private readonly data: ViewportData;

    constructor(
        size: VectorData,
    ) {
        this.data = { size };
    }

    get size(): Vector {
        return Vector.fromData(this.data.size);
    }

    get center(): Vector {
        return Vector.fromData(center(this.data));
    }

    get area(): Area {
        return Area.fromData(area(this.data));
    }
}
