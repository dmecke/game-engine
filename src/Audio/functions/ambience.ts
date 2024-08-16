import {ConfigData} from '../data/ConfigData';
import SoundEffect from '../classes/SoundEffect';

export function play(sound: string, config: ConfigData, volume = 1.0): void {
    new SoundEffect(sound, true, config.ambienceVolume * volume);
}
