import { describe, expect, it, vi } from 'vitest';
import { vec } from '../../Math/functions/vector';
import CanvasSprite from './CanvasSprite';

describe('canvasSprite', () => {
    it('should draw the sprite on the canvas', () => {
        const image = new Image();
        const offset = vec();
        const size = vec(10, 10);
        const position = vec(5, 5);
        const sprite = new CanvasSprite(image, offset, size, position);

        const ctx = {
            drawImage: vi.fn(),
        } as unknown as CanvasRenderingContext2D;

        sprite.draw(ctx);

        expect(ctx.drawImage).toHaveBeenCalledWith(image, 0, 0, 10, 10, 5, 5, 10, 10);
    });
});
