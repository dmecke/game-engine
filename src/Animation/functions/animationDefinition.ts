import type { AnimationDefinitionData, DirectionMappingData } from '../data/AnimationDefinitionData';
import { directionMappings } from '../data/AnimationDefinitionData';

export function loops(definition: AnimationDefinitionData): boolean {
    return definition.loops ?? true;
}

export function isDirectionMapping(value: string): value is DirectionMappingData {
    return (directionMappings as readonly string[]).includes(value);
}

export function animationDefinition(
    json: Omit<AnimationDefinitionData, 'directionMapping'> & { directionMapping: string },
): AnimationDefinitionData {
    const { directionMapping } = json;
    if (!isDirectionMapping(directionMapping)) {
        throw new Error(`Unknown direction mapping "${directionMapping}".`);
    }

    return { ...json, directionMapping };
}
