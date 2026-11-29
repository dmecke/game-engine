import type { CompassDirectionData } from '../../Math/data/CompassDirectionData';
import type { VectorData } from '../../Math/data/VectorData';
import type { AnimationData } from '../data/AnimationData';
import type { AnimationDefinitionData } from '../data/AnimationDefinitionData';
import { vec } from '../../Math/functions/vector';
import { loops } from './animationDefinition';
import { directionMapping } from './animationType';

export function animationData(definition: AnimationDefinitionData): AnimationData {
    return { timer: 0, definition, ended: false };
}

export function getOffset(animation: AnimationData, direction: CompassDirectionData): VectorData {
    return vec(
        getIndex(animation),
        directionMapping(animation.definition.directionMapping, direction),
    );
}

export function getIndex(animation: AnimationData) {
    return Math.floor(animation.timer / animation.definition.frameDuration) % animation.definition.frames;
}

export function update(animation: AnimationData, speed = 1): AnimationData {
    if (animation.ended || animation.paused) {
        return animation;
    }

    animation.timer += speed;
    if (Math.floor(animation.timer) % (animation.definition.frames * animation.definition.frameDuration) === 0) {
        if (!loops(animation.definition)) {
            animation.ended = true;
            animation.timer -= speed;
        }
    }

    return animation;
}
