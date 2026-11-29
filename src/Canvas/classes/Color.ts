import type { ColorData } from '../data/ColorData';
import { black, blue, cyan, equals, fromInts, green, magenta, merge, olive, purple, red, teal, toString, white, yellow } from '../functions/color';

export default class Color {
    private constructor(
        private readonly data: ColorData,
    ) {
    }

    static fromInts(red: number, green: number, blue: number): Color {
        return new Color(fromInts(red, green, blue));
    }

    static get black(): Color {
        return new Color(black());
    }

    static get white(): Color {
        return new Color(white());
    }

    static get red(): Color {
        return new Color(red());
    }

    static get green(): Color {
        return new Color(green());
    }

    static get blue(): Color {
        return new Color(blue());
    }

    static get yellow(): Color {
        return new Color(yellow());
    }

    static get magenta(): Color {
        return new Color(magenta());
    }

    static get cyan(): Color {
        return new Color(cyan());
    }

    static get olive(): Color {
        return new Color(olive());
    }

    static get purple(): Color {
        return new Color(purple());
    }

    static get teal(): Color {
        return new Color(teal());
    }

    merge(other: Color, ratio: number): Color {
        return new Color(merge(this.data, other.data, ratio));
    }

    equals(other: Color): boolean {
        return equals(this.data, other.data);
    }

    toString(): string {
        return toString(this.data);
    }
}
