import type { VectorData } from '../Math/data/VectorData';
import type GridType from '../Type/Grid';
import PF from 'pathfinding';
import Vector from '../Math/classes/Vector';

export default class Grid {
    private readonly grid: PF.Grid;

    constructor(
        size: VectorData,
        walkableGrid: GridType<boolean>,
    ) {
        this.grid = new PF.Grid(size.x, size.y);
        for (let y = 0; y < size.y; y++) {
            for (let x = 0; x < size.x; x++) {
                this.grid.setWalkableAt(x, y, walkableGrid.get(x, y) ?? false);
            }
        }
    }

    isWalkable(position: VectorData): boolean {
        return this.grid.isWalkableAt(position.x, position.y);
    }

    getPath(origin: VectorData, destination: VectorData, allowDiagonal = true): Vector[] {
        return new PF
            // @ts-expect-error -- @types/pathfinding omits the legacy allowDiagonal/dontCrossCorners options the runtime still reads.
            .AStarFinder({ allowDiagonal, dontCrossCorners: allowDiagonal })
            .findPath(origin.x, origin.y, destination.x, destination.y, this.grid.clone())
            .map(cell => new Vector(cell[0], cell[1]))
        ;
    }
}
