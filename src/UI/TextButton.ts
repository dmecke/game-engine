import Button from './Button';
import Font from '../Font/Font';
import Mouse from '../Input/Mouse';
import PressedState from '../Input/PressedState';
import {VectorData} from '../Math/data/VectorData';
import {addY} from '../Math/functions/vector';

export default class TextButton extends Button {
    constructor(
        private readonly font: Font,
        image: HTMLImageElement,
        mouse: Mouse,
        mouseState: PressedState,
        private readonly label: string,
        position: VectorData,
        callback: () => void,
    ) {
        super(image, mouse, mouseState, position, callback);
    }

    draw(ctx: CanvasRenderingContext2D): void {
        super.draw(ctx);
        this.font.alignCenter().at(addY(addY(this.position, 4), this.textOffset)).text(this.label).draw(ctx);
    }

    private get textOffset(): number {
        if (!this.isHovered) {
            return 0;
        }

        return this.mouseState.permanent ? 1 : 0;
    }
}
