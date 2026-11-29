import { describe, expect, it } from 'vitest';
import AudioLoader from './AudioLoader';

describe('audioLoader', () => {
    it('should resolve when all audio files are loaded', async () => {
        await AudioLoader.loadFiles([]);
        expect.anything();
    });
});
