import type Tick from '../../Tick';
import Status from '../../Status';
import Decorator from '../Decorator';

export default class Repeater<T> extends Decorator<T> {
    description = 'I do following thing until it fails.';

    tick(tick: Tick<T>): Status {
        const status = this.child.execute(tick);

        if (status === Status.failure) {
            return Status.success;
        }

        return Status.running;
    }
}
