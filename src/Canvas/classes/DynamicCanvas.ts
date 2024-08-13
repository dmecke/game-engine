import Canvas from './Canvas';
import Viewport from './Viewport';
import {vec} from '../../Math/functions/vector';

export default class DynamicCanvas extends Canvas {
    constructor(
        id: string,
        private readonly targetWidth: number,
    ) {
        super(id);

        this.resize();
    }

    resize(): void {
        const scale = window.innerWidth / this.targetWidth;
        this.canvas.width = window.innerWidth / scale;
        this.canvas.height = window.innerHeight / scale;
    }

    get viewport(): Viewport {
        return new Viewport(vec(this.canvas.width, this.canvas.height));
    }
}
