import type { AnimationDefinitionData } from '../data/AnimationDefinitionData';
import { describe, expect, it, vi } from 'vitest';
import CompassDirection from '../../Math/classes/CompassDirection';
import Vector from '../../Math/classes/Vector';
import { animationData } from '../functions/animation';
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
            const animation = new Animation(animationData(idle));

            animation.type = new AnimationType(attack);
            updateTimes(animation, 5);

            expect(animation.index).toBe(1);
        });

        it('stores the new definition in the caller\'s animation data', () => {
            const data = animationData(idle);
            const animation = new Animation(data);

            animation.type = new AnimationType(attack);

            expect(data.definition).toEqual(attack);
            expect(animation.type.definition).toEqual(attack);
        });

        it('uses the new type\'s direction mapping for the offset', () => {
            const animation = new Animation(animationData(idle));

            animation.type = new AnimationType(attack);

            expect(animation.getOffset(CompassDirection.southEast)).toEqual(new Vector(0, 4));
        });

        it('ends a non-looping type after the new type\'s duration', () => {
            const data = animationData(idle);
            const animation = new Animation(data);

            animation.type = new AnimationType({ ...attack, name: 'die', loops: false });
            updateTimes(animation, 9);

            expect(data.ended).toBe(false);

            updateTimes(animation, 1);

            expect(data.ended).toBe(true);
            expect(animation.index).toBe(1);
        });

        it('keeps cycling after switching from a non-looping to a looping type', () => {
            const data = animationData({ ...attack, name: 'die', loops: false });
            const animation = new Animation(data);

            animation.type = new AnimationType(attackWithoutLoops);
            const indices = updateTimes(animation, 30);

            expect(indices.slice(20)).toEqual([0, 0, 0, 0, 1, 1, 1, 1, 1, 0]);
            expect(data.ended).toBe(false);
        });

        it('is no longer paused', () => {
            const animation = new Animation(animationData(idle));
            animation.pause();

            animation.type = new AnimationType(attack);
            updateTimes(animation, 5);

            expect(animation.paused).toBe(false);
            expect(animation.index).toBe(1);
        });

        it('notifies frame changed listeners on the new type\'s frame boundaries', () => {
            const animation = new Animation(animationData(idle));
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
            const data = animationData(definition);
            const animation = new Animation(data);

            const indices = updateTimes(animation, 30);

            expect(indices.slice(20)).toEqual([0, 0, 0, 0, 1, 1, 1, 1, 1, 0]);
            expect(data.ended).toBe(false);
            expect(animation.type.loops).toBe(true);
        });
    });

    describe('with a non-looping type', () => {
        it('notifies ended listeners once when the animation ends', () => {
            const animation = new Animation(animationData({ ...attack, loops: false }));
            const onEnded = vi.fn();
            animation.onEnded(onEnded);

            updateTimes(animation, 9);

            expect(onEnded).not.toHaveBeenCalled();

            updateTimes(animation, 21);

            expect(onEnded).toHaveBeenCalledTimes(1);
        });
    });

    describe('while paused', () => {
        it('holds the frame and notifies no listeners', () => {
            const animation = new Animation(animationData({ ...attack, loops: false }));
            const onFrameChanged = vi.fn();
            const onFrameChangedTo = vi.fn();
            const onEnded = vi.fn();
            updateTimes(animation, 3);
            animation.onFrameChanged(onFrameChanged);
            animation.onFrameChangedTo(1, onFrameChangedTo);
            animation.onEnded(onEnded);

            animation.pause();
            const indices = updateTimes(animation, 30);

            expect(animation.paused).toBe(true);
            expect(indices).toEqual(Array.from({ length: 30 }).fill(0));
            expect(onFrameChanged).not.toHaveBeenCalled();
            expect(onFrameChangedTo).not.toHaveBeenCalled();
            expect(onEnded).not.toHaveBeenCalled();
        });

        it('holds the frame it was paused on from a frame changed callback', () => {
            const animation = new Animation(animationData(idle));
            const onFrameChangedTo = vi.fn(() => animation.pause());
            animation.onFrameChangedTo(2, onFrameChangedTo);

            const indices = updateTimes(animation, 50);

            expect(indices.slice(20)).toEqual(Array.from({ length: 30 }).fill(2));
            expect(onFrameChangedTo).toHaveBeenCalledTimes(1);
        });

        it('continues from the held frame after resuming', () => {
            const animation = new Animation(animationData(idle));
            animation.onFrameChangedTo(2, () => animation.pause());
            const onFrameChanged = vi.fn();
            animation.onFrameChanged(onFrameChanged);
            updateTimes(animation, 30);
            onFrameChanged.mockClear();

            animation.resume();
            const indices = updateTimes(animation, 10);

            expect(animation.paused).toBe(false);
            expect(indices).toEqual([2, 2, 2, 2, 2, 2, 2, 2, 2, 3]);
            expect(onFrameChanged.mock.calls).toEqual([
                [3],
            ]);
        });

        it('treats repeated pause and resume calls like single ones', () => {
            const animation = new Animation(animationData(idle));

            animation.pause();
            animation.pause();
            updateTimes(animation, 5);
            animation.resume();
            animation.resume();
            updateTimes(animation, 10);

            expect(animation.paused).toBe(false);
            expect(animation.index).toBe(1);
        });
    });

    it('returns the same type instance until the type changes', () => {
        const animation = new Animation(animationData(idle));

        expect(animation.type).toBe(animation.type);
    });

    describe('when setting a type with the same name', () => {
        it('keeps timer and callbacks', () => {
            const data = animationData(idle);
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
