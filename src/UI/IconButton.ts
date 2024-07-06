import Button from './Button';
import Mouse from '../Input/Mouse';
import PressedState from '../Input/PressedState';
import {VectorData} from '../Math/data/VectorData';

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
