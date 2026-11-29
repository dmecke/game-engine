import type { ConfigData } from '../data/ConfigData';
import SoundEffect from '../classes/SoundEffect';

export function play(sound: string, config: ConfigData, volume = 1.0): void {
    // eslint-disable-next-line no-new -- SoundEffect starts playing on construction.
    new SoundEffect(sound, true, config.ambienceVolume * volume);
}
