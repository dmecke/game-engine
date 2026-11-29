import type Mouse from '../Input/Mouse';
import type PressedState from '../Input/PressedState';
import type { VectorData } from '../Math/data/VectorData';
import CanvasSprite from '../Canvas/classes/CanvasSprite';
import Vector from '../Math/classes/Vector';
import { contains, rect } from '../Math/functions/area';
import { subtractX } from '../Math/functions/vector';

export default abstract class Button {
    selected = false;

    protected constructor(
        private readonly image: HTMLImageElement,
        private readonly mouse: Mouse,
        protected readonly mouseState: PressedState,
        protected readonly position: VectorData,
        private readonly callback: () => void,
    ) {
    }

    draw(ctx: CanvasRenderingContext2D): void {
        if (this.isClicked) {
            this.callback();
        }

        new CanvasSprite(
            this.image,
            this.offset,
            this.size,
            subtractX(this.position, this.size.x / 2),
        ).draw(ctx);
    }

    trigger(): void {
        this.callback();
    }

    private get offset(): Vector {
        const x = this.selected ? this.size.x : 0;

        if (!this.isHovered) {
            return new Vector(x, 0);
        }

        return this.mouseState.permanent
            ? new Vector(x, this.size.y * 2)
            : new Vector(x, this.size.y);
    }

    private get isClicked(): boolean {
        if (!this.isHovered) {
            return false;
        }

        return this.mouseState.once;
    }

    protected get isHovered(): boolean {
        return contains(rect(
            subtractX(this.position, this.size.x / 2),
            this.size,
        ), this.mouse.position);
    }

    private get size(): Vector {
        return new Vector(this.image.width / 2, this.image.height / 3);
    }
}
