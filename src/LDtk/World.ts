import type { VectorData } from '../Math/data/VectorData';
import type { LDtk } from './quicktype';
import { contains } from '../Math/functions/area';
import { vec } from '../Math/functions/vector';
import Level from './Level';
import { Convert } from './quicktype';
import Tileset from './Tileset';

export default class World {
    private readonly world: LDtk;

    constructor(world: string) {
        this.world = Convert.toLDtk(world);
    }

    getLevel(name: string): Level {
        return new Level(this.world.levels.filter(level => level.identifier === name)[0], this.tilesets);
    }

    hasLevel(name: string): boolean {
        return this.world.levels.some(level => level.identifier === name);
    }

    getLevelAt(worldPosition: VectorData): Level {
        return new Level(
            this.world.levels.filter((level) => {
                return contains({
                    position: vec(level.worldX, level.worldY),
                    size: vec(level.pxWid, level.pxHei),
                }, worldPosition);
            })[0],
            this.tilesets,
        );
    }

    getLevelsWithEntity(name: string): Level[] {
        return this
            .world
            .levels
            .map(level => new Level(level, this.tilesets))
            .filter(level => level.layers.some(layer => layer.getEntities(name).length > 0))
        ;
    }

    private get tilesets(): Tileset[] {
        return this.world.defs.tilesets.map(tileset => new Tileset(tileset));
    }
}
