import type State from './State';
import { describe, expect, it } from 'vitest';
import StateMachine from './StateMachine';

class Weapon {}

class Character {
    weapon: Weapon | null = null;
}

class AttackState implements State<Character> {
    name = 'attack';

    enter(character: Character, data: unknown): void {
        if (data instanceof Weapon) {
            character.weapon = data;
        }
    }
}

class IdleState implements State<Game> {
    name = 'idle';
}

// Without an explicit type argument, `this` must not leak into the inferred entity type, or the
// machine is no longer assignable to a StateMachine<Game> field.
class Game {
    readonly stateMachine: StateMachine<Game>;

    constructor() {
        const states = new Map<string, State<Game>>().set('idle', new IdleState());
        this.stateMachine = new StateMachine(this, states, 'idle');
    }
}

describe('stateMachine', () => {
    it('passes data to the entered state', () => {
        const character = new Character();
        const sword = new Weapon();
        const states = new Map<string, State<Character>>().set('attack', new AttackState());

        const machine = new StateMachine(character, states, 'attack', sword);

        expect(machine.state.name).toBe('attack');
        expect(character.weapon).toBe(sword);
    });

    it('compiles a machine built from `this` into a field of the declared entity type', () => {
        expect(new Game().stateMachine.state.name).toBe('idle');
    });
});
