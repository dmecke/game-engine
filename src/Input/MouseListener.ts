import type { VectorData } from '../Math/data/VectorData';

export default class MouseListener {
    constructor(
        private readonly code: number,
        private readonly callback: (position: VectorData) => void,
    ) {
    }

    handle(code: number, position: VectorData): void {
        if (code !== this.code) {
            return;
        }

        this.callback(position);
    }
}
