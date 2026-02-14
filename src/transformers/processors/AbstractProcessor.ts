import type { Event } from '@sentry/types'
import type { Processor, SimpleFactory } from '../../../@types';

export default abstract class AbstractProcessor<T extends Event[keyof Event]> implements Processor {
    constructor(protected readonly factory :SimpleFactory<Processor>) {}

    public exec(value :T) :string {
        return this.process(value);
    }

    protected abstract process(value :T) :string

    // if (typeof obj === 'string') {
        //     return obj;
        // }

        // return Object.entries<{[key :string]: string}>(obj).reduce((res, record) => {
        //     const recordValue = record[1];
        //     const recordKey = record[0];

        //     const result = `${!res ? res : res + '\n'}${recordKey}: `;

        //     if (this.checkIfNonSerializable(recordValue)) {
        //         return result + recordValue.toString();
        //     }

        //     return result + JSON.stringify(recordValue);
        // }, '');

    // private checkIfNonSerializable(val :unknown) :boolean {
    //     const nonSerializable = [
    //         'symbol', 'function', 'number',
    //     ];

    //     if (!nonSerializable.includes(typeof val)) {
    //         return false;
    //     }

    //     if (typeof val === 'number' && Number.isFinite(val)) {
    //         return false;
    //     }

    //     return true;
    // }
}