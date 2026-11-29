import type { VectorData } from '../data/VectorData';
import { add, addX, addY, angleTo, ceil, circleAround, clamp, cross, directionTo, distanceSquaredTo, distanceTo, divide, equals, floor, fromDirection, isNull, length, lerpTo, multiply, multiplyX, multiplyY, normalize, perpendicular, round, squareAround, subtract, subtractX, subtractY, toString } from '../functions/vector';
import Area from './Area';
import Circle from './Circle';

export default class Vector {
    constructor(
        readonly x: number,
        readonly y: number,
    ) {
        if (x === undefined || x === null || y === undefined || y === null) {
            throw new Error(`Cannot create Vector(${x}|${y}.`);
        }
    }

    static null(): Vector {
        return new Vector(0, 0);
    }

    static fromData(data: VectorData): Vector {
        return new Vector(data.x, data.y);
    }

    static fromDirection(direction: number, length: number): Vector {
        return Vector.fromData(fromDirection(direction, length));
    }

    copy(): Vector {
        return new Vector(this.x, this.y);
    }

    toString(): string {
        return toString(this);
    }

    toData(): VectorData {
        return { x: this.x, y: this.y };
    }

    equals(other: VectorData): boolean {
        return equals(this, other);
    }

    isNull(): boolean {
        return isNull(this);
    }

    add(other: VectorData): Vector {
        return Vector.fromData(add(this, other));
    }

    addX(x: number): Vector {
        return Vector.fromData(addX(this, x));
    }

    addY(y: number): Vector {
        return Vector.fromData(addY(this, y));
    }

    subtract(other: VectorData): Vector {
        return Vector.fromData(subtract(this, other));
    }

    subtractX(x: number): Vector {
        return Vector.fromData(subtractX(this, x));
    }

    subtractY(y: number): Vector {
        return Vector.fromData(subtractY(this, y));
    }

    multiply(multiplier: number): Vector {
        return Vector.fromData(multiply(this, multiplier));
    }

    multiplyX(multiplier: number): Vector {
        return Vector.fromData(multiplyX(this, multiplier));
    }

    multiplyY(multiplier: number): Vector {
        return Vector.fromData(multiplyY(this, multiplier));
    }

    divide(divisor: number): Vector {
        return Vector.fromData(divide(this, divisor));
    }

    distanceSquaredTo(other: VectorData): number {
        return distanceSquaredTo(this, other);
    }

    distanceTo(other: VectorData): number {
        return distanceTo(this, other);
    }

    get length(): number {
        return length(this);
    }

    normalize(): Vector {
        return Vector.fromData(normalize(this));
    }

    cross(other: VectorData): number {
        return cross(this, other);
    }

    perpendicular(): Vector {
        return Vector.fromData(perpendicular(this));
    }

    round(): Vector {
        return Vector.fromData(round(this));
    }

    floor(): Vector {
        return Vector.fromData(floor(this));
    }

    ceil(): Vector {
        return Vector.fromData(ceil(this));
    }

    clamp(min: VectorData, max: VectorData): Vector {
        return Vector.fromData(clamp(this, min, max));
    }

    squareAround(size: number): Area {
        return Area.fromData(squareAround(this, size));
    }

    circleAround(radius: number): Circle {
        return Circle.fromData(circleAround(this, radius));
    }

    angleTo(other: VectorData): number {
        return angleTo(this, other);
    }

    directionTo(other: VectorData): number {
        return directionTo(this, other);
    }

    lerpTo(other: VectorData, amount: number): Vector {
        return Vector.fromData(lerpTo(this, other, amount));
    }
}
