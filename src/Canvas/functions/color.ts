import type { ColorData } from '../data/ColorData';

export function fromInts(red: number, green: number, blue: number): ColorData {
    return {
        red: Math.round(red),
        green: Math.round(green),
        blue: Math.round(blue),
    };
}

export function merge(color1: ColorData, color2: ColorData, ratio: number) {
    return {
        red: Math.round(color1.red * (1 - ratio) + color2.red * ratio),
        green: Math.round(color1.green * (1 - ratio) + color2.green * ratio),
        blue: Math.round(color1.blue * (1 - ratio) + color2.blue * ratio),
    };
}

export function toString(color: ColorData): string {
    const red = color.red.toString(16).padStart(2, '0');
    const green = color.green.toString(16).padStart(2, '0');
    const blue = color.blue.toString(16).padStart(2, '0');

    return `#${red}${green}${blue}`;
}

export function equals(color1: ColorData, color2: ColorData): boolean {
    return toString(color1) === toString(color2);
}

export function black(): ColorData {
    return fromInts(0, 0, 0);
}

export function white(): ColorData {
    return fromInts(255, 255, 255);
}

export function red(): ColorData {
    return fromInts(255, 0, 0);
}

export function green(): ColorData {
    return fromInts(0, 255, 0);
}

export function blue(): ColorData {
    return fromInts(0, 0, 255);
}

export function yellow(): ColorData {
    return fromInts(255, 255, 0);
}

export function magenta(): ColorData {
    return fromInts(255, 0, 255);
}

export function cyan(): ColorData {
    return fromInts(0, 255, 255);
}

export function olive(): ColorData {
    return fromInts(128, 128, 0);
}

export function purple(): ColorData {
    return fromInts(128, 0, 128);
}

export function teal(): ColorData {
    return fromInts(0, 128, 128);
}
