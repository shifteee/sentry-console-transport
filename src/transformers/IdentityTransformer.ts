import type { Event } from '@sentry/types';
import type { Transformer } from '../../@types';

export default class IdentityTransformer implements Transformer {
    transform(event :Event) :Readonly<Event> {
        return Object.freeze(event);
    }
}