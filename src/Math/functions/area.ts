import {add as addVector, divide as divideVector, floor as floorVector, multiply, subtract as subtractVector, toString as toStringVector, vec} from './vector';
import {AreaData} from '../data/AreaData';
import {LineData} from '../data/LineData';
import {RngData} from '../../Rng/data/RngData';
import {VectorData} from '../data/VectorData';
import {line} from './line';
import {randomIntBetween} from '../../Rng/functions/rng';

export function rect(position: VectorData, size: VectorData): AreaData {
    return {
        position,
        size,
    };
}

export function around(position: VectorData, range: number): AreaData {
    return rect(
        subtractVector(position, vec(range, range)),
        multiply(vec(range, range), 2),
    );
}

export function toString(area: AreaData): string {
    return `${toStringVector(area.position)} - ${toStringVector(addVector(area.position, subtractVector(area.size, vec(1, 1))))}`;
}

export function add(area: AreaData, position: VectorData): AreaData {
    return rect(
        addVector(area.position, position),
        area.size,
    );
}

export function subtract(area: AreaData, position: VectorData): AreaData {
    return rect(
        subtractVector(area.position, position),
        area.size,
    );
}

export function divide(area: AreaData, divisor: number): AreaData {
    if (divisor === 0) {
        throw new Error('Cannot divide by zero.');
    }

    return rect(
        divideVector(area.position, divisor),
        divideVector(area.size, divisor),
    );
}

export function expand(area: AreaData, amount: VectorData): AreaData {
    return rect(
        subtractVector(area.position, divideVector(amount, 2)),
        addVector(area.size, amount),
    );
}

export function shrink(area: AreaData, amount: VectorData): AreaData {
    return rect(
        addVector(area.position, divideVector(amount, 2)),
        subtractVector(area.size, amount),
    );
}

export function floor(area: AreaData): AreaData {
    return rect(
        floorVector(area.position),
        area.size,
    );
}

export function contains(area: AreaData, position: VectorData): boolean {
    if (position.x < left(area)) {
        return false;
    }

    if (position.y < top(area)) {
        return false;
    }

    if (position.x >= right(area)) {
        return false;
    }

    if (position.y >= bottom(area)) {
        return false;
    }

    return true;
}

export function containsOneOf(area: AreaData, positions: VectorData[]): boolean {
    for (const position of positions) {
        if (contains(area, position)) {
            return true;
        }
    }

    return false;
}

export function topLeft(area: AreaData): VectorData {
    return vec(area.position.x, area.position.y);
}

export function topRight(area: AreaData): VectorData {
    return vec(area.position.x + area.size.x, area.position.y);
}

export function bottomLeft(area: AreaData): VectorData {
    return vec(area.position.x, area.position.y + area.size.y);
}

export function bottomRight(area: AreaData): VectorData {
    return addVector(area.position, area.size);
}

export function left(area: AreaData): number {
    return area.position.x;
}

export function right(area: AreaData): number {
    return area.position.x + area.size.x;
}

export function top(area: AreaData): number {
    return area.position.y;
}

export function bottom(area: AreaData): number {
    return area.position.y + area.size.y;
}

export function center(area: AreaData): VectorData {
    return addVector(area.position, divideVector(area.size, 2));
}

export function vertices(area: AreaData): [VectorData, VectorData, VectorData, VectorData] {
    return [
        topLeft(area),
        topRight(area),
        bottomRight(area),
        bottomLeft(area),
    ];
}

export function lines(area: AreaData): [LineData, LineData, LineData, LineData] {
    return [
        line(topLeft(area), topRight(area)),
        line(topRight(area), bottomRight(area)),
        line(bottomRight(area), bottomLeft(area)),
        line(bottomLeft(area), topLeft(area)),
    ];
}

export function intersection(area: AreaData, other: AreaData): AreaData {
    if (!overlaps(area, other)) {
        throw new Error('Areas do not overlap.');
    }

    const topLeft = vec(Math.max(left(area), left(other)), Math.max(top(area), top(other)));
    const bottomRight = vec(Math.min(right(area), right(other)), Math.min(bottom(area), bottom(other)));

    return rect(
        topLeft,
        subtractVector(bottomRight, topLeft),
    );
}

export function overlaps(area: AreaData, other: AreaData): boolean {
    if (left(area) >= right(other)) {
        return false;
    }

    if (left(other) >= right(area)) {
        return false;
    }

    if (top(area) >= bottom(other)) {
        return false;
    }

    if (top(other) >= bottom(area)) {
        return false;
    }

    return true;
}

export function area(area: AreaData): number {
    return area.size.x * area.size.y;
}

export function getRandomPoint(area: AreaData, rng: RngData): VectorData {
    return vec(
        randomIntBetween(rng, area.position.x, area.position.x + area.size.x - 1),
        randomIntBetween(rng, area.position.y, area.position.y + area.size.y - 1),
    );
}
