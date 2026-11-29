import {AnimationDefinitionData} from '../data/AnimationDefinitionData';
import CompassDirection from '../../Math/classes/CompassDirection';
import {directionMapping} from '../functions/animationType';
import {loops} from '../functions/animationDefinition';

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
