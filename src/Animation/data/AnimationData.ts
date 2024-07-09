import {AnimationDefinitionData} from './AnimationDefinitionData';

export interface AnimationData {
    timer: number;
    definition: AnimationDefinitionData;
    ended: boolean;
}
