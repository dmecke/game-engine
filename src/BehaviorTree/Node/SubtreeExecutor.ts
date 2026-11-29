import type Status from '../Status';
import type Tick from '../Tick';
import type Tree from '../Tree';
import Node from '../Node';

export default class SubtreeExecutor<T> extends Node<T> {
    isLeaf = false;

    constructor(
        private readonly tree: Tree<T>,
    ) {
        super();
    }

    protected tick(tick: Tick<T>): Status {
        return this.tree.tick(tick.owner, tick.blackboard, tick.debug, tick.depth, true);
    }

    get description(): string {
        return `I follow the subtree "${this.tree.name}".`;
    }
}
