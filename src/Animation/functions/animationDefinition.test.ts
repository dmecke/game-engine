import type { AnimationDefinitionData } from '../data/AnimationDefinitionData';
import { describe, expect, it } from 'vitest';
import { animationDefinition, isDirectionMapping } from './animationDefinition';

const validMappings = [
    'diagonally',
    'eightdirectionally',
    'orthogonally',
    'unidirectionally',
];

function jsonDefinition(directionMapping: string) {
    return {
        name: 'walk',
        frames: 4,
        frameDuration: 10,
        directionMapping,
    };
}

describe('isDirectionMapping', () => {
    it.each(validMappings)('accepts "%s"', (value) => {
        expect(isDirectionMapping(value)).toBe(true);
    });

    it.each(['sideways', '', 'Orthogonally'])('rejects "%s"', (value) => {
        expect(isDirectionMapping(value)).toBe(false);
    });
});

describe('animationDefinition', () => {
    it.each(validMappings)('accepts a JSON-shaped definition mapped "%s"', (mapping) => {
        const definition: AnimationDefinitionData = animationDefinition(jsonDefinition(mapping));

        expect(definition).toEqual(jsonDefinition(mapping));
    });

    it('throws for an unknown direction mapping, naming the value', () => {
        expect(() => animationDefinition(jsonDefinition('sideways'))).toThrow('"sideways"');
    });

    it('keeps loops when present', () => {
        expect(animationDefinition({
            ...jsonDefinition('orthogonally'),
            loops: false,
        }).loops).toBe(false);
    });

    it('leaves loops absent when absent', () => {
        expect(animationDefinition(jsonDefinition('orthogonally'))).not.toHaveProperty('loops');
    });
});
