import type { Event } from '@sentry/types';
import type { Transformer, Processor, FlatCopied, SimpleFactory } from '../../@types';

export default class FlatCopyTrasformer implements Transformer {
    constructor(private readonly processorFactory :SimpleFactory<Processor>) {}

    transform(event :Event) :Readonly<FlatCopied<Event>> {
        const result = Object.create(null);
        
        for(let prop in event) {
            const originVal = event[prop as keyof Event];
            
            Object.defineProperty<FlatCopied<Event>>(result, prop, {
                configurable: true,
                enumerable: true,
                value: this.transformByType(typeof originVal, originVal),
                writable: true,
            });

        }

        return Object.freeze(result);
    }

    protected transformByType(type :string, value :Event[keyof Event]) :string {
        if (type === 'string') {
            return value as string;
        }

        const transformer =  this.processorFactory.create(type);

        return transformer.exec(value);
    }
}