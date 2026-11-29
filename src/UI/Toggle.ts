import type Mouse from '../Input/Mouse';
import type PressedState from '../Input/PressedState';
import type { VectorData } from '../Math/data/VectorData';
import CanvasSprite from '../Canvas/classes/CanvasSprite';
import Vector from '../Math/classes/Vector';
import { contains, rect } from '../Math/functions/area';
import { subtractX } from '../Math/functions/vector';

export default class Toggle {
    selected = false;
    enabled = true;

    constructor(
        private readonly imageEnabled: HTMLImageElement,
        private readonly imageDisabled: HTMLImageElement,
        private readonly mouse: Mouse,
        private readonly mouseState: PressedState,
        private readonly position: VectorData,
        private readonly callback: () => void,
    ) {
    }

    draw(ctx: CanvasRenderingContext2D): void {
        if (this.isClicked) {
            this.enabled = !this.enabled;
            this.callback();
        }

        new CanvasSprite(
            this.enabled ? this.imageEnabled : this.imageDisabled,
            this.offset,
            this.size,
            subtractX(this.position, this.size.x / 2),
        ).draw(ctx);
    }

    trigger(): void {
        this.enabled = !this.enabled;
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
        return contains(rect(subtractX(this.position, this.size.x / 2), this.size), this.mouse.position);
    }

    private get size(): Vector {
        return new Vector(this.imageEnabled.width / 2, this.imageEnabled.height / 3);
    }
}
