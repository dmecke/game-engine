import { vec } from '../../Math/functions/vector';
import Canvas from './Canvas';
import Viewport from './Viewport';

export default class DynamicCanvas extends Canvas {
    /**
     * @deprecated private in next major version
     */
    constructor(
        id: string,
        private readonly targetSize: number,
        private targetType: 'width' | 'height' = 'width',
    ) {
        super(id);

        this.resize();
    }

    static createForWidth(id: string, targetWidth: number): DynamicCanvas {
        return new DynamicCanvas(id, targetWidth, 'width');
    }

    static createForHeight(id: string, targetHeight: number): DynamicCanvas {
        return new DynamicCanvas(id, targetHeight, 'height');
    }

    resize(): void {
        const scale = (this.targetType === 'width'
            ? window.innerWidth
            : window.innerHeight) / this.targetSize;
        this.canvas.width = window.innerWidth / scale;
        this.canvas.height = window.innerHeight / scale;
    }

    get viewport(): Viewport {
        return new Viewport(vec(this.canvas.width, this.canvas.height));
    }
}
