import type { AreaData } from '../Math/data/AreaData';
import type { VectorData } from '../Math/data/VectorData';
import Area from '../Math/classes/Area';
import { center } from '../Math/functions/area';
import clamp from '../Math/functions/clamp';
import { add, divide, floor, multiply, vec } from '../Math/functions/vector';
import ScreenShake from './ScreenShake';

export default class Camera {
    target: { position: VectorData; id?: string } | null = null;
    position = vec();
    screenShake = new ScreenShake(vec(), 0);

    constructor(
        private readonly sizeConstraint: VectorData, // size of the map
        private readonly viewport: AreaData,
        private readonly unit = 1, // the camera will snap to a multiple of this value
    ) {
    }

    update(): void {
        if (this.target === null) {
            return;
        }

        const c = multiply(floor(divide(center(this.viewport), this.unit)), this.unit);
        this.position = add(vec(
            clamp(this.target.position.x - c.x, 0, Math.max(0, this.sizeConstraint.x - this.viewport.size.x)),
            clamp(this.target.position.y - c.y, 0, Math.max(0, this.sizeConstraint.y - this.viewport.size.y)),
        ), this.screenShake.offset);
    }

    get visibleArea(): Area {
        return new Area(this.position, this.viewport.size);
    }
}
