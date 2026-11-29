import type Tick from '../../Tick';
import Status from '../../Status';
import Decorator from '../Decorator';

export default class Inverter<T> extends Decorator<T> {
    description = 'I try to fail at the following thing.';

    tick(tick: Tick<T>): Status {
        const status = this.child.execute(tick);

        if (status === Status.success) {
            return Status.failure;
        }

        if (status === Status.failure) {
            return Status.success;
        }

        return status;
    }
}
