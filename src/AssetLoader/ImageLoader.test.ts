import { describe, expect, it } from 'vitest';
import ImageLoader from './ImageLoader';

describe('imageLoader', () => {
    it('should resolve when images are loaded', async () => {
        await ImageLoader.loadImages([]);
        expect.anything();
    });
});
