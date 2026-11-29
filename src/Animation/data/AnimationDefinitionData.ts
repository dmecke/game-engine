export type DirectionMappingData = 'diagonally' | 'eightdirectionally' | 'orthogonally' | 'unidirectionally';

export interface AnimationDefinitionData {
    name: string;
    frames: number;
    frameDuration: number;
    directionMapping: DirectionMappingData;
    loops?: boolean;
}
