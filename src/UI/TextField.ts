import type Font from '../Font/Font';
import type Mouse from '../Input/Mouse';
import type PressedState from '../Input/PressedState';
import type { VectorData } from '../Math/data/VectorData';
import CanvasSprite from '../Canvas/classes/CanvasSprite';
import Vector from '../Math/classes/Vector';
import { contains, rect } from '../Math/functions/area';
import { add, vec } from '../Math/functions/vector';

const CURSOR_BLINK_INTERVAL_MS = 500;

export interface TextFieldOptions {
    maxLength?: number;
}

export default class TextField {
    private _selected = false;
    private readonly onChangeListeners: (() => void)[] = [];
    private readonly onSelectedListeners: (() => void)[] = [];
    private readonly onSubmitListeners: ((value: string) => void)[] = [];
    private controller = new AbortController();
    private cursorBlinkStart = performance.now();

    constructor(
        private readonly font: Font,
        private readonly image: HTMLImageElement,
        private readonly position: VectorData,
        private _value: string,
        private readonly mouse: Mouse,
        private readonly mouseState: PressedState,
        private readonly options: TextFieldOptions = {},
    ) {
        window.addEventListener('keydown', (e) => {
            if (!this._selected) {
                return;
            }

            if (e.key === 'Enter' || e.code === 'NumpadEnter') {
                this.onSubmitListeners.forEach(listener => listener(this._value));
            }
            else if (e.key === 'Backspace') {
                this.value = this.value.slice(0, -1);
            }
            else if (e.key.length === 1) { // avoid special keys
                if (this.isFull) {
                    return;
                }

                const char = e.key.toLowerCase();

                if (!this.font.supportsCharacter(char)) {
                    return;
                }

                this.value = this.value += char.toLowerCase();
            }
        }, { signal: this.controller.signal });
    }

    remove(): void {
        this.controller.abort();
    }

    draw(ctx: CanvasRenderingContext2D): void {
        if (this.isClicked) {
            this.selected = true;
        }

        new CanvasSprite(
            this.image,
            this.offset,
            this.size,
            this.position,
        ).draw(ctx);

        const textPosition = add(this.position, vec(4, 2));
        this.font.at(textPosition).alignLeft().text(this._value).draw(ctx);

        if (this._selected && this.isCursorVisible) {
            this.drawCursor(ctx, textPosition);
        }
    }

    private drawCursor(ctx: CanvasRenderingContext2D, textPosition: VectorData): void {
        const textWidth = this.font.text(this._value).getWidth();
        const trailingGap = this._value.length > 0
            ? 1
            : 0;
        ctx.fillStyle = this.font.getStyle();
        ctx.fillRect(textPosition.x + textWidth + trailingGap, textPosition.y, 1, this.font.getHeight());
    }

    trigger(): void {
        this.selected = true;
    }

    get value(): string {
        return this._value;
    }

    set value(value: string) {
        this._value = value;
        this.cursorBlinkStart = performance.now();
        this.onChangeListeners.forEach(listener => listener());
    }

    get selected(): boolean {
        return this._selected;
    }

    set selected(selected: boolean) {
        const oldValue = this._selected;
        this._selected = selected;
        if (selected && !oldValue) {
            this.cursorBlinkStart = performance.now();
            this.onSelectedListeners.forEach(listener => listener());
        }
    }

    onSelected(callback: () => void): void {
        this.onSelectedListeners.push(callback);
    }

    onChange(callback: (value: string) => void): void {
        this.onChangeListeners.push(() => callback(this._value));
    }

    onSubmit(callback: (value: string) => void): void {
        this.onSubmitListeners.push(callback);
    }

    private get isCursorVisible(): boolean {
        const elapsed = performance.now() - this.cursorBlinkStart;

        return Math.floor(elapsed / CURSOR_BLINK_INTERVAL_MS) % 2 === 0;
    }

    private get isFull(): boolean {
        return this.options.maxLength !== undefined && this._value.length >= this.options.maxLength;
    }

    private get offset(): Vector {
        const y = this._selected ? this.size.y : 0;

        return new Vector(0, y);
    }

    private get size(): Vector {
        return new Vector(this.image.width, this.image.height / 2);
    }

    private get isClicked(): boolean {
        if (!this.isHovered) {
            return false;
        }

        return this.mouseState.once;
    }

    private get isHovered(): boolean {
        return contains(rect(this.position, this.size), this.mouse.position);
    }
}
