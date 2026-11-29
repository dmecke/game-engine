import type { AnimationData } from '../data/AnimationData';
import type { AnimationDefinitionData } from '../data/AnimationDefinitionData';
import { describe, expect, it } from 'vitest';
import { animationData, getIndex, update } from './animation';

const walk: AnimationDefinitionData = {
    name: 'walk',
    frames: 2,
    frameDuration: 5,
    directionMapping: 'unidirectionally',
};

function updateTimes(animation: AnimationData, times: number): number[] {
    const indices: number[] = [];
    for (let i = 0; i < times; i++) {
        update(animation, 1);
        indices.push(getIndex(animation));
    }

    return indices;
}

const thirtyLoopingIndices = [0, 0, 0, 0, 1, 1, 1, 1, 1, 0].concat(
    [0, 0, 0, 0, 1, 1, 1, 1, 1, 0],
    [0, 0, 0, 0, 1, 1, 1, 1, 1, 0],
);

describe('update', () => {
    it('keeps cycling when the definition does not set loops', () => {
        const animation = animationData(walk);

        expect(updateTimes(animation, 30)).toEqual(thirtyLoopingIndices);
        expect(animation.ended).toBe(false);
    });

    it('keeps cycling when the definition loops', () => {
        const animation = animationData({ ...walk, loops: true });

        expect(updateTimes(animation, 30)).toEqual(thirtyLoopingIndices);
        expect(animation.ended).toBe(false);
    });

    it('stops on the last frame when the definition does not loop', () => {
        const animation = animationData({ ...walk, loops: false });

        const indices = updateTimes(animation, 30);

        expect(indices.slice(0, 10)).toEqual([0, 0, 0, 0, 1, 1, 1, 1, 1, 1]);
        expect(indices.slice(10)).toEqual(Array.from({ length: 20 }).fill(1));
        expect(animation.ended).toBe(true);
    });

    it('leaves timer and ended unchanged while paused', () => {
        const animation = {
            ...animationData(walk),
            timer: 5,
            paused: true,
        };

        updateTimes(animation, 30);

        expect(animation.timer).toBe(5);
        expect(animation.ended).toBe(false);
    });

    it('keeps cycling when paused is false', () => {
        const animation = {
            ...animationData(walk),
            paused: false,
        };

        expect(updateTimes(animation, 30)).toEqual(thirtyLoopingIndices);
    });
});

describe('animationData', () => {
    it('starts a fresh animation state for the given definition', () => {
        const data = animationData(walk);

        expect(data).toEqual({ timer: 0, ended: false, definition: walk });
        expect(data.definition).toBe(walk);
    });

    it('returns a new state on every call', () => {
        expect(animationData(walk)).not.toBe(animationData(walk));
    });
});
