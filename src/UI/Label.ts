import Font from '../Font/Font';
import TextAlign from '../Font/TextAlign';
import {VectorData} from '../Math/data/VectorData';

export default class Label {
    constructor(
        private readonly font: Font,
        private readonly text: string,
        private readonly position: VectorData,
        private readonly align: TextAlign = TextAlign.left,
        private readonly style: string = 'black',
    ) {
    }

    draw(ctx: CanvasRenderingContext2D): void {
        this.font.at(this.position).align(this.align).style(this.style).text(this.text).draw(ctx);
    }
}
