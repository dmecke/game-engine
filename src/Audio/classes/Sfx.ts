import type { VectorData } from '../../Math/data/VectorData';
import type { ConfigData } from '../data/ConfigData';
import { play, playAt } from '../functions/sfx';

export default class Sfx {
    static readonly instance = new Sfx();

    private _config = {
        musicVolume: 1.0,
        sfxVolume: 1.0,
        ambienceVolume: 1.0,
        maxAudioDistance: 100,
    };

    set config(config: ConfigData) {
        this._config = config;
    }

    set position(position: VectorData) {
        Howler.pos(position.x, position.y, -0.5);
    }

    play(sound: string, volume = 1.0): void {
        play(sound, this._config, volume);
    }

    playAt(sound: string, position: VectorData, volume = 1.0): void {
        playAt(sound, this._config, position, volume);
    }
}
