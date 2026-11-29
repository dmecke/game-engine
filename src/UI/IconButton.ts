import type Mouse from '../Input/Mouse';
import type PressedState from '../Input/PressedState';
import type { VectorData } from '../Math/data/VectorData';
import Button from './Button';

export default class IconButton extends Button {
    constructor(
        image: HTMLImageElement,
        mouse: Mouse,
        mouseState: PressedState,
        position: VectorData,
        callback: () => void,
    ) {
        super(image, mouse, mouseState, position, callback);
    }
}
