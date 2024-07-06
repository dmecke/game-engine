import {divide, vec} from '../Math/functions/vector';
import Area from '../Math/classes/Area';
import Vector from '../Math/classes/Vector';
import {VectorData} from '../Math/data/VectorData';

export default class Viewport {
    constructor(
        readonly size: VectorData,
    ) {
    }

    get center(): Vector {
        return Vector.fromData(divide(this.size, 2));
    }

    get area(): Area {
        return new Area(vec(), this.size);
    }
}
