import type { VectorData } from '../Math/data/VectorData';
import Vector from '../Math/classes/Vector';
import { multiply } from '../Math/functions/vector';

export default class TileAnimation {
    constructor(
        private readonly frames: number,
        private readonly frameDuration: number,
        private readonly offset: VectorData,
    ) {
    }

    getOffsetAt(animationTimer: number): Vector {
        return Vector.fromData(multiply(this.offset, this.getAnimationIndexAt(animationTimer)));
    }

    getAnimationIndexAt(animationTimer: number): number {
        return Math.floor(animationTimer / this.frameDuration) % this.frames;
    }
}
