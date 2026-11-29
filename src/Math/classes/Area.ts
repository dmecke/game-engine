import type { AreaData } from '../data/AreaData';
import type { VectorData } from '../data/VectorData';
import { add, area, around, bottom, bottomLeft, bottomRight, center, contains, containsOneOf, divide, expand, floor, intersection, left, lines, overlaps, right, shrink, subtract, top, topLeft, topRight, toString, vertices } from '../functions/area';
import Line from './Line';
import Vector from './Vector';

export default class Area {
    constructor(
        readonly position: VectorData,
        readonly size: VectorData,
    ) {
    }

    static fromData(data: AreaData): Area {
        return new Area(data.position, data.size);
    }

    static around(position: VectorData, range: number): Area {
        return Area.fromData(around(position, range));
    }

    toString(): string {
        return toString(this);
    }

    toData(): AreaData {
        return {
            position: this.position,
            size: this.size,
        };
    }

    add(position: VectorData): Area {
        return Area.fromData(add(this, position));
    }

    subtract(position: VectorData): Area {
        return Area.fromData(subtract(this, position));
    }

    divide(divisor: number): Area {
        return Area.fromData(divide(this, divisor));
    }

    expand(amount: VectorData): Area {
        return Area.fromData(expand(this, amount));
    }

    shrink(amount: VectorData): Area {
        return Area.fromData(shrink(this, amount));
    }

    floor(): Area {
        return Area.fromData(floor(this));
    }

    contains(position: VectorData): boolean {
        return contains(this, position);
    }

    containsOneOf(positions: VectorData[]): boolean {
        return containsOneOf(this, positions);
    }

    get topLeft(): Vector {
        return Vector.fromData(topLeft(this));
    }

    get topRight(): Vector {
        return Vector.fromData(topRight(this));
    }

    get bottomLeft(): Vector {
        return Vector.fromData(bottomLeft(this));
    }

    get bottomRight(): Vector {
        return Vector.fromData(bottomRight(this));
    }

    get left(): number {
        return left(this);
    }

    get right(): number {
        return right(this);
    }

    get top(): number {
        return top(this);
    }

    get bottom(): number {
        return bottom(this);
    }

    get center(): Vector {
        return Vector.fromData(center(this));
    }

    get vertices(): [Vector, Vector, Vector, Vector] {
        return vertices(this).map(Vector.fromData) as [Vector, Vector, Vector, Vector];
    }

    get lines(): [Line, Line, Line, Line] {
        return lines(this).map(Line.fromData) as [Line, Line, Line, Line];
    }

    intersection(other: Area): Area {
        return Area.fromData(intersection(this, other));
    }

    overlaps(other: Area): boolean {
        return overlaps(this, other);
    }

    get area(): number {
        return area(this);
    }
}
