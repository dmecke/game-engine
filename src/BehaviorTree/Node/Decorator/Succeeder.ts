import type Tick from '../../Tick';
import Status from '../../Status';
import Decorator from '../Decorator';

export default class Succeeder<T> extends Decorator<T> {
    description = 'I am successful no matter what.';

    tick(tick: Tick<T>): Status {
        this.child.execute(tick);

        return Status.success;
    }
}
