import type { ConfigData } from '../data/ConfigData';
import { play } from '../functions/ambience';

export default class Ambience {
    static readonly instance = new Ambience();

    private _config = {
        musicVolume: 1.0,
        sfxVolume: 1.0,
        ambienceVolume: 1.0,
        maxAudioDistance: 100,
    };

    set config(config: ConfigData) {
        this._config = config;
    }

    play(sound: string, volume = 1.0): void {
        play(sound, this._config, volume);
    }
}
