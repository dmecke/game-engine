import type { VectorData } from '../../Math/data/VectorData';

export default class CanvasSprite {
    constructor(
        readonly image: HTMLImageElement,
        private readonly offset: VectorData,
        private readonly size: VectorData,
        private readonly position: VectorData,
    ) {
    }

    draw(ctx: CanvasRenderingContext2D, scale = 1): void {
        ctx.drawImage(
            this.image,
            this.offset.x,
            this.offset.y,
            this.size.x,
            this.size.y,
            this.position.x,
            this.position.y,
            this.size.x * scale,
            this.size.y * scale,
        );
    }
}
