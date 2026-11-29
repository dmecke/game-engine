import type { AnimationDefinitionData } from '../data/AnimationDefinitionData';

export function loops(definition: AnimationDefinitionData): boolean {
    return definition.loops ?? true;
}
