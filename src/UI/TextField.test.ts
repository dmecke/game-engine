import type { TextFieldOptions } from './TextField';
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import ImageLoader from '../AssetLoader/ImageLoader';
import Font from '../Font/Font';
import Glyph from '../Font/Glyph';
import Mouse from '../Input/Mouse';
import PressedState from '../Input/PressedState';
import { vec } from '../Math/functions/vector';
import TextField from './TextField';

const fontFace = {
    name: 'test',
    glyphs: [
        [
            new Glyph('a', 3),
            new Glyph('b', 5),
        ],
    ],
    height: 7,
};

const fields: TextField[] = [];

function createField(value = '', options?: TextFieldOptions): TextField {
    const image = new Image(20, 20);
    const field = new TextField(new Font(fontFace, 'red'), image, vec(10, 20), value, new Mouse(), new PressedState(), options);
    fields.push(field);

    return field;
}

interface CursorDraw { x: number; y: number; width: number; height: number; style: unknown }

function drawCursors(field: TextField): CursorDraw[] {
    const cursors: CursorDraw[] = [];
    const ctx = {
        fillStyle: '',
        drawImage: vi.fn(),
        fillRect(this: CanvasRenderingContext2D, x: number, y: number, width: number, height: number) {
            cursors.push({
                x,
                y,
                width,
                height,
                style: this.fillStyle,
            });
        },
    } as unknown as CanvasRenderingContext2D;
    field.draw(ctx);

    return cursors;
}

function press(key: string, code = key): void {
    window.dispatchEvent(new KeyboardEvent('keydown', { key, code }));
}

describe('textField', () => {
    beforeAll(() => {
        void ImageLoader.loadImages(['fonts/test/red.png']);
    });

    afterEach(() => {
        fields.splice(0).forEach(field => field.remove());
        vi.restoreAllMocks();
    });

    describe('max length', () => {
        it('ignores characters once the value has reached max length', () => {
            const field = createField('ab', { maxLength: 2 });
            const onChange = vi.fn();
            field.onChange(onChange);
            field.trigger();

            press('a');

            expect(field.value).toBe('ab');
            expect(onChange).not.toHaveBeenCalled();
        });

        it('still removes characters with backspace at max length', () => {
            const field = createField('ab', { maxLength: 2 });
            field.trigger();

            press('Backspace');

            expect(field.value).toBe('a');
        });

        it('accepts unlimited characters without max length', () => {
            const field = createField('abab');
            field.trigger();

            press('a');

            expect(field.value).toBe('ababa');
        });
    });

    describe('submit', () => {
        it('calls submit listeners with the current value on Enter and NumpadEnter', () => {
            const field = createField('ab');
            const onSubmit = vi.fn();
            field.onSubmit(onSubmit);
            field.trigger();

            press('Enter');
            press('Enter', 'NumpadEnter');

            expect(onSubmit).toHaveBeenCalledTimes(2);
            expect(onSubmit).toHaveBeenNthCalledWith(1, 'ab');
            expect(onSubmit).toHaveBeenNthCalledWith(2, 'ab');
            expect(field.value).toBe('ab');
        });

        it('does not submit while not selected', () => {
            const field = createField('ab');
            const onSubmit = vi.fn();
            field.onSubmit(onSubmit);

            press('Enter');

            expect(onSubmit).not.toHaveBeenCalled();
        });
    });

    describe('cursor', () => {
        beforeEach(() => {
            vi.spyOn(performance, 'now').mockReturnValue(1000);
        });

        it('is drawn right after the text in the font style while selected', () => {
            const field = createField('ab');
            field.trigger();

            expect(drawCursors(field)).toEqual([
                {
                    x: 24,
                    y: 22,
                    width: 1,
                    height: 7,
                    style: 'red',
                },
            ]);
        });

        it('is drawn at the text inset for an empty value', () => {
            const field = createField('');
            field.trigger();

            expect(drawCursors(field)).toEqual([
                {
                    x: 14,
                    y: 22,
                    width: 1,
                    height: 7,
                    style: 'red',
                },
            ]);
        });

        it('blinks 500 ms visible and 500 ms hidden', () => {
            const now = vi.spyOn(performance, 'now').mockReturnValue(1000);
            const field = createField('ab');
            field.trigger();

            now.mockReturnValue(1499);
            expect(drawCursors(field)).toHaveLength(1);
            now.mockReturnValue(1500);
            expect(drawCursors(field)).toHaveLength(0);
            now.mockReturnValue(1999);
            expect(drawCursors(field)).toHaveLength(0);
            now.mockReturnValue(2000);
            expect(drawCursors(field)).toHaveLength(1);
        });

        it('is visible right after the field gets selected', () => {
            const now = vi.spyOn(performance, 'now').mockReturnValue(1000);
            const field = createField('ab');

            now.mockReturnValue(1600);
            field.trigger();

            expect(drawCursors(field)).toHaveLength(1);
        });

        it('is visible right after the value changes', () => {
            const now = vi.spyOn(performance, 'now').mockReturnValue(1000);
            const field = createField('ab');
            field.trigger();

            now.mockReturnValue(1600);
            press('Backspace');

            expect(drawCursors(field)).toHaveLength(1);
            now.mockReturnValue(2100);
            expect(drawCursors(field)).toHaveLength(0);
        });

        it('is not drawn while not selected', () => {
            const field = createField('ab');

            expect(drawCursors(field)).toEqual([]);
        });
    });

    describe('selected', () => {
        it('reports whether the field is selected', () => {
            const field = createField('ab');
            expect(field.selected).toBe(false);

            field.trigger();
            expect(field.selected).toBe(true);

            field.selected = false;
            expect(field.selected).toBe(false);
        });
    });
});
