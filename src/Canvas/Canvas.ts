import {multiply, vec} from '../Math/functions/vector';
import Vector from '../Math/classes/Vector';
import {VectorData} from '../Math/data/VectorData';
import Viewport from './Viewport';

export default class Canvas {
    readonly canvas: HTMLCanvasElement;
    private readonly nativeResolution: VectorData;

    constructor(
        id: string,
        private maxScale: number,
    ) {
        const canvas = document.getElementById(id) as HTMLCanvasElement|null;
        if (canvas === null) {
            throw new Error(`Could not find a canvas with id ${id}.`);
        }
        this.canvas = canvas;
        this.canvas.oncontextmenu = () => false;

        this.nativeResolution = vec(
            parseInt(canvas.getAttribute('width')?.replace('px', '') ?? '') ?? 320,
            parseInt(canvas.getAttribute('height')?.replace('px', '') ?? '') ?? 180,
        );

        window.addEventListener('resize', () => this.resize());
        this.resize();
    }

    resize(): void {
        this.canvas.style.width = `${this.width}px`;
        this.canvas.style.height = `${this.height}px`;
    }

    get viewport(): Viewport {
        return new Viewport(this.nativeResolution);
    }

    get ctx(): CanvasRenderingContext2D {
        const ctx = this.canvas.getContext('2d');
        if (ctx === null) {
            throw new Error('Could not create context 2d.');
        }

        return ctx;
    }

    private get size(): Vector {
        for (let scale = this.maxScale; scale >= 1; scale--) {
            if (window.innerWidth >= multiply(this.nativeResolution, scale).x && window.innerHeight >= multiply(this.nativeResolution, scale).y) {
                return Vector.fromData(multiply(this.nativeResolution, scale));
            }
        }

        return Vector.fromData(this.nativeResolution);
    }

    private get width(): number {
        return this.size.x;
    }

    private get height(): number {
        return this.size.y;
    }
}
