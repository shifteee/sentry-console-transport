import type { Event } from '@sentry/types';

import SentryConsoleTransport from '../SentryConsoleTransport';

const jestFn = jest.fn();
const defaultEvent = {
    message: 'test error',
}

function createEvent(eventParams :Partial<Event> = {}) :Event {
    return {
        ...defaultEvent,
        ...eventParams,
    }
}

const proxyLogger = new Proxy(console, {
    get(target, prop) {
        if (prop in target) {
            return jestFn.bind(jest, prop);
        }
    }
});

describe('SentryConsoleTransport', () => {
    let consoleTransport :SentryConsoleTransport;

    describe('default console', () => {
        let consoleSpy :jest.SpyInstance;

        consoleTransport = new SentryConsoleTransport({
            dsn: 'DSN_STRING',
        });

        beforeAll(() => {
            consoleSpy = jest.spyOn(console, 'log').mockImplementation((args) => {
                return args;
            });
        });
        
        afterAll(() => {
            consoleSpy.mockRestore();
        })

        it('Should call default global console as logger', () => {
            const  event = createEvent();

            consoleTransport.sendEvent(event);

            expect(consoleSpy).toBeCalledWith(expect.objectContaining(defaultEvent));
        });
    });

    describe('injected console', () => {

        beforeEach(() => {
            consoleTransport = new SentryConsoleTransport({
                dsn: 'DSN_STRING',
                logger: proxyLogger,
            });
        });


        it('Should call specified logger', () => {
            const  event = createEvent();

            consoleTransport.sendEvent(event);

            expect(jestFn).toBeCalledWith('log', expect.objectContaining(defaultEvent));
        });
    });
});
