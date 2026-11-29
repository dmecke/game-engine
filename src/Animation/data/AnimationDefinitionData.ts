export const directionMappings = [
    'diagonally',
    'eightdirectionally',
    'orthogonally',
    'unidirectionally',
] as const;

export type DirectionMappingData = typeof directionMappings[number];

export interface AnimationDefinitionData {
    name: string;
    frames: number;
    frameDuration: number;
    directionMapping: DirectionMappingData;
    loops?: boolean;
}
