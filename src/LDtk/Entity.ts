import {AreaData} from '../Math/data/AreaData';
import {VectorData} from '../Math/data/VectorData';

export default class Entity {
    constructor(
        readonly id: string,
        public name: string,
        public position: VectorData,
        readonly offset: VectorData,
        readonly spriteArea: AreaData|null,
        readonly properties: Record<string, unknown>,
    ) {
    }

    equals(other: Entity): boolean {
        return this.id === other.id;
    }
}
