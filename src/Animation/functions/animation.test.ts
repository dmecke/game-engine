import type { AnimationData } from '../data/AnimationData';
import type { AnimationDefinitionData } from '../data/AnimationDefinitionData';
import { describe, expect, it } from 'vitest';
import { getIndex, update } from './animation';

const walk: AnimationDefinitionData = {
    name: 'walk',
    frames: 2,
    frameDuration: 5,
    directionMapping: 'unidirectionally',
};

function createData(definition: AnimationDefinitionData): AnimationData {
    return { timer: 0, definition, ended: false };
}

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
        const animation = createData(walk);

        expect(updateTimes(animation, 30)).toEqual(thirtyLoopingIndices);
        expect(animation.ended).toBe(false);
    });

    it('keeps cycling when the definition loops', () => {
        const animation = createData({ ...walk, loops: true });

        expect(updateTimes(animation, 30)).toEqual(thirtyLoopingIndices);
        expect(animation.ended).toBe(false);
    });

    it('stops on the last frame when the definition does not loop', () => {
        const animation = createData({ ...walk, loops: false });

        const indices = updateTimes(animation, 30);

        expect(indices.slice(0, 10)).toEqual([0, 0, 0, 0, 1, 1, 1, 1, 1, 1]);
        expect(indices.slice(10)).toEqual(Array.from({ length: 20 }).fill(1));
        expect(animation.ended).toBe(true);
    });
});
