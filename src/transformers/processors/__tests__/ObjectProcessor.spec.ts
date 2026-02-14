import type { NonPrimitiveEventDivision } from '../../../../@types';

import ObjectProcessor from '../ObjectProcessor';
import createFactory from '../../__fixtures__/FactoryMock';

const processor = new ObjectProcessor(createFactory());

describe('ObjectProcessor', () => {
    beforeEach(() => {
        jest.resetAllMocks();
    });

    it('Should stringify arrays', () => {
        const event = ['item1', '3'];

        const res = processor.exec(event);

        expect(res).toBe('[ \'item1\', \'3\'] ');
    });

    // describe('Serializible values', () => {
    //     it.each<{type :string, val :unknown, expected :string}>([
    //         { type: 'string', val: 'string', expected: 'key: "string"' },
    //         { type: 'numeric', val: 2, expected: 'key: 2' },
    //         { type: 'bollean', val: true, expected: 'key: true' },
    //         { type: 'Array', val: [0,1], expected: 'key: [0,1]' },
    //         { type: 'Object', val: { key: 'test' }, expected: 'key: {"key":"test"}' },
    //         { type: 'Temporal', val: new Date('01 Jan 1970 00:00:00 GMT'), expected: `key: "${new Date('01 Jan 1970 00:00:00 GMT').toJSON()}"` },
    //     ])('should process $type map', ({ val, expected }) => {
    //         const event = {
    //             extra: {
    //                 key: val,
    //             },
    //         };
    //         const transformer = new ObjectTransformer(factory);

    //         const res = transformer.exec(event);

    //         expect(res).toBe(expected);
    //     });
    // });

    // describe('Non-serializible values', () => {
    //     it.each([
    //         { type: 'undefined', val: undefined, expected: 'key: undefined' },
    //         { type: 'function', val: () => {}, expected: 'key: () => { }' },
    //         { type: 'Symbol', val: Symbol.for('test'), expected: 'key: Symbol(test)' },
    //         { type: 'Infinity', val: Infinity, expected: 'key: Infinity' },
    //         { type: 'NaN', val: NaN, expected: 'key: NaN' },
    //         { type: 'null', val: null, expected: 'key: null' },
    //     ])('should serialize $type map', ({ val, expected }) => {
    //         const event = {
    //             extra: {
    //                 key: val,
    //             },
    //         };
    //         const processor = new ObjectTransformer(factory);

    //         const res = processor.exec(event);

    //         expect(res).toBe(expected);
    //     });
    // });
});
