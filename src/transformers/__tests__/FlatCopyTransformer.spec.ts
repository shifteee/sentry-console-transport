import type { Event } from '@sentry/types';
import type { SimpleFactory, Processor, Transformer } from '../../../@types';

import FlatCopyTrasformer from '../FlatCopyTrasformer';
import createFactory from '../__fixtures__/FactoryMock';

const exec = jest.fn<string, Event[keyof Event][], Processor>((data) => 'test string');
const create = (key:string) => ({
    exec,
});
const factory = createFactory<Processor>({
    createImplementation : create,
});

describe('FlatCopyTransformer', () => {
    let transformer :Transformer;

    beforeEach(() => {
        transformer = new FlatCopyTrasformer(factory);
    });

    it('should not call serializer and return value as is', () => {
        const event = {
            event_id: 'event_id',
        };

        const result = transformer.transform(event);

        expect(factory.create).not.toHaveBeenCalled();
        expect(result).toMatchObject(event);
    });

    it('should call numeric serializer with exact param', () => {
        const event = {
            timestamp: Date.now(),
        };

        const result = transformer.transform(event);

        expect(factory.create).toHaveBeenCalledWith(typeof 1);
        expect(exec).toHaveBeenCalledWith(event.timestamp);
    });
});
