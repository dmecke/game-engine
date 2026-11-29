import type { VectorData } from '../../Math/data/VectorData';
import { length } from '../../Math/functions/vector';
import Sfx from './Sfx';

export default class Footsteps {
    private soundQueue: string[] = [];
    private timer = 0;
    private numbers: string[];

    constructor(
        numberOfFiles: number,
        private readonly directory: string,
        private readonly prefix: string,
    ) {
        this.numbers = Array.from({ length: numberOfFiles }, (_, i) => (i + 1).toString());
        this.updateQueue();
    }

    reset(): void {
        this.timer = 0;
    }

    update(character: { position: VectorData; movement: VectorData }): void {
        if (Math.floor(this.timer) % 25 === 0) {
            const snd = this.soundQueue.shift();
            Sfx.instance.playAt(`${this.directory}/${this.prefix}${snd}.mp3`, character.position, 0.15);
            this.updateQueue();
        }
        this.timer += length(character.movement) / 2;
    }

    private updateQueue(): void {
        while (this.soundQueue.length < 3) {
            const numbersToChooseFrom = this.numbers.filter(number => !this.soundQueue.includes(number));
            this.soundQueue.push(numbersToChooseFrom[Math.floor(Math.random() * numbersToChooseFrom.length)]);
        }
    }
}
