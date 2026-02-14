import AbstractProcessor from './AbstractProcessor';
import isPrimitive from './typeCheckes/isPrimitive';

import type { Event } from '@sentry/types';
import type { NonPrimitiveEventDivision } from '../../../@types';

export default class ObjectProcessor extends AbstractProcessor<Event[keyof NonPrimitiveEventDivision]> {
    protected process(value :Event[keyof NonPrimitiveEventDivision]) :string {
        if (Array.isArray(value)) {
            return `[ ${value.reduce<string>((acc, val) => {
                const res =  this.processSegment(val);

                if (!acc.length) {
                    return res;
                }

                return [acc, res].join(', ');
            }, '')} ]`;
        }

        if (value.constructor === Object) {
            return this.processSegment(value);
        }

        return `[${value.constructor}]:\n${this.processSegment(value)}`;
    }

    protected processSegment(val :unknown) :string {

        console.log(val, typeof val);
        
        const type = typeof val;

        if (type === 'string') {
            return val as 'string';
        }

        const subprocessor = this.factory.create(type);

        return subprocessor.exec(val);
    }
}