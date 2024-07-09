import {getIndex, getOffset} from '../functions/animation';
import {AnimationData} from '../data/AnimationData';
import AnimationType from './AnimationType';
import CompassDirection from '../../Math/classes/CompassDirection';
import Vector from '../../Math/classes/Vector';

export default class Animation {
    private _type: AnimationType;
    private frameChangedCallbacks: ((frame: number) => void)[] = [];
    private frameChangedToCallbacks: Map<number, (() => void)[]> = new Map();
    private endedCallbacks: (() => void)[] = [];

    constructor(
        private data: AnimationData,
    ) {
        this._type = new AnimationType(data.definition);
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
        const {x, y} = getOffset(this.data, direction.toString());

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

    update(): void {
        if (this.ended) {
            return;
        }

        this.timer++;
        if (this.timer % this.type.frameDuration === 0) {
            this.frameChangedCallbacks.forEach(callback => callback(this.index));
            const map = this.frameChangedToCallbacks.get(this.index);
            if (map) {
                map.forEach(callback => callback());
            }
        }
        if (this.timer % (this.type.frames * this.type.frameDuration) === 0) {
            this.endedCallbacks.forEach(callback => callback());
            if (!this._type.loops) {
                this.ended = true;
                this.timer--;
            }
        }
    }

    get index(): number {
        return getIndex(this.data);
    }

    get type(): AnimationType {
        return this._type;
    }

    set type(type: AnimationType) {
        if (this._type.name === type.name) {
            return;
        }

        this._type = type;
        this.timer = 0;
        this.frameChangedCallbacks = [];
        this.frameChangedToCallbacks = new Map();
        this.endedCallbacks = [];
        this.ended = false;
    }
}
