import type { AnimationDefinitionData } from './AnimationDefinitionData';

export interface AnimationData {
    timer: number;
    definition: AnimationDefinitionData;
    ended: boolean;
    paused?: boolean;
}
