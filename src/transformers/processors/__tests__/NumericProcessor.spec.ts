import type { Processor } from '../../../../@types';

import NumericTransformer from '../NumericProcessor';
import createFactory from '../../__fixtures__/FactoryMock';

const factory = createFactory<Processor>();

describe('NumericQuery', () => {
    const transformer = new NumericTransformer(factory);

    it('Should return a string representation in case regular number', () => {
        const number = 1;
        
        const res = transformer.exec(number);

        expect(res).toBe(number.toString());
    });

    it('Should return a string analog for special NaN value', () => {
        const number = NaN;

        const res = transformer.exec(number);

        expect(res).toBe('NaN');
    });

    it('Should return a string analog for special Infinity value', () => {
        const number = Infinity;

        const res = transformer.exec(number);

        expect(res).toBe('Infinity');
    });
});