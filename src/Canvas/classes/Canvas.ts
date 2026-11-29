import type Viewport from './Viewport';

export default abstract class Canvas {
    readonly canvas: HTMLCanvasElement;

    protected constructor(
        id: string,
    ) {
        const canvas = document.getElementById(id) as HTMLCanvasElement | null;
        if (canvas === null) {
            throw new Error(`Could not find a canvas with id ${id}.`);
        }
        this.canvas = canvas;
        this.canvas.oncontextmenu = () => false;

        window.addEventListener('resize', () => this.resize());
    }

    abstract resize(): void;

    abstract get viewport(): Viewport;

    get ctx(): CanvasRenderingContext2D {
        const ctx = this.canvas.getContext('2d');
        if (ctx === null) {
            throw new Error('Could not create context 2d.');
        }

        return ctx;
    }
}
