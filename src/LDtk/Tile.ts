import type { VectorData } from '../Math/data/VectorData';

export default class Tile {
    constructor(
        readonly index: number,
        readonly position: VectorData,
        readonly offset: VectorData,
        readonly tags: string[],
        readonly metadata: Record<string, unknown>,
    ) {
    }
}
