import type Tick from '../../Tick';
import Status from '../../Status';
import Composite from '../Composite';

export default class Sequence<T> extends Composite<T> {
    private runningChild = 0;

    override open(): void {
        this.runningChild = 0;
    }

    tick(tick: Tick<T>): Status {
        for (let i = this.runningChild; i < this.children.length; i++) {
            const child = this.children[i];
            const status = child.execute(tick);

            if (status === Status.running) {
                this.runningChild = i;
            }

            if (status !== Status.success) {
                return status;
            }
        }

        return Status.success;
    }

    get description(): string {
        return `Do everything to "${this.compositeDescription}".`;
    }
}
