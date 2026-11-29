import type { AreaData } from '../data/AreaData';
import type { CircleData } from '../data/CircleData';
import type { VectorData } from '../data/VectorData';
import clampScalar from './clamp';
import lerp from './lerp';
import radToDeg from './radToDeg';

export function vec(x = 0, y = 0): VectorData {
    return { x, y };
}

export function fromDirection(direction: number, length: number): VectorData {
    return vec(
        length * Math.cos(direction * Math.PI / -180),
        length * Math.sin(direction * Math.PI / -180),
    );
}

export function toString(a: VectorData): string {
    return `${a.x}|${a.y}`;
}

export function equals(a: VectorData, b: VectorData): boolean {
    return a.x === b.x && a.y === b.y;
}

export function isNull(a: VectorData): boolean {
    return equals(a, vec());
}

export function add(a: VectorData, b: VectorData): VectorData {
    return vec(
        a.x + b.x,
        a.y + b.y,
    );
}

export function addX(a: VectorData, x: number): VectorData {
    return vec(
        a.x + x,
        a.y,
    );
}

export function addY(a: VectorData, y: number): VectorData {
    return vec(
        a.x,
        a.y + y,
    );
}

export function subtract(a: VectorData, b: VectorData): VectorData {
    return vec(
        a.x - b.x,
        a.y - b.y,
    );
}

export function subtractX(a: VectorData, x: number): VectorData {
    return vec(
        a.x - x,
        a.y,
    );
}

export function subtractY(a: VectorData, y: number): VectorData {
    return vec(
        a.x,
        a.y - y,
    );
}

export function multiply(a: VectorData, multiplier: number): VectorData {
    return vec(
        a.x * multiplier,
        a.y * multiplier,
    );
}

export function multiplyX(a: VectorData, multiplier: number): VectorData {
    return vec(
        a.x * multiplier,
        a.y,
    );
}

export function multiplyY(a: VectorData, multiplier: number): VectorData {
    return vec(
        a.x,
        a.y * multiplier,
    );
}

export function divide(a: VectorData, divisor: number): VectorData {
    if (divisor === 0) {
        throw new Error('Cannot divide by zero.');
    }

    return vec(
        a.x / divisor,
        a.y / divisor,
    );
}

export function distanceSquaredTo(a: VectorData, b: VectorData): number {
    return (a.x - b.x) ** 2 + (a.y - b.y) ** 2;
}

export function distanceTo(a: VectorData, b: VectorData): number {
    return Math.sqrt(distanceSquaredTo(a, b));
}

export function length(a: VectorData): number {
    return distanceTo(a, vec());
}

export function normalize(a: VectorData): VectorData {
    const len = length(a);
    if (len === 0) {
        return vec();
    }

    return divide(a, len);
}

export function cross(a: VectorData, b: VectorData): number {
    return a.x * b.y - a.y * b.x;
}

export function perpendicular(a: VectorData): VectorData {
    // noinspection JSSuspiciousNameCombination
    return vec(a.y, a.x);
}

export function round(a: VectorData): VectorData {
    return vec(Math.round(a.x), Math.round(a.y));
}

export function floor(a: VectorData): VectorData {
    return vec(Math.floor(a.x), Math.floor(a.y));
}

export function ceil(a: VectorData): VectorData {
    return vec(Math.ceil(a.x), Math.ceil(a.y));
}

export function clamp(a: VectorData, min: VectorData, max: VectorData): VectorData {
    return vec(
        clampScalar(a.x, min.x, max.x),
        clampScalar(a.y, min.y, max.y),
    );
}

export function squareAround(a: VectorData, size: number): AreaData {
    return {
        position: vec(a.x - size / 2, a.y - size / 2),
        size: vec(size, size),
    };
}

export function circleAround(a: VectorData, radius: number): CircleData {
    return {
        position: a,
        radius,
    };
}

export function angleTo(a: VectorData, b: VectorData): number {
    return Math.atan2(a.y - b.y, a.x - b.x);
}

export function directionTo(a: VectorData, b: VectorData): number {
    return -radToDeg(angleTo(a, b)) + 180;
}

export function lerpTo(a: VectorData, b: VectorData, amount: number): VectorData {
    return vec(
        lerp(a.x, b.x, amount),
        lerp(a.y, b.y, amount),
    );
}
