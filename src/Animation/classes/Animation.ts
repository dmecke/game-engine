import type CompassDirection from '../../Math/classes/CompassDirection';
import type { AnimationData } from '../data/AnimationData';
import Vector from '../../Math/classes/Vector';
import { getIndex, getOffset, update } from '../functions/animation';
import AnimationType from './AnimationType';

export default class Animation {
    private cachedType?: AnimationType;
    private frameChangedCallbacks: ((frame: number) => void)[] = [];
    private frameChangedToCallbacks: Map<number, (() => void)[]> = new Map();
    private endedCallbacks: (() => void)[] = [];

    constructor(
        private data: AnimationData,
    ) {
    }

    private get timer(): number {
        return this.data.timer;
    }

    private set timer(timer: number) {
        this.data.timer = timer;
    }

    private get ended(): boolean {
        return this.data.ended;
    }

    private set ended(ended: boolean) {
        this.data.ended = ended;
    }

    getOffset(direction: CompassDirection): Vector {
        const { x, y } = getOffset(this.data, direction.toString());

        return new Vector(x, y);
    }

    onFrameChanged(callback: (frame: number) => void): void {
        this.frameChangedCallbacks.push(callback);
    }

    onFrameChangedTo(frame: number, callback: () => void): void {
        let map = this.frameChangedToCallbacks.get(frame);
        if (!map) {
            map = [];
        }
        map.push(callback);

        this.frameChangedToCallbacks.set(frame, map);
    }

    onEnded(callback: () => void): void {
        this.endedCallbacks.push(callback);
    }

    get paused(): boolean {
        return this.data.paused ?? false;
    }

    pause(): void {
        this.data.paused = true;
    }

    resume(): void {
        this.data.paused = false;
    }

    update(speed = 1): void {
        // The timer stays on the frame boundary while paused, so the callback checks below would fire on every tick.
        if (this.paused) {
            return;
        }

        const wasEnded = this.ended;
        this.data = update(this.data, speed);

        if (Math.floor(this.timer) % this.type.frameDuration === 0) {
            this.frameChangedCallbacks.forEach(callback => callback(this.index));
            const map = this.frameChangedToCallbacks.get(this.index);
            if (map) {
                map.forEach(callback => callback());
            }
        }
        const loopCompleted = Math.floor(this.timer) % (this.type.frames * this.type.frameDuration) === 0;
        // A non-looping animation steps its timer back off the boundary when it ends, so loopCompleted misses that update.
        const justEnded = this.ended && !wasEnded;
        if (loopCompleted || justEnded) {
            this.endedCallbacks.forEach(callback => callback());
        }
    }

    get index(): number {
        return getIndex(this.data);
    }

    get type(): AnimationType {
        // Cached so callers get a stable identity and update() doesn't allocate each tick.
        if (this.cachedType?.definition !== this.data.definition) {
            this.cachedType = new AnimationType(this.data.definition);
        }

        return this.cachedType;
    }

    set type(type: AnimationType) {
        if (this.type.name === type.name) {
            return;
        }

        this.data.definition = type.definition;
        this.timer = 0;
        this.frameChangedCallbacks = [];
        this.frameChangedToCallbacks = new Map();
        this.endedCallbacks = [];
        this.ended = false;
        this.resume();
    }
}
