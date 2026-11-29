import {AnimationData} from '../data/AnimationData';
import {CompassDirectionData} from '../../Math/data/CompassDirectionData';
import {VectorData} from '../../Math/data/VectorData';
import {directionMapping} from './animationType';
import {loops} from './animationDefinition';
import {vec} from '../../Math/functions/vector';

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
    if (animation.ended) {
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
