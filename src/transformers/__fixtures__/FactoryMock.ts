import type { SimpleFactory } from '../../../@types';

type FactoryOverrides<T> = {
    registerImplementation?: (key: string, val: T) => void;
    createImplementation?: (key: string) => T;
};

class FactoryMock<T> implements SimpleFactory<T> {
    register = jest.fn<void, [string, T]>();

    create = jest.fn<T, string[]>();
}

export default function createFactory<T>(overrides? :FactoryOverrides<T>) :SimpleFactory<T> {
    const factory = new FactoryMock<T>();

    if (overrides?.registerImplementation) {
        factory.register.mockImplementation(overrides.registerImplementation);
    }

    if (overrides?.createImplementation) {
        factory.create.mockImplementation(overrides.createImplementation);
    }

    return factory;
}
