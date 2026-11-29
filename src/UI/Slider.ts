import type Mouse from '../Input/Mouse';
import type PressedState from '../Input/PressedState';
import type { RangeData } from '../Math/data/RangeData';
import type { VectorData } from '../Math/data/VectorData';
import CanvasSprite from '../Canvas/classes/CanvasSprite';
import Vector from '../Math/classes/Vector';
import { contains, rect } from '../Math/functions/area';
import { clamp } from '../Math/functions/range';
import { addX, vec } from '../Math/functions/vector';

export default class Slider {
    private readonly onChangeListeners: (() => void)[] = [];
    selected = false;

    private readonly backgroundLeft: CanvasSprite;
    private readonly backgroundCenter: CanvasSprite;
    private readonly backgroundRight: CanvasSprite;
    private readonly backgroundEndOffset = 8;

    constructor(
        background: HTMLImageElement,
        private readonly handle: HTMLImageElement,
        private readonly mouse: Mouse,
        private readonly mouseState: PressedState,
        private readonly position: VectorData,
        private readonly range: RangeData,
        private readonly width: number,
        private _value: number,
    ) {
        const backgroundWidth = background.width / 3;
        const size = new Vector(backgroundWidth, background.height);
        this.backgroundLeft = new CanvasSprite(background, vec(), size, position);
        this.backgroundCenter = new CanvasSprite(background, vec(backgroundWidth, 0), size, addX(position, backgroundWidth));
        this.backgroundRight = new CanvasSprite(background, vec(backgroundWidth * 2, 0), size, addX(position, this.width - backgroundWidth));
    }

    get value(): number {
        return this._value;
    }

    set value(value: number) {
        this._value = clamp(this.range, value);
        this.onChangeListeners.forEach(listener => listener());
    }

    onChange(callback: (value: number) => void): void {
        this.onChangeListeners.push(() => callback(this._value));
    }

    draw(ctx: CanvasRenderingContext2D): void {
        if (this.isDragging) {
            this.value = this.range.min + (this.mouse.position.x - this.position.x - this.backgroundEndOffset) / (this.width - this.backgroundEndOffset * 2) * (this.range.max - this.range.min);
        }

        const backgroundWidth = this.backgroundLeft.image.width / 3;
        this.backgroundLeft.draw(ctx);
        ctx.drawImage(this.backgroundCenter.image, backgroundWidth, 0, backgroundWidth, this.backgroundCenter.image.height, this.position.x + backgroundWidth, this.position.y, this.width - 2 * backgroundWidth, this.backgroundCenter.image.height);
        this.backgroundRight.draw(ctx);

        new CanvasSprite(
            this.handle,
            this.isHovered || this.selected
                ? vec(this.handle.width / 2, 0)
                : vec(),
            vec(this.handle.width / 2, this.handle.height),
            this.handlePosition,
        ).draw(ctx);
    }

    private get isDragging(): boolean {
        if (!this.isHovered) {
            return false;
        }

        return this.mouseState.permanent;
    }

    private get isHovered(): boolean {
        return contains(rect(
            this.handlePosition,
            vec(this.handle.width / 2, this.handle.height),
        ), this.mouse.position);
    }

    private get handlePosition(): Vector {
        const normalizedValue = (this.value - this.range.min) / (this.range.max - this.range.min);

        return Vector.fromData(addX(this.position, normalizedValue * (this.width - this.backgroundEndOffset * 2) + this.backgroundEndOffset - this.handle.width / 2 / 2));
    }
}
