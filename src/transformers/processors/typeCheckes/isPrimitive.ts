import type { Primitives } from '../../../../@types';

export default function isPrimitive(value :unknown) :value is Primitives {
    const nonPrimitives = ['object', 'function'];
    const type =  typeof value;

    return nonPrimitives.includes(type);
}