import {divide, vec} from '../../Math/functions/vector';
import {ViewportData} from '../data/ViewportData';
import {rect} from '../../Math/functions/area';

export function center(data: ViewportData) {
    return divide(data.size, 2);
}

export function area(data: ViewportData) {
    return rect(vec(), data.size);
}
