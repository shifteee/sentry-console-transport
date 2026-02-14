import type { TransportOptions, Event } from '@sentry/types';

declare type Primitives = string | number | boolean | symbol;

declare type Options = {
    logger? :Console,
    transformer? :Transformer,
} & TransportOptions

// declare type Serialiable<T = unknown> = string | number | boolean | Array<T> | Record<string, T> | typeof Date

// declare type NonSerialiable = undefined | null | Symbol | number | Function

declare type FlatCopied<T> = {
    [P in keyof T] :string
}

declare type NonPrimitiveEventDivision = Pick<Event, { [K in keyof Event] :Event[K] extends Primitives ? never : K }[keyof Event]>;

interface SimpleFactory<T> {
    register(type :string, entity :T) :void;

    create(type :string) :T;
}

interface Processor {
    exec(data :Event[keyof Event]) :string
}

interface Transformer {
    transform(event :Event) :Readonly<{[P in keyof Event] :unknown}>
}
