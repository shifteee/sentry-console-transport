import { Status } from '@sentry/types';

import IdentityTransformer from './transformers/IdentityTransformer';

import type { Transport, Event, Response } from '@sentry/types';
import type { Options, Transformer } from '../@types';

export default class SentryConsoleTransport implements Transport {
    private readonly logger :Console;
    private readonly transformer :Transformer;

    constructor(options :Options) {
        this.logger = options.logger ?? console;
        this.transformer = options.transformer ?? new IdentityTransformer();
    }
    
    sendEvent(event: Event): Promise<Response> {
        const res = this.transformer.transform(event);

        this.logger.dir(res);

        return Promise.resolve({
            status: Status.Success,
            event,
            reason: '',
        });
    }

    close(timeout?: number): Promise<boolean> {
        return Promise.resolve(true);
    }
}
