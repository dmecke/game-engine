import type { VectorData } from '../../Math/data/VectorData';
import { multiply, vec } from '../../Math/functions/vector';
import Canvas from './Canvas';
import Viewport from './Viewport';

export default class StaticCanvas extends Canvas {
    private readonly nativeResolution: VectorData;

    constructor(
        id: string,
        private maxScale: number,
    ) {
        super(id);

        this.nativeResolution = vec(
            parseInt(this.canvas.getAttribute('width')?.replace('px', '') ?? '') ?? 320,
            parseInt(this.canvas.getAttribute('height')?.replace('px', '') ?? '') ?? 180,
        );

        this.resize();
    }

    resize(): void {
        this.canvas.style.width = `${this.width}px`;
        this.canvas.style.height = `${this.height}px`;
    }

    get viewport(): Viewport {
        return new Viewport(this.nativeResolution);
    }

    private get size(): VectorData {
        for (let scale = this.maxScale; scale >= 1; scale--) {
            if (window.innerWidth >= multiply(this.nativeResolution, scale).x && window.innerHeight >= multiply(this.nativeResolution, scale).y) {
                return multiply(this.nativeResolution, scale);
            }
        }

        return this.nativeResolution;
    }

    private get width(): number {
        return this.size.x;
    }

    private get height(): number {
        return this.size.y;
    }
}
