import { describe, expect, it } from 'vitest';
import ListenerId from './ListenerId';

describe('listenerId', () => {
    it('gives every instance a distinct id', () => {
        expect(new ListenerId().id).not.toBe(new ListenerId().id);
    });
});
