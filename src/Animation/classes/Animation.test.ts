import type { AnimationData } from '../data/AnimationData';
import type { AnimationDefinitionData } from '../data/AnimationDefinitionData';
import { describe, expect, it, vi } from 'vitest';
import CompassDirection from '../../Math/classes/CompassDirection';
import Vector from '../../Math/classes/Vector';
import Animation from './Animation';
import AnimationType from './AnimationType';

const idle: AnimationDefinitionData = {
    name: 'idle',
    frames: 4,
    frameDuration: 10,
    directionMapping: 'orthogonally',
    loops: true,
};
const attack: AnimationDefinitionData = {
    name: 'attack',
    frames: 2,
    frameDuration: 5,
    directionMapping: 'eightdirectionally',
    loops: true,
};

const attackWithoutLoops: AnimationDefinitionData = {
    name: 'attack',
    frames: 2,
    frameDuration: 5,
    directionMapping: 'eightdirectionally',
};

function createData(definition: AnimationDefinitionData): AnimationData {
    return { timer: 0, definition, ended: false };
}

function updateTimes(animation: Animation, times: number): number[] {
    const indices: number[] = [];
    for (let i = 0; i < times; i++) {
        animation.update();
        indices.push(animation.index);
    }

    return indices;
}

describe('animation', () => {
    describe('after switching the type', () => {
        it('advances frames with the new type\'s timing', () => {
            const animation = new Animation(createData(idle));

            animation.type = new AnimationType(attack);
            updateTimes(animation, 5);

            expect(animation.index).toBe(1);
        });

        it('stores the new definition in the caller\'s animation data', () => {
            const data = createData(idle);
            const animation = new Animation(data);

            animation.type = new AnimationType(attack);

            expect(data.definition).toEqual(attack);
            expect(animation.type.definition).toEqual(attack);
        });

        it('uses the new type\'s direction mapping for the offset', () => {
            const animation = new Animation(createData(idle));

            animation.type = new AnimationType(attack);

            expect(animation.getOffset(CompassDirection.southEast)).toEqual(new Vector(0, 4));
        });

        it('ends a non-looping type after the new type\'s duration', () => {
            const data = createData(idle);
            const animation = new Animation(data);

            animation.type = new AnimationType({ ...attack, name: 'die', loops: false });
            updateTimes(animation, 9);

            expect(data.ended).toBe(false);

            updateTimes(animation, 1);

            expect(data.ended).toBe(true);
            expect(animation.index).toBe(1);
        });

        it('keeps cycling after switching from a non-looping to a looping type', () => {
            const data = createData({ ...attack, name: 'die', loops: false });
            const animation = new Animation(data);

            animation.type = new AnimationType(attackWithoutLoops);
            const indices = updateTimes(animation, 30);

            expect(indices.slice(20)).toEqual([0, 0, 0, 0, 1, 1, 1, 1, 1, 0]);
            expect(data.ended).toBe(false);
        });

        it('notifies frame changed listeners on the new type\'s frame boundaries', () => {
            const animation = new Animation(createData(idle));
            const onFrameChanged = vi.fn();

            animation.type = new AnimationType(attack);
            animation.onFrameChanged(onFrameChanged);
            updateTimes(animation, 10);

            expect(onFrameChanged.mock.calls).toEqual([
                [1],
                [0],
            ]);
        });
    });

    describe.each([
        ['without loops set', attackWithoutLoops],
        ['with loops enabled', attack],
    ])('with a type %s', (_, definition) => {
        it('keeps cycling without ending', () => {
            const data = createData(definition);
            const animation = new Animation(data);

            const indices = updateTimes(animation, 30);

            expect(indices.slice(20)).toEqual([0, 0, 0, 0, 1, 1, 1, 1, 1, 0]);
            expect(data.ended).toBe(false);
            expect(animation.type.loops).toBe(true);
        });
    });

    describe('with a non-looping type', () => {
        it('notifies ended listeners once when the animation ends', () => {
            const animation = new Animation(createData({ ...attack, loops: false }));
            const onEnded = vi.fn();
            animation.onEnded(onEnded);

            updateTimes(animation, 9);

            expect(onEnded).not.toHaveBeenCalled();

            updateTimes(animation, 21);

            expect(onEnded).toHaveBeenCalledTimes(1);
        });
    });

    it('returns the same type instance until the type changes', () => {
        const animation = new Animation(createData(idle));

        expect(animation.type).toBe(animation.type);
    });

    describe('when setting a type with the same name', () => {
        it('keeps timer and callbacks', () => {
            const data = createData(idle);
            const animation = new Animation(data);
            const onFrameChanged = vi.fn();
            animation.onFrameChanged(onFrameChanged);
            updateTimes(animation, 3);

            animation.type = new AnimationType({ ...idle });
            updateTimes(animation, 7);

            expect(data.timer).toBe(10);
            expect(onFrameChanged).toHaveBeenCalledWith(1);
        });
    });
});
