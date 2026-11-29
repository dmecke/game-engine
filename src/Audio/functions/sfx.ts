import type { VectorData } from '../../Math/data/VectorData';
import type { ConfigData } from '../data/ConfigData';
import SoundEffect from '../classes/SoundEffect';

export function play(sound: string, config: ConfigData, volume = 1.0): void {
    // eslint-disable-next-line no-new -- SoundEffect starts playing on construction.
    new SoundEffect(sound, false, config.sfxVolume * volume);
}

export function playAt(sound: string, config: ConfigData, position: VectorData, volume = 1.0): void {
    new SoundEffect(sound, false, config.sfxVolume * volume).at(position, config.maxAudioDistance);
}
