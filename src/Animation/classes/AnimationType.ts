import type CompassDirection from '../../Math/classes/CompassDirection';
import type { AnimationDefinitionData } from '../data/AnimationDefinitionData';
import { loops } from '../functions/animationDefinition';
import { directionMapping } from '../functions/animationType';

export default class AnimationType {
    constructor(
        readonly definition: AnimationDefinitionData,
    ) {
    }

    get name(): string {
        return this.definition.name;
    }

    get frames(): number {
        return this.definition.frames;
    }

    get frameDuration(): number {
        return this.definition.frameDuration;
    }

    get loops(): boolean {
        return loops(this.definition);
    }

    directionMapping(direction: CompassDirection): number {
        return directionMapping(this.definition.directionMapping, direction.toString());
    }
}
