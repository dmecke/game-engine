import type { AreaData } from '../Math/data/AreaData';
import type { CircleData } from '../Math/data/CircleData';
import type { VectorData } from '../Math/data/VectorData';
import Vector from '../Math/classes/Vector';
import { center, contains, left, overlaps, rect, top } from '../Math/functions/area';
import { diameter } from '../Math/functions/circle';
import { divide, equals, subtract, vec } from '../Math/functions/vector';

export default class QuadTree<T> {
    private elements: ({ position: VectorData; data: T })[] = [];
    private northWest: QuadTree<T> | null = null;
    private northEast: QuadTree<T> | null = null;
    private southEast: QuadTree<T> | null = null;
    private southWest: QuadTree<T> | null = null;

    constructor(
        private readonly area: AreaData,
        private readonly maxElements: number,
        private readonly depth = 1,
    ) {
    }

    insert(element: { position: VectorData; data: T }): void {
        if (!contains(this.area, element.position)) {
            return;
        }

        if (!this.divided) {
            this.elements.push(element);
            if (this.elements.length > this.maxElements) {
                this.subdivide();
                this.northWest?.insert(element);
                this.northEast?.insert(element);
                this.southEast?.insert(element);
                this.southWest?.insert(element);
            }
        }
        else {
            this.northWest?.insert(element);
            this.northEast?.insert(element);
            this.southEast?.insert(element);
            this.southWest?.insert(element);
        }
    }

    queryPosition(position: VectorData): ({ position: Vector; data: T })[] {
        if (!contains(this.area, position)) {
            return [];
        }

        let elements: ({ position: VectorData; data: T })[] = [];
        this
            .elements
            .filter(element => equals(position, element.position))
            .forEach(element => elements.push(element))
        ;
        if (this.divided) {
            elements = elements.concat(this.northWest?.queryPosition(position) ?? []);
            elements = elements.concat(this.northEast?.queryPosition(position) ?? []);
            elements = elements.concat(this.southEast?.queryPosition(position) ?? []);
            elements = elements.concat(this.southWest?.queryPosition(position) ?? []);
        }

        return elements.map(element => ({
            position: Vector.fromData(element.position),
            data: element.data,
        }));
    }

    queryArea(area: AreaData): ({ position: Vector; data: T })[] {
        if (!overlaps(this.area, area)) {
            return [];
        }

        let elements: ({ position: VectorData; data: T })[] = [];
        this
            .elements
            .filter(element => contains(area, element.position))
            .forEach(element => elements.push(element))
        ;
        if (this.divided) {
            elements = elements.concat(this.northWest?.queryArea(area) ?? []);
            elements = elements.concat(this.northEast?.queryArea(area) ?? []);
            elements = elements.concat(this.southEast?.queryArea(area) ?? []);
            elements = elements.concat(this.southWest?.queryArea(area) ?? []);
        }

        return elements.map(element => ({
            position: Vector.fromData(element.position),
            data: element.data,
        }));
    }

    queryCircle(circle: CircleData): ({ position: Vector; data: T })[] {
        return this.queryArea(
            {
                position: subtract(circle.position, vec(circle.radius, circle.radius)),
                size: vec(diameter(circle), diameter(circle)),
            },
        );
    }

    clear(): void {
        this.elements = [];
        if (this.divided) {
            this.northWest?.clear();
            this.northEast?.clear();
            this.southEast?.clear();
            this.southWest?.clear();
            this.northWest = null;
            this.northEast = null;
            this.southEast = null;
            this.southWest = null;
        }
    }

    get numberOfElements(): number {
        let elements = 0;
        elements += this.elements.length;
        if (this.divided) {
            elements += this.northWest?.numberOfElements ?? 0;
            elements += this.northEast?.numberOfElements ?? 0;
            elements += this.southEast?.numberOfElements ?? 0;
            elements += this.southWest?.numberOfElements ?? 0;
        }

        return elements;
    }

    private subdivide(): void {
        this.northWest = new QuadTree(
            rect(vec(left(this.area), top(this.area)), divide(this.area.size, 2)),
            this.maxElements,
            this.depth + 1,
        );
        this.northEast = new QuadTree(
            rect(vec(center(this.area).x, top(this.area)), divide(this.area.size, 2)),
            this.maxElements,
            this.depth + 1,
        );
        this.southEast = new QuadTree(
            rect(center(this.area), divide(this.area.size, 2)),
            this.maxElements,
            this.depth + 1,
        );
        this.southWest = new QuadTree(
            rect(vec(left(this.area), center(this.area).y), divide(this.area.size, 2)),
            this.maxElements,
            this.depth + 1,
        );
        this.elements.forEach((element) => {
            this.northWest?.insert(element);
            this.northEast?.insert(element);
            this.southEast?.insert(element);
            this.southWest?.insert(element);
        });
        this.elements = [];
    }

    private get divided(): boolean {
        return this.northEast !== null;
    }
}
